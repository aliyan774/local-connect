import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AdminApiService } from '../../services/admin-api.service';

interface Attachment {
  kind: 'image' | 'audio' | 'file';
  dataUrl: string;
  name?: string;
  size?: number;
  mimeType?: string;
}

interface Conversation {
  userId: string;
  lastMessage: string;
  lastType: string;
  lastFromAdmin: boolean;
  lastTimestamp: string;
  unread: number;
  total: number;
  user?: { _id: string; fullName: string; email: string; phoneNumber: string };
}

interface Msg {
  _id: string;
  userId: string;
  text: string;
  type: string;
  audioLength?: string;
  attachment?: Attachment | null;
  fromAdmin: boolean;
  read: boolean;
  timestamp: string;
}

@Component({
  selector: 'app-admin-chats',
  templateUrl: './chats.component.html',
  styleUrls: ['./chats.component.scss'],
  standalone: false,
})
export class AdminChatsComponent implements OnInit, OnDestroy {
  @ViewChild('fileInput', { static: false }) fileInputRef!: ElementRef<HTMLInputElement>;

  conversations: Conversation[] = [];
  selectedUserId: string | null = null;
  selectedConvo: Conversation | null = null;
  messages: Msg[] = [];

  loadingList = false;
  loadingThread = false;
  sending = false;
  replyText: string = '';
  errorMsg = '';

  // Recording
  recording: boolean = false;
  recordingSeconds: number = 0;
  private recorder: MediaRecorder | null = null;
  private chunks: BlobPart[] = [];
  private recordingStart: number = 0;
  private recordingTimer: any = null;

  // Pending attachment
  pendingAttachment: Attachment | null = null;

  private pollTimer: any = null;

  constructor(private api: AdminApiService) {}

  ngOnInit() {
    this.loadConversations();
    this.pollTimer = setInterval(() => this.loadConversations(true), 8000);
  }

  ngOnDestroy() {
    if (this.pollTimer) clearInterval(this.pollTimer);
    if (this.recordingTimer) clearInterval(this.recordingTimer);
    if (this.recorder && this.recording) { try { this.recorder.stop(); } catch {} }
  }

  loadConversations(silent: boolean = false) {
    if (!silent) this.loadingList = true;
    this.api.listChatConversations().subscribe({
      next: (data) => {
        this.conversations = (data || []) as Conversation[];
        this.loadingList = false;
        if (this.selectedUserId) {
          this.selectedConvo = this.conversations.find(c => c.userId === this.selectedUserId) || null;
        }
      },
      error: () => { this.loadingList = false; }
    });
  }

  select(c: Conversation) {
    this.selectedUserId = c.userId;
    this.selectedConvo = c;
    this.loadThread();
  }

  loadThread(silent: boolean = false) {
    if (!this.selectedUserId) return;
    if (!silent) this.loadingThread = true;
    this.api.getChatForUser(this.selectedUserId).subscribe({
      next: (data) => {
        this.messages = (data || []) as Msg[];
        this.loadingThread = false;
        this.loadConversations(true);
      },
      error: (err) => {
        this.loadingThread = false;
        this.errorMsg = err?.error?.message || 'Could not load messages.';
      }
    });
  }

  sendReply() {
    const text = (this.replyText || '').trim();
    if (!this.selectedUserId) return;
    if (!text && !this.pendingAttachment) return;
    this.sending = true;

    const payload: any = { userId: this.selectedUserId, text };
    if (this.pendingAttachment) {
      payload.attachment = this.pendingAttachment;
      payload.type = this.pendingAttachment.kind;
    } else {
      payload.type = 'text';
    }

    this.api.sendChatMessageRaw(payload).subscribe({
      next: () => {
        this.replyText = '';
        this.pendingAttachment = null;
        this.sending = false;
        this.loadThread();
      },
      error: (err) => {
        this.sending = false;
        alert(err?.error?.message || 'Failed to send reply');
      }
    });
  }

  // Recording
  async toggleRecording() {
    if (this.recording) return this.stopRecording();
    await this.startRecording();
  }

  async startRecording() {
    if (!navigator.mediaDevices || !(window as any).MediaRecorder) {
      alert('Audio recording is not supported in this browser.');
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
      alert(err?.message || 'Microphone permission denied.');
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
    if (!this.selectedUserId) return;
    const seconds = Math.max(1, Math.floor((Date.now() - this.recordingStart) / 1000));
    const blob = new Blob(this.chunks, { type: mime });
    const dataUrl = await this.blobToDataUrl(blob);
    const lengthStr = this.formatDuration(seconds);
    const att: Attachment = {
      kind: 'audio',
      dataUrl,
      mimeType: mime,
      size: blob.size,
      name: `admin-voice-${Date.now()}.webm`,
    };
    this.sending = true;
    this.api.sendChatMessageRaw({
      userId: this.selectedUserId,
      type: 'audio',
      audioLength: lengthStr,
      attachment: att,
    }).subscribe({
      next: () => { this.sending = false; this.loadThread(); },
      error: (err) => { this.sending = false; alert(err?.error?.message || 'Failed to send voice'); }
    });
  }

  openFilePicker() { this.fileInputRef?.nativeElement.click(); }

  async onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
      alert('File too large (max 8 MB).');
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

  formatTime(iso: string): string {
    if (!iso) return '';
    const d = new Date(iso);
    return d.toLocaleString();
  }

  formatBytes(bytes: number | undefined): string {
    if (!bytes) return '';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  conversationLabel(c: Conversation): string {
    if (c.user?.fullName) return c.user.fullName;
    return c.userId ? `User ${c.userId.slice(-6)}` : 'Unknown';
  }
}
