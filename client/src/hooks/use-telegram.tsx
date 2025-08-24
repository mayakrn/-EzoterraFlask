import { useState, useEffect } from 'react';
import { telegramService } from '@/lib/telegram';
import { TelegramUser } from '@/types/mayan';

export function useTelegram() {
  const [user, setUser] = useState<TelegramUser | null>(null);
  const [isAvailable, setIsAvailable] = useState(false);

  useEffect(() => {
    const checkTelegram = () => {
      setIsAvailable(telegramService.isAvailable());
      setUser(telegramService.getUser());
    };

    // Check immediately
    checkTelegram();

    // Check again after a short delay in case Telegram WebApp loads later
    const timer = setTimeout(checkTelegram, 1000);

    return () => clearTimeout(timer);
  }, []);

  return {
    user,
    isAvailable,
    webApp: telegramService.getWebApp(),
    showAlert: telegramService.showAlert.bind(telegramService),
    showConfirm: telegramService.showConfirm.bind(telegramService),
    close: telegramService.close.bind(telegramService),
  };
}
