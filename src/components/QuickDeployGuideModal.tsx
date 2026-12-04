import React, { useState, useEffect } from 'react';

interface QuickDeployGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AI_STUDIO_URL = 'https://aistudio.google.com/apps/350baab4-8979-4075-98bb-57bb8dc3a940?showPreview=true&showAssistant=true';
const USER_EMAIL = 'prawes.b@ku.th';
const NAS_UPDATE_COMMAND = 'git pull origin main && sudo docker compose up -d --build';
const POWERSHELL_STEPS = [
  'ssh prawes@10.17.26.254 -p 35',
  'cd /volume1/docker/attendance',
  'git pull origin main',
  'sudo docker compose up -d --build',
];

export const QuickDeployGuideModal: React.FC<QuickDeployGuideModalProps> = ({ isOpen, onClose }) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(prev => (prev === key ? null : prev)), 2000);
    } catch {
      // Clipboard API may be restricted in non-HTTPS contexts
    }
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-950 via-indigo-900 to-slate-900 text-white px-6 py-4 flex items-center justify-between border-b-4 border-amber-500">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/50 flex items-center justify-center text-amber-300">
              <i className="fa-solid fa-terminal text-lg"></i>
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold tracking-tight">
                ลิงก์พัฒนาและขั้นตอนอัปเดตระบบบน NAS
              </h3>
              <p className="text-xs text-blue-200">
                ทางลัดแป้นพิมพ์: <kbd className="px-1.5 py-0.5 bg-white/15 rounded font-mono text-amber-300">Ctrl + Alt + R</kbd>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-blue-200 hover:text-white hover:bg-white/10 w-8 h-8 rounded-lg flex items-center justify-center transition cursor-pointer"
            title="ปิดหน้าต่าง (Esc)"
          >
            <i className="fa-solid fa-xmark text-lg"></i>
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4 text-sm text-slate-700 overflow-y-auto">
          {/* Section 1: Google AI Studio */}
          <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="font-bold text-blue-950 flex items-center gap-2">
                <i className="fa-solid fa-wand-magic-sparkles text-blue-700"></i>
                <span>Google AI Studio</span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(AI_STUDIO_URL, 'url')}
                className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-white border border-blue-200 text-blue-800 hover:bg-blue-100 transition cursor-pointer flex items-center gap-1.5"
              >
                <i className={`fa-solid ${copiedKey === 'url' ? 'fa-check text-emerald-600' : 'fa-copy'}`}></i>
                <span>{copiedKey === 'url' ? 'คัดลอกแล้ว' : 'คัดลอกลิงก์'}</span>
              </button>
            </div>

            <a
              href={AI_STUDIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-white hover:bg-blue-50 border border-blue-200 rounded-lg px-3.5 py-2.5 text-xs sm:text-sm font-mono text-blue-700 hover:text-blue-900 underline break-all transition"
            >
              {AI_STUDIO_URL}
              <i className="fa-solid fa-arrow-up-right-from-square ml-2 text-xs"></i>
            </a>

            <div className="flex items-center justify-between gap-2 bg-white border border-blue-200 rounded-lg px-3.5 py-2">
              <div className="flex items-center gap-2 text-xs sm:text-sm">
                <i className="fa-solid fa-envelope text-blue-700"></i>
                <span className="font-semibold text-slate-600">บัญชีผู้พัฒนา:</span>
                <span className="font-mono font-bold text-slate-900 select-all">{USER_EMAIL}</span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(USER_EMAIL, 'email')}
                className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-blue-50 border border-blue-200 text-blue-800 hover:bg-blue-100 transition cursor-pointer flex items-center gap-1.5 shrink-0"
              >
                <i className={`fa-solid ${copiedKey === 'email' ? 'fa-check text-emerald-600' : 'fa-copy'}`}></i>
                <span>{copiedKey === 'email' ? 'คัดลอกแล้ว' : 'คัดลอกอีเมล'}</span>
              </button>
            </div>
          </div>

          {/* Section 2: Update from GitHub & Rebuild on NAS */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="font-bold text-slate-900 flex items-center gap-2">
              <i className="fa-brands fa-github text-slate-800 text-base"></i>
              <span>อัปเดตจาก GitHub แล้วรันใหม่</span>
            </div>

            <ol className="list-decimal list-inside space-y-1.5 text-sm text-slate-700 pl-1">
              <li>
                <b>Push โค้ดล่าสุดขึ้น GitHub</b> จากหน้า Google AI Studio
              </li>
              <li>
                <b>บน NAS รันคำสั่ง:</b>
              </li>
            </ol>

            <div className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800">
              <div className="flex items-center justify-between px-3.5 py-2 bg-slate-800/80 border-b border-slate-700">
                <span className="text-[11px] font-mono font-semibold text-slate-300 uppercase tracking-wider">
                  Bash
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(NAS_UPDATE_COMMAND, 'cmd')}
                  className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-700 hover:bg-slate-600 text-amber-300 transition cursor-pointer flex items-center gap-1.5"
                >
                  <i className={`fa-solid ${copiedKey === 'cmd' ? 'fa-check text-emerald-400' : 'fa-copy'}`}></i>
                  <span>{copiedKey === 'cmd' ? 'คัดลอกคำสั่งแล้ว' : 'คัดลอกคำสั่ง'}</span>
                </button>
              </div>
              <pre className="p-3.5 text-xs sm:text-sm font-mono text-emerald-300 overflow-x-auto select-all">
                <code>{NAS_UPDATE_COMMAND}</code>
              </pre>
            </div>
          </div>

          {/* Section 3: วิธีอัปเวอร์ชั่นใหม่ (เข้า PowerShell) */}
          <div className="bg-amber-50/60 border border-amber-200 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="font-bold text-amber-950 flex items-center gap-2">
                <i className="fa-solid fa-rotate text-amber-700"></i>
                <span>วิธีอัปเวอร์ชั่นใหม่ (เข้า PowerShell)</span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(POWERSHELL_STEPS.join('\n'), 'ps_all')}
                className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-white border border-amber-300 text-amber-900 hover:bg-amber-100 transition cursor-pointer flex items-center gap-1.5"
              >
                <i className={`fa-solid ${copiedKey === 'ps_all' ? 'fa-check text-emerald-600' : 'fa-copy'}`}></i>
                <span>{copiedKey === 'ps_all' ? 'คัดลอกทั้งหมดแล้ว' : 'คัดลอกทุกขั้นตอน'}</span>
              </button>
            </div>

            <div className="space-y-2">
              {POWERSHELL_STEPS.map((cmd, idx) => (
                <div
                  key={cmd}
                  className="flex items-center justify-between gap-2 bg-slate-900 rounded-lg px-3.5 py-2 border border-slate-800"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-[11px] font-bold text-amber-400 shrink-0">{idx + 1}.</span>
                    <code className="text-xs sm:text-sm font-mono text-emerald-300 truncate select-all">
                      {cmd}
                    </code>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(cmd, `ps_${idx}`)}
                    className="text-xs font-semibold px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 transition cursor-pointer flex items-center gap-1 shrink-0"
                    title={`คัดลอก: ${cmd}`}
                  >
                    <i className={`fa-solid ${copiedKey === `ps_${idx}` ? 'fa-check text-emerald-400' : 'fa-copy'}`}></i>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-3.5 border-t border-slate-200 flex items-center justify-end gap-2">
          <a
            href={AI_STUDIO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-900 hover:bg-blue-950 text-white font-bold px-4 py-2 rounded-xl text-xs sm:text-sm flex items-center gap-2 transition shadow-xs"
          >
            <i className="fa-solid fa-arrow-up-right-from-square text-amber-400"></i>
            <span>เปิด Google AI Studio</span>
          </a>
          <button
            type="button"
            onClick={onClose}
            className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 font-bold px-4 py-2 rounded-xl text-xs sm:text-sm transition cursor-pointer"
          >
            ปิด
          </button>
        </div>
      </div>
    </div>
  );
};
