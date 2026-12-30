import React, { useEffect } from 'react';
import {
  X,
  RotateCcw,
  UserCheck,
  Store,
  Shield,
  MapPin,
  AlertTriangle,
  Sparkles,
  Radio,
  Smartphone,
  Monitor
} from 'lucide-react';

export default function PitchDevTools({
  isOpen,
  onClose,
  user,
  mobilePreview,
  onToggleMobilePreview,
  onResetDemo,
  hamizanBoosted,
  onToggleHamizanBoost,
  onSwitchRole,
  onJumpAnjung,
  onJumpStale,
  onJumpBoost,
  onJumpGoLive,
  busy
}) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeRole = !user ? 'guest' : user.role === 'mod' ? 'mod' : 'seller';

  return (
    <aside
      role="dialog"
      aria-label="Pitch DevTools"
      className="fixed bottom-4 right-4 z-[1400] w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-slate-700 bg-slate-900/95 p-4 text-slate-100 shadow-2xl backdrop-blur"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-700/80 pb-2.5">
        <div className="flex items-center gap-2">
          <img
            src="/dango-mascot.png"
            alt="Dango"
            className="h-6 w-6 rounded-md bg-white/95 p-0.5 object-contain"
          />
          <div>
            <div className="text-xs font-extrabold tracking-wide text-white">Pitch DevTools</div>
            <div className="text-[10px] text-slate-400">Ctrl+Shift+D · or 5× tap Dango logo</div>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Pitch DevTools"
          className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-3 space-y-3.5">
        {/* 1. Demo State */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Demo State</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Perpetual Freshness ON
            </span>
          </div>
          <button
            type="button"
            disabled={busy}
            onClick={onResetDemo}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-teal-600 px-3 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-teal-500 disabled:opacity-60"
          >
            <RotateCcw className={`h-3.5 w-3.5 ${busy ? 'animate-spin' : ''}`} />
            {busy ? 'Resetting...' : 'Reset Demo State'}
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={onToggleHamizanBoost}
            className={`mt-1.5 flex w-full items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition disabled:opacity-60 ${
              hamizanBoosted
                ? 'border-amber-400/70 bg-amber-500/20 text-amber-200 hover:bg-amber-500/30'
                : 'border-slate-600 bg-slate-800/80 text-slate-200 hover:border-amber-400 hover:bg-slate-800'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            {hamizanBoosted ? 'Unboost Hamizan (OFF)' : 'Boost Hamizan (RM 2)'}
          </button>
        </div>

        {/* 2. Instant Role Switcher */}
        <div>
          <div className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Instant Role Switcher (0ms)
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <button
              type="button"
              disabled={busy}
              onClick={() => onSwitchRole('guest')}
              className={`flex flex-col items-center gap-1 rounded-xl border px-2 py-2 text-[10px] font-bold transition ${
                activeRole === 'guest'
                  ? 'border-teal-400 bg-teal-500/20 text-teal-200'
                  : 'border-slate-700 bg-slate-800/80 text-slate-300 hover:bg-slate-800'
              }`}
            >
              <UserCheck className="h-3.5 w-3.5" />
              <span>Guest</span>
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => onSwitchRole('seller')}
              className={`flex flex-col items-center gap-1 rounded-xl border px-2 py-2 text-[10px] font-bold transition ${
                activeRole === 'seller'
                  ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                  : 'border-slate-700 bg-slate-800/80 text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Store className="h-3.5 w-3.5" />
              <span>Hero Seller</span>
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => onSwitchRole('mod')}
              className={`flex flex-col items-center gap-1 rounded-xl border px-2 py-2 text-[10px] font-bold transition ${
                activeRole === 'mod'
                  ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                  : 'border-slate-700 bg-slate-800/80 text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Shield className="h-3.5 w-3.5" />
              <span>Moderator</span>
            </button>
          </div>
        </div>

        {/* 3. Q&A Quick-Jumpers */}
        <div>
          <div className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Q&amp;A Quick-Jumpers
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={onJumpAnjung}
              className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/80 px-2.5 py-2 text-left text-[11px] font-semibold text-slate-200 transition hover:border-teal-400 hover:bg-slate-800"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0 text-teal-400" />
              <span className="truncate">Anjung +3</span>
            </button>
            <button
              type="button"
              onClick={onJumpStale}
              className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/80 px-2.5 py-2 text-left text-[11px] font-semibold text-slate-200 transition hover:border-amber-400 hover:bg-slate-800"
            >
              <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-400" />
              <span className="truncate">45m Stale</span>
            </button>
            <button
              type="button"
              onClick={onJumpBoost}
              className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/80 px-2.5 py-2 text-left text-[11px] font-semibold text-slate-200 transition hover:border-amber-400 hover:bg-slate-800"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-300" />
              <span className="truncate">Peak-Boost</span>
            </button>
            <button
              type="button"
              onClick={onJumpGoLive}
              className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/80 px-2.5 py-2 text-left text-[11px] font-semibold text-slate-200 transition hover:border-emerald-400 hover:bg-slate-800"
            >
              <Radio className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
              <span className="truncate">Go Live Form</span>
            </button>
          </div>
        </div>

        {/* 4. Viewport Preview Toggle */}
        <div className="border-t border-slate-700/80 pt-2.5">
          <button
            type="button"
            onClick={onToggleMobilePreview}
            className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-xs font-bold transition ${
              mobilePreview
                ? 'border-indigo-400 bg-indigo-500/20 text-indigo-200'
                : 'border-slate-700 bg-slate-800/80 text-slate-200 hover:bg-slate-800'
            }`}
          >
            <span className="flex items-center gap-1.5">
              {mobilePreview ? <Monitor className="h-3.5 w-3.5" /> : <Smartphone className="h-3.5 w-3.5" />}
              <span>{mobilePreview ? 'Exit Mobile Frame' : 'Mobile Preview (390px)'}</span>
            </span>
            <span className="rounded-md bg-slate-950/60 px-1.5 py-0.5 font-mono text-[10px]">
              {mobilePreview ? 'ON' : 'OFF'}
            </span>
          </button>
        </div>
      </div>
    </aside>
  );
}
