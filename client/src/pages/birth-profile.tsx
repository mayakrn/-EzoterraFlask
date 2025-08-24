import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Calculator, User, Calendar, Star, LockKeyholeOpen, Music, Waves, DoorClosed } from 'lucide-react';
import { mayanApi } from '@/lib/api';
import { MayanProfile } from '@/types/mayan';
import { useTelegram } from '@/hooks/use-telegram';
import { useToast } from '@/hooks/use-toast';

export default function BirthProfile() {
  const [profile, setProfile] = useState<MayanProfile | null>(null);
  const [formData, setFormData] = useState({
    tg_name: '',
    birth_date: '',
  });
  
  const { user } = useTelegram();
  const { toast } = useToast();

  // Set Telegram user name when available
  useState(() => {
    if (user?.first_name) {
      setFormData(prev => ({ ...prev, tg_name: user.first_name }));
    }
  });

  const calculateMutation = useMutation({
    mutationFn: mayanApi.calculateProfile,
    onSuccess: (data) => {
      setProfile(data);
      toast({
        title: "Профиль рассчитан!",
        description: "Ваш майянский профиль успешно создан.",
      });
    },
    onError: (error) => {
      toast({
        title: "Ошибка",
        description: "Не удалось рассчитать профиль. Попробуйте снова.",
        variant: "destructive",
      });
      console.error('Profile calculation error:', error);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.birth_date) {
      toast({
        title: "Ошибка",
        description: "Пожалуйста, введите дату рождения",
        variant: "destructive",
      });
      return;
    }

    calculateMutation.mutate(formData);
  };

  return (
    <section className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-serif text-gradient mb-2 flex items-center">
          <User className="mr-2 w-6 h-6" />
          Профиль души
        </h2>
        <p className="text-space-300">Введите дату рождения для расчёта вашего майянского профиля</p>
      </div>

      {/* Birth Date Input Form */}
      <div className="mb-8">
        <Card className="card-gradient border border-mystic-800">
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label className="text-sm font-medium text-space-200 mb-2 flex items-center">
                  <User className="mr-1 w-4 h-4 text-gold-400" />
                  Имя (из Telegram)
                </Label>
                <Input
                  type="text"
                  value={formData.tg_name}
                  onChange={(e) => setFormData(prev => ({ ...prev, tg_name: e.target.value }))}
                  className="bg-space-800 border-mystic-700 text-space-100 focus:border-gold-400 focus:ring-gold-400/20"
                  placeholder="Ваше имя"
                  data-testid="input-tg-name"
                />
              </div>
              
              <div>
                <Label className="text-sm font-medium text-space-200 mb-2 flex items-center">
                  <Calendar className="mr-1 w-4 h-4 text-gold-400" />
                  Дата рождения
                </Label>
                <Input
                  type="date"
                  value={formData.birth_date}
                  onChange={(e) => setFormData(prev => ({ ...prev, birth_date: e.target.value }))}
                  className="bg-space-800 border-mystic-700 text-space-100 focus:border-gold-400 focus:ring-gold-400/20"
                  data-testid="input-birth-date"
                />
              </div>
              
              <Button
                type="submit"
                disabled={calculateMutation.isPending}
                className="w-full gold-gradient text-space-950 font-semibold py-3 px-6 rounded-lg hover:scale-105 transition-transform duration-200"
                data-testid="button-calculate-profile"
              >
                <Calculator className="mr-2 w-4 h-4" />
                {calculateMutation.isPending ? 'Рассчитываю...' : 'Рассчитать профиль'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Profile Results */}
      {profile && (
        <Card className="card-gradient border border-gold-600/30 mystical-border">
          <CardContent className="p-6">
            <h3 className="text-xl font-serif text-gradient mb-4 text-center">
              Ваш майянский профиль
            </h3>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="text-center">
                <Card className="bg-space-800 border-mystic-700 p-4">
                  <Star className="w-8 h-8 text-gold-400 mb-2 mx-auto" />
                  <p className="text-xs text-space-400 uppercase tracking-wide">Кин</p>
                  <p className="text-2xl font-bold text-gradient" data-testid="text-profile-kin">
                    {profile.kin}
                  </p>
                </Card>
              </div>
              
              <div className="text-center">
                <Card className="bg-space-800 border-mystic-700 p-4">
                  <LockKeyholeOpen className="w-8 h-8 text-gold-400 mb-2 mx-auto" />
                  <p className="text-xs text-space-400 uppercase tracking-wide">Печать</p>
                  <p className="text-2xl font-bold text-gradient" data-testid="text-profile-seal">
                    {profile.seal}
                  </p>
                </Card>
              </div>
              
              <div className="text-center">
                <Card className="bg-space-800 border-mystic-700 p-4">
                  <Music className="w-8 h-8 text-gold-400 mb-2 mx-auto" />
                  <p className="text-xs text-space-400 uppercase tracking-wide">Тон</p>
                  <p className="text-2xl font-bold text-gradient" data-testid="text-profile-tone">
                    {profile.tone}
                  </p>
                </Card>
              </div>
              
              <div className="text-center">
                <Card className="bg-space-800 border-mystic-700 p-4">
                  <Waves className="w-8 h-8 text-gold-400 mb-2 mx-auto" />
                  <p className="text-xs text-space-400 uppercase tracking-wide">Волновой модуль</p>
                  <p className="text-2xl font-bold text-gradient" data-testid="text-profile-wavespell">
                    {profile.wavespell}
                  </p>
                </Card>
              </div>
            </div>

            {profile.is_gap && (
              <Card className="text-center p-4 gold-gradient" data-testid="gap-indicator">
                <DoorClosed className="w-5 h-5 text-space-950 inline mr-2" />
                <span className="text-space-950 font-semibold">
                  Портал Галактического активационного портала
                </span>
              </Card>
            )}
          </CardContent>
        </Card>
      )}
    </section>
  );
}
