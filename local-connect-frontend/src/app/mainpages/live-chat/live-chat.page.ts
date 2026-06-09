import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ApiServiceClient } from '../../services/api.service';
import { BadgeService } from '../../services/badge.service';

interface Attachment {
  kind: 'image' | 'audio' | 'file';
  dataUrl: string;
  name?: string;
  size?: number;
  mimeType?: string;
}

interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: string;
  type: 'text' | 'audio' | 'image' | 'file';
  audioLength?: string;
  attachment?: Attachment;
}

@Component({
  selector: 'app-live-chat',
  templateUrl: './live-chat.page.html',
  styleUrls: ['./live-chat.page.scss'],
  standalone: false
})
export class LiveChatPage implements OnInit, OnDestroy {
  @ViewChild('fileInput', { static: false }) fileInputRef!: ElementRef<HTMLInputElement>;

  messages: ChatMessage[] = [];
  newMessage: string = '';
  showWelcomeMessage: boolean = true;
  loading = false;
  sending = false;
  errorMsg = '';

  // Recording state
  recording: boolean = false;
  recordingSeconds: number = 0;
  private recorder: MediaRecorder | null = null;
  private chunks: BlobPart[] = [];
  private recordingStart: number = 0;
  private recordingTimer: any = null;

  // Pending attachment preview before sending
  pendingAttachment: Attachment | null = null;

  private pollTimer: any = null;

  constructor(private router: Router, private api: ApiServiceClient, private badges: BadgeService) {}

  ngOnInit() {
    this.load();
    this.badges.clearChat();
    this.pollTimer = setInterval(() => this.load(true), 5000);
  }

  ngOnDestroy() {
    if (this.pollTimer) clearInterval(this.pollTimer);
    if (this.recordingTimer) clearInterval(this.recordingTimer);
    if (this.recorder && this.recording) {
      try { this.recorder.stop(); } catch {}
    }
    this.badges.refresh();
  }

  private load(silent: boolean = false) {
    if (!silent) this.loading = true;
    this.api.getMyChat().subscribe({
      next: (data) => {
        const list: any[] = Array.isArray(data) ? data : [];
        this.messages = list.map(m => ({
          id: m._id,
          text: m.text || '',
          isUser: !m.fromAdmin,
          timestamp: this.formatTime(m.timestamp),
          type: (m.type as ChatMessage['type']) || 'text',
          audioLength: m.audioLength,
          attachment: m.attachment || undefined,
        }));
        if (this.messages.length) this.showWelcomeMessage = false;
        this.loading = false;
        this.errorMsg = '';
      },
      error: (err) => {
        this.loading = false;
        if (!silent) {
          this.errorMsg = err?.status === 401
            ? 'Please log in to use live chat.'
            : (err?.error?.message || 'Could not load messages.');
        }
      }
    });
  }

  sendMessage() {
    const text = this.newMessage.trim();
    if (!text && !this.pendingAttachment) return;
    this.sending = true;

    const payload: any = { text };
    if (this.pendingAttachment) {
      payload.attachment = this.pendingAttachment;
      payload.type = this.pendingAttachment.kind;
    } else {
      payload.type = 'text';
    }

    this.api.sendChatMessage(payload).subscribe({
      next: () => {
        this.newMessage = '';
        this.pendingAttachment = null;
        this.sending = false;
        this.showWelcomeMessage = false;
        this.load();
      },
      error: (err) => {
        this.sending = false;
        this.errorMsg = err?.error?.message || 'Could not send message.';
      }
    });
  }

  // ---------- Audio recording ----------
  async toggleRecording() {
    if (this.recording) return this.stopRecording();
    await this.startRecording();
  }

  async startRecording() {
    if (!navigator.mediaDevices || !(window as any).MediaRecorder) {
      this.errorMsg = 'Audio recording is not supported in this browser.';
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mime = MediaRecorder.isTypeSupported('audio/webm;codecs=opus') ? 'audio/webm;codecs=opus' : 'audio/webm';
      this.recorder = new MediaRecorder(stream, { mimeType: mime });
      this.chunks = [];
      this.recorder.ondataavailable = (e) => { if (e.data && e.data.size > 0) this.chunks.push(e.data); };
      this.recorder.onstop = async () => {
        stream.getTracks().forEach(t => t.stop());
        await this.handleRecordingComplete(mime);
      };
      this.recorder.start();
      this.recording = true;
      this.recordingStart = Date.now();
      this.recordingSeconds = 0;
      this.recordingTimer = setInterval(() => {
        this.recordingSeconds = Math.floor((Date.now() - this.recordingStart) / 1000);
      }, 500);
    } catch (err: any) {
      this.errorMsg = err?.message || 'Microphone permission denied.';
    }
  }

  stopRecording() {
    if (!this.recorder || !this.recording) return;
    try { this.recorder.stop(); } catch {}
    this.recording = false;
    if (this.recordingTimer) { clearInterval(this.recordingTimer); this.recordingTimer = null; }
  }

  cancelRecording() {
    if (!this.recorder || !this.recording) return;
    this.recorder.onstop = () => {};
    try { this.recorder.stop(); } catch {}
    this.recording = false;
    this.chunks = [];
    if (this.recordingTimer) { clearInterval(this.recordingTimer); this.recordingTimer = null; }
  }

  private async handleRecordingComplete(mime: string) {
    const seconds = Math.max(1, Math.floor((Date.now() - this.recordingStart) / 1000));
    const blob = new Blob(this.chunks, { type: mime });
    const dataUrl = await this.blobToDataUrl(blob);
    const lengthStr = this.formatDuration(seconds);
    const att: Attachment = {
      kind: 'audio',
      dataUrl,
      mimeType: mime,
      size: blob.size,
      name: `voice-${Date.now()}.webm`,
    };
    // Send immediately for audio (no preview)
    this.sending = true;
    this.api.sendChatMessage({ type: 'audio', audioLength: lengthStr, attachment: att }).subscribe({
      next: () => { this.sending = false; this.showWelcomeMessage = false; this.load(); },
      error: (err) => { this.sending = false; this.errorMsg = err?.error?.message || 'Could not send voice message.'; }
    });
  }

  // ---------- File / image attach ----------
  openFilePicker() { this.fileInputRef?.nativeElement.click(); }

  async onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
      this.errorMsg = 'File too large (max 8 MB).';
      input.value = '';
      return;
    }
    const dataUrl = await this.blobToDataUrl(file);
    const kind: Attachment['kind'] = file.type.startsWith('image/') ? 'image' : 'file';
    this.pendingAttachment = {
      kind,
      dataUrl,
      mimeType: file.type,
      size: file.size,
      name: file.name,
    };
    input.value = '';
  }

  clearPendingAttachment() { this.pendingAttachment = null; }

  // ---------- Helpers ----------
  private blobToDataUrl(blob: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  private formatDuration(sec: number): string {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  }

  private formatTime(iso: string): string {
    if (!iso) return '';
    const d = new Date(iso);
    let hours = d.getHours();
    const minutes = d.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    return `${hours}:${minutes} ${ampm}`;
  }

  formatBytes(bytes: number | undefined): string {
    if (!bytes) return '';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  goBack() { this.router.navigate(['/tabs/tab1']); }
}
