import { apiRequest } from './queryClient';
import { MayanProfile, DailyForecast } from '@/types/mayan';

const API_BASE = '/api';

export const mayanApi = {
  async calculateProfile(data: {
    tg_name: string;
    birth_date: string;
    birth_time?: string;
    birth_tz?: string;
  }): Promise<MayanProfile> {
    const response = await apiRequest('POST', `${API_BASE}/profile/birth`, data);
    return response.json();
  },

  async getDailyForecast(date?: string, tz?: string): Promise<DailyForecast> {
    const params = new URLSearchParams();
    if (date) params.append('date', date);
    if (tz) params.append('tz', tz);
    
    const response = await apiRequest('GET', `${API_BASE}/daily?${params.toString()}`);
    return response.json();
  },

  async getForecastField(data: Record<string, any> = {}): Promise<string> {
    const response = await apiRequest('POST', `${API_BASE}/ui/forecast-field`, data);
    return response.text();
  },

  async getPracticeField(): Promise<string> {
    const response = await apiRequest('POST', `${API_BASE}/ui/practice-field`, {});
    return response.text();
  },

  async getBirthProfile(birth_date: string): Promise<any> {
    const response = await apiRequest('POST', `${API_BASE}/profile/birth`, { birth_date });
    return response.json();
  },

  async getPdfStatus(): Promise<string> {
    const response = await apiRequest('POST', `${API_BASE}/ui/pdf-status`, {});
    return response.text();
  },

  async generatePdf(data: {
    tg_name: string;
    birth_date: string;
  }): Promise<Blob> {
    const response = await apiRequest('POST', `${API_BASE}/pdf/generate`, data);
    return response.blob();
  },

  async authenticateWithTelegram(initData: string): Promise<{ access_token: string }> {
    const response = await apiRequest('POST', `${API_BASE}/auth/telegram/init`, {
      initData,
    });
    return response.json();
  },
};
