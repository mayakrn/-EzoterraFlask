export interface MayanProfile {
  tg_name: string;
  birth_date: string;
  kin: number;
  seal: number;
  tone: number;
  wavespell: number;
  is_gap: boolean;
}

export interface DailyForecast {
  kin: number;
  seal: number;
  tone: number;
  wavespell: number;
  is_gap: boolean;
  brief?: string;
  focus?: string[];
  practices?: string[];
  love?: string;
  work?: string;
  mood?: string;
  forecast: {
    intro: string;
    love: string;
    work: string;
    mood: string;
    tips: string;
  };
}

// Контракт данных согласно спецификации Ezoterra
export interface DailyResponse {
  date: string;          // локализованная строка даты или ISO
  kin: number;
  seal: string;          // "Жёлтая Звезда"
  tone: string;          // "Тон 11 — Спектральный"
  wavespell: string;     // "Волн. модуль Синей Обезьяны"
  brief: string;         // 1–3 предложения
  focus: string[];       // 0–5 пунктов
  love: string;          // текст
  work: string;          // текст
  mood: string;          // текст
  practices: string[];   // 0–5 пунктов
}

export interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  language_code?: string;
}

export interface TelegramWebApp {
  initData: string;
  initDataUnsafe: {
    user?: TelegramUser;
    query_id?: string;
    auth_date?: number;
    hash?: string;
  };
  version: string;
  platform: string;
  colorScheme: 'light' | 'dark';
  themeParams: {
    bg_color?: string;
    text_color?: string;
    hint_color?: string;
    link_color?: string;
    button_color?: string;
    button_text_color?: string;
  };
  isExpanded: boolean;
  viewportHeight: number;
  viewportStableHeight: number;
  headerColor: string;
  backgroundColor: string;
  isClosingConfirmationEnabled: boolean;
  ready: () => void;
  expand: () => void;
  close: () => void;
  setHeaderColor: (color: string) => void;
  setBackgroundColor: (color: string) => void;
  enableClosingConfirmation: () => void;
  disableClosingConfirmation: () => void;
  showPopup: (params: {
    title?: string;
    message: string;
    buttons?: Array<{
      id?: string;
      type?: 'default' | 'ok' | 'close' | 'cancel' | 'destructive';
      text?: string;
    }>;
  }, callback?: (buttonId: string) => void) => void;
  showAlert: (message: string, callback?: () => void) => void;
  showConfirm: (message: string, callback?: (confirmed: boolean) => void) => void;
}

declare global {
  interface Window {
    Telegram?: {
      WebApp: TelegramWebApp;
    };
  }
}
