import { useQuery } from '@tanstack/react-query';

type Sub = {
  user_rate: string;
  sub_status: 'active' | 'canceled' | 'past_due' | 'paused' | 'expired';
  period_end?: string;
  next_charge_date?: string;
  provider: 'app_store' | 'google_play' | 'stripe' | 'yookassa' | 'cloudpayments' | 'tgtaps' | 'other';
  external_subscription_id?: string;
  portal_url?: string;
  support_url: string;
};

export default function SubscriptionPage() {
  const { data, isLoading, isError } = useQuery<Sub>({
    queryKey: ['subStatus'],
    queryFn: async () => {
      const res = await fetch('/api/subscription/status');
      if (!res.ok) throw new Error();
      return res.json();
    },
  });

  if (isLoading) return <div className="state">Загрузка…</div>;
  if (isError || !data) return <div className="state">Нет данных</div>;

  const p = data;

  return (
    <section 
      className="px-4 py-6 max-w-[480px] mx-auto min-h-screen"
      style={{
        fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, Ubuntu, Arial, sans-serif',
        color: 'var(--ez-black)',
        background: 'var(--ez-bg)'
      }}
    >
      <h2 className="text-xl font-extrabold mb-4" style={{ color: 'var(--ez-black)' }}>
        Управление подпиской
      </h2>

      {/* Статус подписки */}
      <div 
        className="bg-white rounded-[14px] p-4 mb-4"
        style={{ 
          border: `1px solid var(--ez-border)`,
          boxShadow: '0 1px 2px rgba(17,17,17,0.06), 0 6px 24px rgba(17,17,17,0.06)'
        }}
      >
        <Row k="Тариф" v={p.user_rate} />
        <Row k="Статус" v={humanStatus(p.sub_status, p.period_end)} />
        <Row k="Следующее списание" v={p.next_charge_date || '—'} />
        <Row k="Способ оплаты" v={humanProvider(p.provider)} />
      </div>

      {/* Действия с подпиской */}
      <Actions p={p} />

      {/* Юридическая информация */}
      <p className="text-xs mt-4" style={{ color: 'var(--ez-muted)' }}>
        Отмена действует с конца оплаченного периода. Возвраты — по правилам платёжного провайдера.
      </p>

      <div className="flex gap-8 mt-2">
        <a 
          className="text-sm underline" 
          href={p.support_url}
          style={{ color: 'var(--ez-black)' }}
        >
          Написать в поддержку
        </a>
        <a 
          className="text-sm underline"
          href="/legal/refund"
          style={{ color: 'var(--ez-black)' }}
        >
          Условия и возвраты
        </a>
      </div>
    </section>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between py-2 border-b border-dashed last:border-none" style={{ borderColor: 'var(--ez-border)' }}>
      <div className="text-sm" style={{ color: 'var(--ez-muted)' }}>
        {k}
      </div>
      <div className="font-semibold" style={{ color: 'var(--ez-black)' }}>
        {v}
      </div>
    </div>
  );
}

function Actions({ p }: { p: Sub }) {
  if (p.sub_status !== 'active') {
    return (
      <div className="state">
        Подписка не активна{p.period_end ? ` (доступ до ${p.period_end})` : ''}
      </div>
    );
  }

  switch (p.provider) {
    case 'app_store':
      return <Button href="https://apps.apple.com/account/subscriptions">Открыть подписки Apple</Button>;
    case 'google_play':
      return <Button href="https://play.google.com/store/account/subscriptions">Открыть подписки Google Play</Button>;
    case 'stripe':
    case 'yookassa':
    case 'cloudpayments':
    case 'other':
      return p.portal_url
        ? <Button href={p.portal_url}>Управлять подпиской</Button>
        : <Button href={p.support_url}>Написать в поддержку</Button>;
    case 'tgtaps':
      return (
        <div className="state">
          Для отмены используйте список подписок в Telegram / TgTaps.
        </div>
      );
  }
}

function Button({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center h-10 px-4 rounded-lg text-white font-semibold transition-colors hover:bg-black mb-4"
      style={{ background: 'var(--ez-black)' }}
    >
      {children}
    </a>
  );
}

function humanStatus(s: Sub['sub_status'], end?: string) {
  switch (s) {
    case 'active':
      return 'Активна';
    case 'canceled':
      return `Отменена${end ? ` (доступ до ${end})` : ''}`;
    case 'past_due':
      return 'Проблема с оплатой';
    case 'paused':
      return 'Пауза';
    case 'expired':
      return 'Истекла';
    default:
      return s;
  }
}

function humanProvider(p: Sub['provider']) {
  return ({
    app_store: 'App Store',
    google_play: 'Google Play',
    stripe: 'Stripe',
    yookassa: 'ЮKassa',
    cloudpayments: 'CloudPayments',
    tgtaps: 'TgTaps',
    other: 'Другое'
  }[p]);
}