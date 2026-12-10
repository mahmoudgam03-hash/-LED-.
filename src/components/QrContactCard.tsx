import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Download, MessageSquare, Phone, QrCode, UserCheck } from 'lucide-react';
import {
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PROFESSION,
  buildQrPayload,
  type QrMode,
} from '../utils/filters';

const QR_MODES: Array<{ id: QrMode; label: string; hint: string }> = [
  {
    id: 'vcard',
    label: 'بطاقة اتصال vCard',
    hint: 'امسح الكود لحفظ الاسم، المهنة، ورقم الهاتف مباشرة في جهات اتصالك',
  },
  {
    id: 'whatsapp',
    label: 'واتساب مباشر',
    hint: 'امسح الكود لفتح محادثة واتساب فورية مع مهندس محمود شعبان',
  },
  {
    id: 'tel',
    label: 'اتصال هاتفي',
    hint: 'امسح الكود للاتصال المباشر على 01155709023',
  },
];

export const QrContactCard: React.FC = () => {
  const [mode, setMode] = useState<QrMode>('vcard');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [qrError, setQrError] = useState<boolean>(false);

  const activeMode = QR_MODES.find((m) => m.id === mode) ?? QR_MODES[0];

  useEffect(() => {
    let active = true;
    const payload = buildQrPayload(mode);

    QRCode.toDataURL(payload, {
      errorCorrectionLevel: 'M',
      margin: 2,
      width: 320,
      color: {
        dark: '#09090b',
        light: '#ffffff',
      },
    })
      .then((url) => {
        if (active) {
          setQrDataUrl(url);
          setQrError(false);
        }
      })
      .catch(() => {
        if (active) {
          setQrError(true);
        }
      });

    return () => {
      active = false;
    };
  }, [mode]);

  return (
    <div
      data-testid="qr-contact-card"
      className="mt-8 p-5 sm:p-6 rounded-2xl bg-zinc-950/90 border border-amber-500/30 shadow-xl"
    >
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <QrCode className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base font-extrabold text-white">باركود التواصل الذكي (QR Code)</h4>
            <p className="text-xs text-gray-400">امسح الكود بكاميرا الهاتف لحفظ البيانات أو التواصل</p>
          </div>
        </div>
      </div>

      {/* QR Mode Selector */}
      <div
        role="group"
        aria-label="نوع بيانات الباركود"
        className="grid grid-cols-3 gap-2 mb-5"
      >
        {QR_MODES.map((item) => {
          const isActive = item.id === mode;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setMode(item.id)}
              className={`px-2.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center justify-center gap-1.5 ${
                isActive
                  ? 'bg-amber-500 text-black shadow-[0_0_16px_rgba(212,175,55,0.4)]'
                  : 'bg-zinc-900 text-gray-300 hover:bg-zinc-800 border border-zinc-800'
              }`}
            >
              {item.id === 'vcard' && <UserCheck className="w-3.5 h-3.5 shrink-0" />}
              {item.id === 'whatsapp' && <MessageSquare className="w-3.5 h-3.5 shrink-0" />}
              {item.id === 'tel' && <Phone className="w-3.5 h-3.5 shrink-0" />}
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-5">
        <div className="bg-white p-3 rounded-2xl border-2 border-amber-400/80 shadow-[0_0_24px_rgba(212,175,55,0.22)] shrink-0">
          {qrDataUrl && !qrError ? (
            <img
              src={qrDataUrl}
              alt={`رمز QR للتواصل مع ${BUSINESS_NAME} (${activeMode.label})`}
              width={168}
              height={168}
              className="w-40 h-40 sm:w-44 sm:h-44 block rounded-lg"
            />
          ) : (
            <div className="w-40 h-40 sm:w-44 sm:h-44 flex items-center justify-center text-xs text-zinc-700 font-bold text-center p-4">
              {qrError ? 'تعذر إنشاء الباركود' : 'جاري توليد الباركود...'}
            </div>
          )}
        </div>

        <div className="flex-1 text-center sm:text-right space-y-2">
          <p className="text-sm font-extrabold text-amber-300">{BUSINESS_NAME}</p>
          <p className="text-xs text-gray-300 leading-relaxed">{BUSINESS_PROFESSION}</p>
          <p className="text-sm font-bold text-white tabular-nums" dir="ltr">
            {BUSINESS_PHONE_DISPLAY}
          </p>
          <p className="text-xs text-gray-400 leading-relaxed">{activeMode.hint}</p>

          {qrDataUrl && !qrError && (
            <a
              href={qrDataUrl}
              download={`mahmoud-shaban-qr-${mode}.png`}
              className="inline-flex items-center justify-center gap-2 mt-2 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-amber-300 border border-amber-500/35 rounded-xl text-xs font-bold transition"
            >
              <Download className="w-4 h-4" />
              <span>تنزيل الباركود (PNG)</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
