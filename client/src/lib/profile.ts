export interface UserProfile {
  name: string;
  birth_date: string;
}

const PROFILE_KEY = 'user';

// Получить профиль из localStorage
export function getProfile(): UserProfile {
  try {
    const stored = localStorage.getItem(PROFILE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error reading profile from localStorage:', error);
  }
  
  // Дефолтный профиль
  return {
    name: 'User',
    birth_date: ''
  };
}

// Сохранить профиль в localStorage
export function saveProfile(profile: UserProfile): void {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch (error) {
    console.error('Error saving profile to localStorage:', error);
  }
}

// Проверить, заполнен ли профиль
export function isProfileComplete(profile: UserProfile): boolean {
  return profile.birth_date.trim() !== '';
}