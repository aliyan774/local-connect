import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Storage } from '@ionic/storage-angular';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  private currentLang = new BehaviorSubject<string>('en');
  private translations: any = {};
  private storage: Storage | null = null;

  constructor(
    private http: HttpClient,
    private storageService: Storage
  ) {
    this.initStorage();
  }

  private async initStorage() {
    this.storage = await this.storageService.create();
    const savedLang = await this.storage.get('language');
    if (savedLang) {
      this.setLanguage(savedLang);
    }
  }

  private loadTranslations(lang: string) {
    this.http.get(`/assets/i18n/${lang}.json`).subscribe(
      (data: any) => {
        this.translations = data;
        this.storage?.set('language', lang);
      },
      error => {
        console.error('Error loading translations:', error);
      }
    );
  }

  setLanguage(lang: string) {
    this.currentLang.next(lang);
    this.loadTranslations(lang);
  }

  getCurrentLang(): Observable<string> {
    return this.currentLang.asObservable();
  }

  translate(key: string): string {
    return key.split('.').reduce((obj, i) => obj?.[i], this.translations) || key;
  }

  getCurrentLangValue(): string {
    return this.currentLang.value;
  }
} 