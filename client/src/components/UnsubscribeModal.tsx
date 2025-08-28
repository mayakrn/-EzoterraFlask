import { useState, useEffect, useRef } from 'react';

interface UnsubscribeModalProps {
  open: boolean;
  onClose: () => void;
  prefill: {
    userId?: string;
    username?: string;
    email?: string;
    provider?: string;
    rate?: string;
    subStatus?: string;
    nextChargeDate?: string;
  };
  onSuccess?: () => void;
}

export default function UnsubscribeModal({ 
  open, 
  onClose, 
  prefill,
  onSuccess 
}: UnsubscribeModalProps) {
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const isValidComment = comment.trim().length >= 5;

  // Focus textarea when modal opens
  useEffect(() => {
    if (open && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [open]);

  // Handle ESC key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        onClose();
      }
    };

    if (open) {
      document.addEventListener('keydown', handleEsc);
      return () => document.removeEventListener('keydown', handleEsc);
    }
  }, [open, onClose]);

  // Handle overlay click
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleSubmit = async () => {
    if (!isValidComment || submitting) return;

    try {
      setSubmitting(true);
      setError(null);

      const payload = {
        user_id: prefill.userId || undefined,
        username: prefill.username || undefined,
        email: prefill.email || undefined,
        provider: prefill.provider || undefined,
        rate: prefill.rate || undefined,
        sub_status: prefill.subStatus || undefined,
        next_charge_date: prefill.nextChargeDate || undefined,
        comment: comment.trim(),
        user_agent: navigator.userAgent,
        ts: new Date().toISOString()
      };

      const response = await fetch('/api/unsubscribe/request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        
        if (response.status === 429) {
          throw new Error('Вы уже отправили заявку недавно. Повторите позже.');
        } else if (response.status === 400) {
          throw new Error('Проверьте правильность заполнения формы.');
        } else {
          throw new Error('Не удалось отправить, попробуйте позже');
        }
      }

      // Success
      onClose();
      onSuccess?.();
      
      // Reset form
      setComment('');
      setError(null);
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось отправить, попробуйте позже');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    setComment('');
    setError(null);
    onClose();
  };

  if (!open) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/60 z-50 grid place-items-center p-4"
      onClick={handleOverlayClick}
    >
      <div className="max-w-[480px] w-[92%] bg-white rounded-2xl p-5 shadow-[0_1px_2px_rgba(17,17,17,.06),0_12px_36px_rgba(17,17,17,.16)]">
        {/* Header */}
        <h2 className="text-[18px] font-extrabold mb-1.5">
          Отмена подписки
        </h2>
        <p className="text-[13px] text-neutral-600 mb-3">
          Отмена производится через поддержку. Оставьте комментарий, мы поможем отменить подписку.
        </p>

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Причина/комментарий…"
          className="w-full h-28 p-3 border border-neutral-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-400 resize-none"
          data-testid="unsubscribe-comment"
        />

        {/* Hint */}
        <p className="text-[12px] text-neutral-500 mt-2">
          Укажите @username или e-mail, чтобы мы быстрее нашли вашу подписку.
        </p>

        {/* Error */}
        {error && (
          <p className="text-[12px] text-red-600 mt-2" data-testid="unsubscribe-error">
            {error}
          </p>
        )}

        {/* Buttons */}
        <div className="mt-4 flex gap-3">
          <button
            onClick={handleSubmit}
            disabled={!isValidComment || submitting}
            className="h-10 px-4 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-semibold disabled:opacity-60 transition-colors"
            data-testid="button-submit-unsubscribe"
          >
            {submitting ? 'Отправляем...' : 'Отправить'}
          </button>
          
          <button
            onClick={handleCancel}
            className="h-10 px-4 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-[#111] font-semibold transition-colors"
            data-testid="button-cancel-unsubscribe"
          >
            Отказаться
          </button>
        </div>
      </div>
    </div>
  );
}