import { TelegramWebApp, TelegramUser } from '@/types/mayan';

class TelegramService {
  private webApp: TelegramWebApp | null = null;
  private user: TelegramUser | null = null;

  constructor() {
    this.init();
  }

  private init() {
    if (typeof window !== 'undefined' && window.Telegram?.WebApp) {
      this.webApp = window.Telegram.WebApp;
      this.webApp.ready();
      this.webApp.expand();
      
      // Set theme colors for Mayan app
      this.webApp.setHeaderColor('#0f172a');
      this.webApp.setBackgroundColor('#0a0a0f');
      
      // Get user data
      if (this.webApp.initDataUnsafe?.user) {
        this.user = this.webApp.initDataUnsafe.user;
      }
    }
  }

  getWebApp(): TelegramWebApp | null {
    return this.webApp;
  }

  getUser(): TelegramUser | null {
    return this.user;
  }

  isAvailable(): boolean {
    return this.webApp !== null;
  }

  showAlert(message: string): Promise<void> {
    return new Promise((resolve) => {
      if (this.webApp) {
        this.webApp.showAlert(message, () => resolve());
      } else {
        alert(message);
        resolve();
      }
    });
  }

  showConfirm(message: string): Promise<boolean> {
    return new Promise((resolve) => {
      if (this.webApp) {
        this.webApp.showConfirm(message, (confirmed) => resolve(confirmed));
      } else {
        resolve(confirm(message));
      }
    });
  }

  close(): void {
    if (this.webApp) {
      this.webApp.close();
    }
  }
}

export const telegramService = new TelegramService();
