import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { X } from 'lucide-react';
import { getProfile, saveProfile, UserProfile } from '@/lib/profile';
import { useToast } from '@/hooks/use-toast';
import { useExplainTexts } from '@/hooks/use-explain-texts';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProfileModal({ isOpen, onClose }: ProfileModalProps) {
  const [profile, setProfile] = useState<UserProfile>({ name: '', birth_date: '' });
  const { toast } = useToast();
  const { texts } = useExplainTexts();

  useEffect(() => {
    if (isOpen) {
      setProfile(getProfile());
    }
  }, [isOpen]);

  const handleSave = () => {
    if (!profile.name.trim()) {
      toast({
        title: "Ошибка",
        description: "Укажите имя",
        variant: "destructive",
      });
      return;
    }

    if (!profile.birth_date.trim()) {
      toast({
        title: "Ошибка", 
        description: "Укажите дату рождения",
        variant: "destructive",
      });
      return;
    }

    // Проверка формата даты
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(profile.birth_date)) {
      toast({
        title: "Ошибка",
        description: "Дата должна быть в формате YYYY-MM-DD",
        variant: "destructive",
      });
      return;
    }

    saveProfile(profile);
    toast({
      title: "Сохранено",
      description: "Профиль успешно сохранен",
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/50 z-50"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
        <Card className="w-full max-w-md bg-gradient-to-b from-purple-900 to-indigo-900 border border-white/20 text-white">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="text-white">Профиль</CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="text-white hover:bg-white/10 w-8 h-8 p-0"
                data-testid="profile-close"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="name" className="text-white">Имя</Label>
              <Input
                id="name"
                type="text"
                value={profile.name}
                onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
                className="bg-white/10 border-white/30 text-white placeholder:text-white/50"
                placeholder="Введите ваше имя"
                data-testid="input-name"
              />
            </div>
            
            <div>
              <Label htmlFor="birth_date" className="text-white">Дата рождения</Label>
              <Input
                id="birth_date"
                type="date"
                value={profile.birth_date}
                onChange={(e) => setProfile(prev => ({ ...prev, birth_date: e.target.value }))}
                className="bg-white/10 border-white/30 text-white placeholder:text-white/50"
                data-testid="input-birth-date"
              />
              <p className="text-xs text-white/60 mt-1">
                Формат: YYYY-MM-DD (например, 1990-06-15)
              </p>
            </div>
            
            <Button
              onClick={handleSave}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white"
              data-testid="btn-save-profile"
            >
              Сохранить
            </Button>

            {/* Объяснительные блоки */}
            {texts && (
              <div className="space-y-4 mt-6">
                {/* Что это за система */}
                <Card className="bg-white/5 border-white/20">
                  <CardContent className="p-0">
                    <Accordion type="single" collapsible>
                      <AccordionItem value="what-system" className="border-none">
                        <AccordionTrigger 
                          className="text-white hover:text-yellow-300 px-4 py-3 text-left text-sm"
                          data-testid="profile-what-trigger"
                        >
                          {texts.profile.what.title}
                        </AccordionTrigger>
                        <AccordionContent className="text-white/80 px-4 pb-4 text-sm">
                          <div dangerouslySetInnerHTML={{ __html: texts.profile.what.body.replace(/\n/g, '<br>') }} />
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </CardContent>
                </Card>

                {/* Что в профиле */}
                <Card className="bg-white/5 border-white/20">
                  <CardContent className="p-0">
                    <Accordion type="single" collapsible>
                      <AccordionItem value="about-profile" className="border-none">
                        <AccordionTrigger 
                          className="text-white hover:text-yellow-300 px-4 py-3 text-left text-sm"
                          data-testid="profile-about-trigger"
                        >
                          {texts.profile.about.title}
                        </AccordionTrigger>
                        <AccordionContent className="text-white/80 px-4 pb-4 text-sm">
                          <div dangerouslySetInnerHTML={{ __html: texts.profile.about.body.replace(/\n/g, '<br>') }} />
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </CardContent>
                </Card>

                {/* Дисклеймер */}
                <Card className="bg-white/5 border-white/20">
                  <CardContent className="p-0">
                    <Accordion type="single" collapsible>
                      <AccordionItem value="disclaimer" className="border-none">
                        <AccordionTrigger 
                          className="text-white hover:text-yellow-300 px-4 py-3 text-left text-sm"
                          data-testid="profile-disclaimer-trigger"
                        >
                          {texts.profile.disclaimer.title}
                        </AccordionTrigger>
                        <AccordionContent className="text-white/80 px-4 pb-4 text-sm">
                          <div dangerouslySetInnerHTML={{ __html: texts.profile.disclaimer.body.replace(/\n/g, '<br>') }} />
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </CardContent>
                </Card>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}