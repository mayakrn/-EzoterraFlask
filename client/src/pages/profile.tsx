import { useEffect, useMemo, useState } from "react";
import UnsubscribeModal from "@/components/UnsubscribeModal";
import { useToast } from "@/hooks/use-toast";

type Sub =
  | {
      user_rate: string;
      sub_status: "active" | "canceled" | "past_due" | "paused" | "expired";
      next_charge_date?: string;
      provider:
        | "app_store"
        | "google_play"
        | "stripe"
        | "yookassa"
        | "cloudpayments"
        | "tgtaps"
        | "other";
      portal_url?: string;
      support_url: string;
    }
  | null;

const wrap = "max-w-[480px] mx-auto px-4 py-6 text-[#111]";
const card =
  "border border-neutral-200 bg-white rounded-[14px] p-4 shadow-[0_1px_2px_rgba(17,17,17,.06),0_6px_24px_rgba(17,17,17,.06)]";
const h3 = "text-[15px] font-extrabold mb-2";
const p2 = "text-[13px] text-neutral-600 leading-[1.45]";
const row =
  "flex justify-between gap-4 py-2 border-b last:border-0 border-dashed border-neutral-200";
const keyc = "text-neutral-500 text-[13px]";
const valc = "font-semibold text-[14px]";
const btnPrimary =
  "inline-flex items-center justify-center h-10 px-4 rounded-lg bg-neutral-900 hover:bg-black text-white font-semibold disabled:opacity-60";
const btnGhost =
  "inline-flex items-center justify-center h-10 px-4 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-[#111] font-semibold";
const smLink = "text-[12px] text-neutral-500 underline underline-offset-2";

export default function ProfilePage() {
  // локально держим дату (у тебя уже есть источник — подставь)
  const [birth, setBirth] = useState<string>("");
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [sub, setSub] = useState<Sub>(null);
  const [subLoading, setSubLoading] = useState(true);
  const [showUnsubModal, setShowUnsubModal] = useState(false);
  const [unsubRequestSent, setUnsubRequestSent] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // подтяни актуальную дату из своего источника, если она уже где-то хранится
    // setBirth('1998-05-25')
  }, []);

  useEffect(() => {
    (async () => {
      try {
        setSubLoading(true);
        const r = await fetch("/api/subscription/status");
        setSub(r.ok ? await r.json() : null);
      } catch {
        setSub(null);
      } finally {
        setSubLoading(false);
      }
    })();
  }, []);

  const subStatusHuman = useMemo(() => {
    if (!sub) return "—";
    switch (sub.sub_status) {
      case "active":
        return "Активна";
      case "canceled":
        return "Отменена";
      case "past_due":
        return "Проблема с оплатой";
      case "paused":
        return "Пауза";
      case "expired":
        return "Истекла";
      default:
        return sub.sub_status;
    }
  }, [sub]);

  async function saveBirth() {
    try {
      if (!birth) return;
      setSaving(true);
      await fetch("/api/profile/set-birthdate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ birthdate: birth }),
      });
      setEditing(false);
    } catch {
      alert("Не удалось сохранить дату. Попробуйте позже.");
    } finally {
      setSaving(false);
    }
  }

  async function downloadPdf() {
    try {
      if (!birth) {
        alert("Сначала укажите дату рождения.");
        return;
      }
      const res = await fetch(`/api/pdf/profile?birthdate=${birth}`);
      if (!res.ok) throw new Error();
      const { url } = await res.json();
      const a = document.createElement("a");
      a.href = url;
      a.download = "";
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch {
      alert("PDF не найден для указанной даты. Напишите в поддержку.");
    }
  }

  function providerBtn() {
    if (!sub) return null;
    if (sub.sub_status !== "active") return null;

    switch (sub.provider) {
      case "app_store":
        return (
          <a
            className={btnGhost}
            href="https://apps.apple.com/account/subscriptions"
          >
            Открыть подписки Apple
          </a>
        );
      case "google_play":
        return (
          <a
            className={btnGhost}
            href="https://play.google.com/store/account/subscriptions"
          >
            Открыть подписки Google Play
          </a>
        );
      case "stripe":
      case "yookassa":
      case "cloudpayments":
      case "other":
        return sub.portal_url ? (
          <a className={btnGhost} href={sub.portal_url}>
            Управлять подпиской
          </a>
        ) : (
          <a className={btnGhost} href={sub.support_url}>
            Написать в поддержку
          </a>
        );
      case "tgtaps":
        return (
          <a className={btnGhost} href={sub.support_url}>
            Написать в поддержку
          </a>
        );
      default:
        return null;
    }
  }

  return (
    <section className={wrap}>
      <h2 className="text-[20px] font-extrabold mb-3">Мой профиль</h2>

      {/* Паспорт Майя */}
      <div className={card + " mb-4"}>
        <div className={h3}>Паспорт Майя</div>
        <div className={p2 + " mb-3"}>
          Дата рождения нужна для сопоставления вашего PDF-паспортa.
        </div>

        <div className={row}>
          <div className={keyc}>Дата рождения</div>
          {!editing ? (
            <div className={valc}>
              {birth || "—"}
              <button
                className="ml-3 text-[12px] underline underline-offset-2 text-neutral-500"
                onClick={() => setEditing(true)}
              >
                Изменить
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <input
                type="date"
                value={birth}
                onChange={(e) => setBirth(e.target.value)}
                className="h-9 px-2 rounded border border-neutral-300"
              />
              <button
                onClick={saveBirth}
                disabled={saving || !birth}
                className={btnGhost}
              >
                {saving ? "Сохраняю…" : "Сохранить"}
              </button>
              <button
                onClick={() => setEditing(false)}
                className="text-[12px] text-neutral-500 underline underline-offset-2"
              >
                Отмена
              </button>
            </div>
          )}
        </div>
      </div>

      {/* PDF-паспорт */}
      <div className={card + " mb-4"}>
        <div className={h3}>PDF-паспорт</div>
        <div className={p2}>Скачайте персональный PDF по вашей дате рождения.</div>
        <div className="mt-3 flex gap-10 items-center">
          <button
            className={btnPrimary}
            onClick={downloadPdf}
            disabled={!birth}
            title={!birth ? "Сначала укажите дату рождения" : ""}
          >
            Скачать мой PDF
          </button>
          <a
            className={smLink}
            href="/support"
            title="Если файл не найдён — напишите в поддержку"
          >
            Файл не нашёлся?
          </a>
        </div>
      </div>

      {/* Подписка */}
      <div className={card}>
        <div className={h3}>Подписка</div>

        {subLoading ? (
          <div className="state">Загрузка…</div>
        ) : !sub ? (
          <div className="state">Нет данных о подписке</div>
        ) : (
          <>
            <div className={row}>
              <div className={keyc}>Тариф</div>
              <div className={valc}>{sub.user_rate || "—"}</div>
            </div>
            <div className={row}>
              <div className={keyc}>Статус</div>
              <div className={valc}>{subStatusHuman}</div>
            </div>
            <div className={row}>
              <div className={keyc}>Следующее списание</div>
              <div className={valc}>{sub.next_charge_date || "—"}</div>
            </div>

            <div className="mt-3 flex gap-3 flex-wrap">
              {providerBtn()}
              {sub.sub_status === "active" && (
                <button
                  onClick={() => setShowUnsubModal(true)}
                  className="inline-flex items-center justify-center h-10 px-4 rounded-lg bg-red-100 hover:bg-red-200 text-red-700 font-semibold transition-colors"
                  data-testid="button-unsubscribe"
                >
                  Отказаться
                </button>
              )}
            </div>

            <div className="mt-2">
              {/* «мелкая строка» для отмены */}
              <a
                className={smLink}
                href={sub.support_url || "/support"}
                title="Отмена через поддержку"
              >
                Хотите отменить? Напишите в поддержку →
              </a>
            </div>

            {unsubRequestSent && (
              <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-[13px] text-green-700 font-medium">
                  Заявка на отмену отправлена, ожидайте ответа поддержки.
                </p>
              </div>
            )}

            <div className="mt-2 text-[12px] text-neutral-500">
              Отмена действует с конца оплаченного периода. Возвраты — по
              правилам платёжного провайдера.
            </div>
          </>
        )}
      </div>

      {/* Модалка отмены подписки */}
      <UnsubscribeModal
        open={showUnsubModal}
        onClose={() => setShowUnsubModal(false)}
        prefill={{
          userId: "123456", // В реальном приложении получать из Telegram
          provider: sub?.provider,
          rate: sub?.user_rate,
          subStatus: sub?.sub_status,
          nextChargeDate: sub?.next_charge_date
        }}
        onSuccess={() => {
          setUnsubRequestSent(true);
          toast({
            title: "Заявка отправлена",
            description: "Мы рассмотрим вашу заявку и свяжемся с вами.",
          });
        }}
      />
    </section>
  );
}