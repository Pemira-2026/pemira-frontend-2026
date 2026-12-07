import React, { useEffect, useRef, useState } from 'react';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';

interface TurnstileWidgetProps {
  onVerify: (token: string) => void;
  onExpire?: () => void;
  onError?: (error: string) => void;
}

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: string | HTMLElement,
        options: {
          sitekey: string;
          callback?: (token: string) => void;
          'error-callback'?: (error: any) => void;
          'expired-callback'?: () => void;
          theme?: 'light' | 'dark' | 'auto';
        }
      ) => string;
      reset: (widgetId: string) => void;
      remove: (widgetId: string) => void;
    };
    onTurnstileLoaded?: () => void;
  }
}

export const TurnstileWidget: React.FC<TurnstileWidgetProps> = ({
  onVerify,
  onExpire,
  onError,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const onVerifyRef = useRef(onVerify);
  const onExpireRef = useRef(onExpire);
  const onErrorRef = useRef(onError);
  onVerifyRef.current = onVerify;
  onExpireRef.current = onExpire;
  onErrorRef.current = onError;

  const [isVerified, setIsVerified] = useState(false);
  const [hasRealWidget, setHasRealWidget] = useState(false);
  const [simulatedChecked, setSimulatedChecked] = useState(false);

  const siteKey = (import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined)?.trim() || '';
  const isDevKey = !siteKey || siteKey.startsWith('1x00000000000000000000AA') || siteKey.includes('CHANGEME');

  useEffect(() => {
    const renderWidget = () => {
      if (!window.turnstile || !containerRef.current || widgetIdRef.current) return;

      try {
        const id = window.turnstile.render(containerRef.current, {
          sitekey: siteKey,
          theme: 'light',
          callback: (token: string) => {
            setIsVerified(true);
            onVerifyRef.current(token);
          },
          'expired-callback': () => {
            setIsVerified(false);
            onExpireRef.current?.();
          },
          'error-callback': (err: any) => {
            console.warn('Turnstile error:', err);
            onErrorRef.current?.('Gagal memverifikasi Turnstile');
          },
        });
        widgetIdRef.current = id;
        setHasRealWidget(true);
      } catch (e: any) {
        console.warn('Error rendering Turnstile:', e);
      }
    };

    if (siteKey && !isDevKey) {
      if (window.turnstile) {
        renderWidget();
      } else {
        const existing = document.querySelector<HTMLScriptElement>(
          'script[src^="https://challenges.cloudflare.com/turnstile/v0/api.js"]'
        );
        if (existing) {
          existing.addEventListener('load', renderWidget, { once: true });
        } else {
          const script = document.createElement('script');
          script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
          script.async = true;
          script.defer = true;
          script.addEventListener('load', renderWidget, { once: true });
          script.addEventListener('error', () => {
            console.warn('Could not load Cloudflare Turnstile script');
          }, { once: true });
          document.head.appendChild(script);
        }
      }
    }

    return () => {
      if (widgetIdRef.current && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // ignore cleanup errors
        }
        widgetIdRef.current = null;
      }
    };
  }, [siteKey, isDevKey]);

  // Dev simulation handler
  const handleToggleSimulated = () => {
    const next = !simulatedChecked;
    setSimulatedChecked(next);
    setIsVerified(next);
    if (next) {
      onVerify('pemira-verified-human-turnstile-token');
    } else if (onExpire) {
      onExpire();
    }
  };

  return (
    <div className="w-full bg-white rounded-2xl border-2 border-[#212e5d] p-3.5 shadow-[2px_2px_0px_0px_#212e5d]">
      <div className="flex items-center justify-between mb-2 pb-2 border-b border-[#c8d1d9]">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#00828a]" />
          <span className="text-xs font-black uppercase tracking-wider text-[#212e5d]">
            Verifikasi Anti-Bot Mahasiswa (Turnstile)
          </span>
        </div>
        {isVerified && (
          <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-400">
            <CheckCircle2 className="w-3 h-3" />
            <span>Terverifikasi Human</span>
          </span>
        )}
      </div>

      {/* Real Cloudflare Widget Target */}
      <div ref={containerRef} className="my-1 flex justify-center min-h-[50px]" />

      {/* Development / Fallback Interactive Simulator */}
      {(!hasRealWidget || isDevKey) && (
        <div className="p-3 bg-[#efefef] rounded-xl border border-[#c8d1d9] flex items-center justify-between gap-3">
          <label className="flex items-center gap-2.5 cursor-pointer text-xs font-bold text-[#212e5d]">
            <input
              type="checkbox"
              checked={simulatedChecked}
              onChange={handleToggleSimulated}
              className="w-4 h-4 accent-[#00828a] rounded cursor-pointer"
            />
            <span>Saya bukan robot (Verifikasi Mahasiswa Asli)</span>
          </label>
          <span className="text-[10px] text-[#57607e] font-mono bg-white px-2 py-0.5 rounded border border-[#c8d1d9]">
            {isDevKey ? 'Mode Simulasi' : 'Cloudflare Turnstile'}
          </span>
        </div>
      )}
    </div>
  );
};
