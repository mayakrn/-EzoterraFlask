import { useState } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollText, CheckCircle, FileText, Download, RotateCcw } from 'lucide-react';
import { mayanApi } from '@/lib/api';
import { useTelegram } from '@/hooks/use-telegram';
import { useToast } from '@/hooks/use-toast';

export default function PDFPassport() {
  const [formData, setFormData] = useState({
    tg_name: '',
    birth_date: '',
  });
  const [pdfGenerated, setPdfGenerated] = useState(false);
  
  const { user } = useTelegram();
  const { toast } = useToast();

  // Set Telegram user name when available
  useState(() => {
    if (user?.first_name) {
      setFormData(prev => ({ ...prev, tg_name: user.first_name }));
    }
  });

  const {
    data: pdfStatus,
    refetch: refetchStatus,
    isLoading: isCheckingStatus,
  } = useQuery({
    queryKey: ['/api/ui/pdf-status'],
    queryFn: mayanApi.getPdfStatus,
    enabled: false,
  });

  const generateMutation = useMutation({
    mutationFn: mayanApi.generatePdf,
    onSuccess: (blob) => {
      // Create download link
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = `Ezoterra_Maya_passport_${formData.tg_name}_${formData.birth_date.replace(/-/g, '')}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      setPdfGenerated(true);
      toast({
        title: "PDF создан!",
        description: "Ваш паспорт души успешно сгенерирован и скачан.",
      });
    },
    onError: (error) => {
      toast({
        title: "Ошибка",
        description: "Не удалось создать PDF. Попробуйте снова.",
        variant: "destructive",
      });
      console.error('PDF generation error:', error);
    },
  });

  const handleCheckStatus = () => {
    refetchStatus();
  };

  const handleGenerate = () => {
    if (!formData.tg_name || !formData.birth_date) {
      toast({
        title: "Ошибка",
        description: "Пожалуйста, заполните все поля",
        variant: "destructive",
      });
      return;
    }

    generateMutation.mutate(formData);
  };

  return (
    <section className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-serif text-gradient mb-2 flex items-center">
          <ScrollText className="mr-2 w-6 h-6" />
          Паспорт души
        </h2>
        <p className="text-space-300">Получите персональный PDF-паспорт с вашим майянским профилем</p>
      </div>

      {/* PDF Status */}
      <Card className="card-gradient border border-mystic-800 mb-6">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium text-space-100 mb-1">Статус паспорта</h3>
              <p className="text-space-400 text-sm">Проверьте готовность вашего документа</p>
            </div>
            <Button
              onClick={handleCheckStatus}
              disabled={isCheckingStatus}
              variant="outline"
              className="bg-mystic-700 hover:bg-mystic-600 text-space-100 border-mystic-600"
              data-testid="button-check-pdf-status"
            >
              <RotateCcw className={`mr-1 w-4 h-4 ${isCheckingStatus ? 'animate-spin' : ''}`} />
              Проверить
            </Button>
          </div>
          
          <Card className="mt-4 bg-space-800">
            <CardContent className="p-4">
              <div className="flex items-center">
                <CheckCircle className="text-green-400 mr-2 w-5 h-5" />
                <span className="text-green-400 font-medium" data-testid="text-pdf-status">
                  {pdfStatus || 'готово'}
                </span>
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>

      {/* PDF Generation Form */}
      <Card className="card-gradient border border-mystic-800 mb-6">
        <CardContent className="p-6">
          <h3 className="text-lg font-serif text-gold-400 mb-4">Данные для паспорта</h3>
          
          <div className="space-y-4">
            <div>
              <Label className="block text-sm font-medium text-space-200 mb-2">Имя</Label>
              <Input
                type="text"
                value={formData.tg_name}
                onChange={(e) => setFormData(prev => ({ ...prev, tg_name: e.target.value }))}
                className="bg-space-800 border-mystic-700 text-space-100 focus:border-gold-400 focus:ring-gold-400/20"
                placeholder="Ваше имя"
                data-testid="input-pdf-name"
              />
            </div>
            
            <div>
              <Label className="block text-sm font-medium text-space-200 mb-2">Дата рождения</Label>
              <Input
                type="date"
                value={formData.birth_date}
                onChange={(e) => setFormData(prev => ({ ...prev, birth_date: e.target.value }))}
                className="bg-space-800 border-mystic-700 text-space-100 focus:border-gold-400 focus:ring-gold-400/20"
                data-testid="input-pdf-birth-date"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Generate Button */}
      <Button
        onClick={handleGenerate}
        disabled={generateMutation.isPending}
        className="w-full gold-gradient text-space-950 font-semibold py-4 px-6 rounded-xl hover:scale-105 transition-transform duration-200 pulse-gold mb-6"
        data-testid="button-generate-pdf"
      >
        <FileText className="mr-2 w-5 h-5" />
        {generateMutation.isPending ? 'Генерирую паспорт...' : 'Сгенерировать паспорт души'}
      </Button>

      {/* PDF Success Message */}
      {pdfGenerated && (
        <Card className="card-gradient border border-gold-600/30 mystical-border">
          <CardContent className="p-6 text-center">
            <FileText className="w-16 h-16 text-gold-400 mb-4 mx-auto" />
            <h3 className="text-lg font-serif text-gradient mb-2">Ваш паспорт готов!</h3>
            <p className="text-space-300 mb-4">
              Персональный майянский паспорт души был автоматически скачан
            </p>
            
            <Button
              onClick={handleGenerate}
              variant="outline"
              className="bg-green-600 hover:bg-green-700 text-white border-green-600"
              data-testid="button-download-again"
            >
              <Download className="mr-2 w-4 h-4" />
              Скачать снова
            </Button>
          </CardContent>
        </Card>
      )}
    </section>
  );
}
