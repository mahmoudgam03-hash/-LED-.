import React, { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  DatabaseBackup,
  FileCheck2,
  Film,
  Lock,
  LogOut,
  RefreshCw,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Unlock,
  Upload,
  X,
} from 'lucide-react';
import { DEFAULT_HOMEPAGE_VIDEOS, type HomepageVideosConfig } from '../data/catalog';

interface AdminStatus {
  configured: boolean;
  needsSetup: boolean;
  envManaged: boolean;
}

interface StoredQuote {
  id: string;
  name: string;
  phone: string;
  service: string;
  dimensions: string;
  notes: string;
  status: 'جديد' | 'تمت المعاينة' | 'مكتمل';
  createdAt: string;
}

interface SecurityEvent {
  id: string;
  timestamp: string;
  ip: string;
  method: string;
  path: string;
  eventType: string;
  severity: 'low' | 'medium' | 'high';
  action: 'blocked' | 'logged' | 'allowed';
  details: string;
}

interface BlockedIpRecord {
  ip: string;
  reason: string;
  blockedAt: string;
  expiresAt: string;
}

interface AdminSecurityModalProps {
  open: boolean;
  onClose: () => void;
  videosConfig: HomepageVideosConfig;
  onVideosUpdated: (nextConfig: HomepageVideosConfig) => void;
}

type AdminTab = 'quotes' | 'videos' | 'security' | 'upload' | 'backup';

export const AdminSecurityModal: React.FC<AdminSecurityModalProps> = ({
  open,
  onClose,
  videosConfig,
  onVideosUpdated,
}) => {
  const [status, setStatus] = useState<AdminStatus | null>(null);
  // Session token kept strictly in React memory (never persisted to localStorage/sessionStorage)
  const [token, setToken] = useState<string | null>(null);
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmInput, setConfirmInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('quotes');
  const [quotes, setQuotes] = useState<StoredQuote[]>([]);
  const [events, setEvents] = useState<SecurityEvent[]>([]);
  const [blockedIps, setBlockedIps] = useState<BlockedIpRecord[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  // Upload check state
  const [testFileName, setTestFileName] = useState('design-signage.jpg');
  const [testMimeType, setTestMimeType] = useState('image/jpeg');
  const [testSizeBytes, setTestSizeBytes] = useState('245000');
  const [testHeaderHex, setTestHeaderHex] = useState('FFD8FFE0');
  const [uploadCheckResult, setUploadCheckResult] = useState<{
    allowed: boolean;
    reason: string;
    safeName?: string;
  } | null>(null);

  // Backup restore state
  const [restoreJson, setRestoreJson] = useState('');

  // Homepage videos editor state (owner-replaceable Hero & Manufacturing videos)
  const [heroVideoUrlInput, setHeroVideoUrlInput] = useState(videosConfig.heroVideoUrl);
  const [heroTitleInput, setHeroTitleInput] = useState(videosConfig.heroTitle);
  const [mfgVideoUrlInput, setMfgVideoUrlInput] = useState(videosConfig.manufacturingVideoUrl);
  const [mfgTitleInput, setMfgTitleInput] = useState(videosConfig.manufacturingTitle);
  const [videoSaving, setVideoSaving] = useState(false);
  const [uploadingSlot, setUploadingSlot] = useState<'hero' | 'mfg' | null>(null);

  useEffect(() => {
    setHeroVideoUrlInput(videosConfig.heroVideoUrl);
    setHeroTitleInput(videosConfig.heroTitle);
    setMfgVideoUrlInput(videosConfig.manufacturingVideoUrl);
    setMfgTitleInput(videosConfig.manufacturingTitle);
  }, [videosConfig]);

  const fetchStatus = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/status');
      if (res.ok) {
        const data = (await res.json()) as AdminStatus;
        setStatus(data);
      }
    } catch {
      // Ignore network error during initial status probe
    }
  }, []);

  const fetchOverview = useCallback(
    async (authToken: string) => {
      setLoadingData(true);
      try {
        const res = await fetch('/api/admin/overview', {
          headers: { Authorization: `Bearer ${authToken}` },
        });
        if (res.status === 401) {
          setToken(null);
          setAuthError('انتهت صلاحية الجلسة، يرجى تسجيل الدخول مجدداً.');
          return;
        }
        if (res.ok) {
          const data = (await res.json()) as {
            quotes: StoredQuote[];
            securityEvents: SecurityEvent[];
            blockedIps: BlockedIpRecord[];
            homepageVideos?: HomepageVideosConfig;
          };
          setQuotes(data.quotes);
          setEvents(data.securityEvents);
          setBlockedIps(data.blockedIps);
          if (data.homepageVideos) {
            onVideosUpdated(data.homepageVideos);
          }
        }
      } finally {
        setLoadingData(false);
      }
    },
    [onVideosUpdated]
  );

  useEffect(() => {
    if (!open) {
      return;
    }
    fetchStatus();
    if (token) {
      fetchOverview(token);
    }
  }, [open, token, fetchStatus, fetchOverview]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const handleSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (passwordInput.trim().length < 8) {
      setAuthError('يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.');
      return;
    }
    if (passwordInput !== confirmInput) {
      setAuthError('كلمتا المرور غير متطابقتين.');
      return;
    }
    setAuthLoading(true);
    try {
      const res = await fetch('/api/admin/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput }),
      });
      const data = (await res.json()) as { ok?: boolean; token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error ?? 'تعذر إعداد حساب الإدارة.');
        return;
      }
      setToken(data.token);
      setPasswordInput('');
      setConfirmInput('');
      await fetchStatus();
      await fetchOverview(data.token);
    } catch {
      setAuthError('حدث خطأ في الاتصال بالخادم.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (!passwordInput) {
      setAuthError('يرجى إدخال كلمة مرور الإدارة.');
      return;
    }
    setAuthLoading(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput }),
      });
      const data = (await res.json()) as { ok?: boolean; token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error ?? 'فشل تسجيل الدخول.');
        return;
      }
      setToken(data.token);
      setPasswordInput('');
      await fetchOverview(data.token);
    } catch {
      setAuthError('حدث خطأ في الاتصال بالخادم.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    if (token) {
      await fetch('/api/admin/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => {});
    }
    setToken(null);
    setQuotes([]);
    setEvents([]);
    setBlockedIps([]);
  };

  const handleQuoteStatusChange = async (
    quoteId: string,
    nextStatus: 'جديد' | 'تمت المعاينة' | 'مكتمل'
  ) => {
    if (!token) return;
    const res = await fetch(`/api/admin/quotes/${encodeURIComponent(quoteId)}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      setActionFeedback('تم تحديث حالة الطلب بنجاح.');
      await fetchOverview(token);
    }
  };

  const handleUnblockIp = async (ip: string) => {
    if (!token) return;
    const res = await fetch('/api/admin/unblock', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ ip }),
    });
    if (res.ok) {
      setActionFeedback(`تم فك الحظر عن ${ip}.`);
      await fetchOverview(token);
    }
  };

  const handleValidateUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setUploadCheckResult(null);
    const res = await fetch('/api/admin/validate-upload', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        fileName: testFileName,
        mimeType: testMimeType,
        sizeBytes: Number(testSizeBytes),
        headerHex: testHeaderHex,
      }),
    });
    const data = (await res.json()) as { allowed: boolean; reason: string; safeName?: string };
    setUploadCheckResult(data);
    await fetchOverview(token);
  };

  const handleDownloadBackup = async () => {
    if (!token) return;
    const res = await fetch('/api/admin/backup', {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return;
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `mahmoud-shaban-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setActionFeedback('تم تنزيل النسخة الاحتياطية بنجاح.');
  };

  const handleRestoreBackup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    try {
      const parsed = JSON.parse(restoreJson);
      const res = await fetch('/api/admin/restore', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(parsed),
      });
      const data = (await res.json()) as { ok?: boolean; restoredQuotes?: number; error?: string };
      if (!res.ok) {
        setActionFeedback(data.error ?? 'تعذرت استعادة النسخة الاحتياطية.');
        return;
      }
      setActionFeedback(`تمت استعادة ${data.restoredQuotes ?? 0} طلب بنجاح.`);
      setRestoreJson('');
      await fetchOverview(token);
    } catch {
      setActionFeedback('صيغة JSON غير صحيحة.');
    }
  };

  const handleVideoFileUpload = async (slot: 'hero' | 'mfg', file: File | undefined) => {
    if (!token || !file) return;
    setUploadingSlot(slot);
    setActionFeedback(null);
    try {
      const buffer = await file.arrayBuffer();
      const res = await fetch('/api/admin/videos/upload', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': file.type || 'video/mp4',
          'x-file-name': encodeURIComponent(file.name),
        },
        body: buffer,
      });
      const data = (await res.json()) as { ok?: boolean; videoUrl?: string; error?: string };
      if (!res.ok || !data.videoUrl) {
        setActionFeedback(data.error ?? 'تعذر رفع ملف الفيديو.');
        return;
      }
      if (slot === 'hero') {
        setHeroVideoUrlInput(data.videoUrl);
      } else {
        setMfgVideoUrlInput(data.videoUrl);
      }
      setActionFeedback(
        `تم رفع الفيديو بأمان (${data.videoUrl}). اضغط "حفظ وتطبيق الفيديوهات" لتفعيله في الرئيسية.`
      );
    } catch {
      setActionFeedback('تعذر رفع ملف الفيديو عبر الشبكة.');
    } finally {
      setUploadingSlot(null);
    }
  };

  const handleSaveVideos = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setVideoSaving(true);
    setActionFeedback(null);
    try {
      const res = await fetch('/api/admin/videos', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          heroVideoUrl: heroVideoUrlInput,
          heroTitle: heroTitleInput,
          manufacturingVideoUrl: mfgVideoUrlInput,
          manufacturingTitle: mfgTitleInput,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        videos?: HomepageVideosConfig;
        error?: string;
      };
      if (!res.ok || !data.videos) {
        setActionFeedback(data.error ?? 'تعذر حفظ إعدادات الفيديوهات.');
        return;
      }
      onVideosUpdated(data.videos);
      setActionFeedback('تم تحديث الفيديوهات الرئيسية في الصفحة الرئيسية بنجاح.');
    } catch {
      setActionFeedback('تعذر الاتصال بالخادم لحفظ الفيديوهات.');
    } finally {
      setVideoSaving(false);
    }
  };

  const handleResetVideos = async () => {
    if (!token) return;
    setVideoSaving(true);
    try {
      const res = await fetch('/api/admin/videos', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ reset: true }),
      });
      const data = (await res.json()) as { ok?: boolean; videos?: HomepageVideosConfig };
      if (res.ok && data.videos) {
        onVideosUpdated(data.videos);
        setActionFeedback('تمت استعادة الفيديوهات الافتراضية بنجاح.');
      } else {
        onVideosUpdated(DEFAULT_HOMEPAGE_VIDEOS);
      }
    } finally {
      setVideoSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="لوحة إدارة الطلبات والأمان"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-zinc-950 border border-amber-500/40 rounded-2xl shadow-2xl p-6 sm:p-8"
      >
        <div className="flex items-center justify-between gap-4 pb-5 border-b border-zinc-800 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white">إدارة الطلبات ومراقبة الأمان</h2>
              <p className="text-xs text-gray-400">
                وصول محمي للطلبات المسجلة وسجل الحماية والنسخ الاحتياطي
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {token && (
              <button
                type="button"
                onClick={handleLogout}
                className="px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-red-300 border border-red-500/30 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>خروج</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق لوحة الإدارة"
              className="w-10 h-10 rounded-xl bg-zinc-900 hover:bg-amber-500 text-amber-400 hover:text-black flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {!token ? (
          <div className="max-w-md mx-auto py-4">
            {status?.needsSetup ? (
              <form onSubmit={handleSetup} className="space-y-4">
                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200 leading-relaxed">
                  <strong>إعداد المسؤول لأول مرة:</strong> أنشئ كلمة مرور قوية لحماية طلبات العملاء وسجل الأمان. يُنصح أيضاً بضبط متغير <span dir="ltr">ADMIN_PASSCODE</span> في إعدادات المشروع قبل النشر العام.
                </div>

                {authError && (
                  <div role="alert" className="p-3 rounded-xl bg-red-950/70 border border-red-500/50 text-red-200 text-xs font-bold">
                    {authError}
                  </div>
                )}

                <div>
                  <label htmlFor="admin-setup-pass" className="block text-sm font-bold text-gray-200 mb-1.5">
                    كلمة المرور الجديدة (8 أحرف فأكثر)
                  </label>
                  <input
                    id="admin-setup-pass"
                    type="password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label htmlFor="admin-setup-confirm" className="block text-sm font-bold text-gray-200 mb-1.5">
                    تأكيد كلمة المرور
                  </label>
                  <input
                    id="admin-setup-confirm"
                    type="password"
                    value={confirmInput}
                    onChange={(e) => setConfirmInput(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full py-3 bg-gradient-to-r from-amber-600 to-yellow-500 text-black font-black rounded-xl hover:brightness-110 transition cursor-pointer"
                >
                  {authLoading ? 'جاري التفعيل...' : 'حفظ كلمة المرور والدخول'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="flex items-center gap-2 text-amber-400 text-sm font-bold mb-2">
                  <Lock className="w-4 h-4" />
                  <span>تسجيل دخول المسؤول</span>
                </div>

                {authError && (
                  <div role="alert" className="p-3 rounded-xl bg-red-950/70 border border-red-500/50 text-red-200 text-xs font-bold">
                    {authError}
                  </div>
                )}

                <div>
                  <label htmlFor="admin-login-pass" className="block text-sm font-bold text-gray-200 mb-1.5">
                    كلمة مرور الإدارة
                  </label>
                  <input
                    id="admin-login-pass"
                    type="password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="أدخل كلمة المرور"
                    className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full py-3 bg-gradient-to-r from-amber-600 to-yellow-500 text-black font-black rounded-xl hover:brightness-110 transition cursor-pointer"
                >
                  {authLoading ? 'جاري التحقق...' : 'دخول آمن'}
                </button>
              </form>
            )}
          </div>
        ) : (
          <div>
            {actionFeedback && (
              <div role="status" className="mb-4 p-3 rounded-xl bg-emerald-950/70 border border-emerald-500/50 text-emerald-200 text-xs font-bold flex items-center justify-between">
                <span>{actionFeedback}</span>
                <button type="button" onClick={() => setActionFeedback(null)} className="text-emerald-300 underline cursor-pointer">
                  إخفاء
                </button>
              </div>
            )}

            {/* Admin Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div role="tablist" aria-label="أقسام الإدارة" className="flex flex-wrap gap-2">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'quotes'}
                  onClick={() => setActiveTab('quotes')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition ${
                    activeTab === 'quotes'
                      ? 'bg-amber-500 text-black'
                      : 'bg-zinc-900 text-gray-300 border border-zinc-800'
                  }`}
                >
                  طلبات المعاينة ({quotes.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'videos'}
                  onClick={() => setActiveTab('videos')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition flex items-center gap-1.5 ${
                    activeTab === 'videos'
                      ? 'bg-amber-500 text-black'
                      : 'bg-zinc-900 text-gray-300 border border-zinc-800'
                  }`}
                >
                  <Film className="w-3.5 h-3.5" />
                  <span>فيديوهات الرئيسية</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'security'}
                  onClick={() => setActiveTab('security')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition ${
                    activeTab === 'security'
                      ? 'bg-amber-500 text-black'
                      : 'bg-zinc-900 text-gray-300 border border-zinc-800'
                  }`}
                >
                  سجل الأمان والحظر ({events.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'upload'}
                  onClick={() => setActiveTab('upload')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition ${
                    activeTab === 'upload'
                      ? 'bg-amber-500 text-black'
                      : 'bg-zinc-900 text-gray-300 border border-zinc-800'
                  }`}
                >
                  فحص أمان الملفات
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'backup'}
                  onClick={() => setActiveTab('backup')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition ${
                    activeTab === 'backup'
                      ? 'bg-amber-500 text-black'
                      : 'bg-zinc-900 text-gray-300 border border-zinc-800'
                  }`}
                >
                  النسخ الاحتياطي
                </button>
              </div>

              <button
                type="button"
                onClick={() => fetchOverview(token)}
                disabled={loadingData}
                className="px-3 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-amber-400 border border-zinc-800 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
                <span>تحديث</span>
              </button>
            </div>

            {activeTab === 'quotes' && (
              <div className="space-y-3">
                {quotes.length === 0 ? (
                  <div className="p-8 rounded-2xl bg-zinc-900/60 border border-zinc-800 text-center text-sm text-gray-400">
                    لا توجد طلبات مسجلة حتى الآن. عند إرسال أي طلب من نموذج التواصل سيظهر هنا تلقائياً.
                  </div>
                ) : (
                  quotes.map((q) => (
                    <div
                      key={q.id}
                      className="p-4 rounded-xl bg-zinc-900/75 border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white text-sm">{q.name}</span>
                          <span className="text-xs text-amber-400 tabular-nums" dir="ltr">
                            {q.phone}
                          </span>
                        </div>
                        <p className="text-xs text-gray-300">المنتج / الخدمة: {q.service}</p>
                        {q.dimensions && (
                          <p className="text-xs text-gray-400">المقاسات: {q.dimensions}</p>
                        )}
                        {q.notes && <p className="text-xs text-gray-400">ملاحظات: {q.notes}</p>}
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <select
                          aria-label={`تحديث حالة طلب ${q.name}`}
                          value={q.status}
                          onChange={(e) =>
                            handleQuoteStatusChange(
                              q.id,
                              e.target.value as 'جديد' | 'تمت المعاينة' | 'مكتمل'
                            )
                          }
                          className="px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-700 text-xs text-amber-300 font-bold"
                        >
                          <option value="جديد">جديد</option>
                          <option value="تمت المعاينة">تمت المعاينة</option>
                          <option value="مكتمل">مكتمل</option>
                        </select>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'videos' && (
              <form onSubmit={handleSaveVideos} className="space-y-6">
                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200 leading-relaxed">
                  يمكنك استبدال الفيديوهين الرئيسيين في الصفحة الرئيسية في أي وقت عبر إدخال رابط فيديو مباشر بصيغة HTTPS أو رفع ملف MP4 / WebM من جهازك (بحد أقصى 25 ميجابايت).
                </div>

                {/* Video 1 Config */}
                <div className="p-4 rounded-2xl bg-zinc-900/70 border border-zinc-800 space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-sm font-extrabold text-amber-400">
                      الفيديو الرئيسي الأول (مقدمة الصفحة Hero)
                    </h3>
                    <label className="px-3 py-1.5 rounded-lg bg-zinc-950 hover:bg-amber-500 text-amber-300 hover:text-black border border-amber-500/35 text-xs font-bold cursor-pointer transition inline-flex items-center gap-1.5">
                      <Upload className="w-3.5 h-3.5" />
                      <span>{uploadingSlot === 'hero' ? 'جاري الرفع...' : 'رفع فيديو MP4/WebM'}</span>
                      <input
                        type="file"
                        accept="video/mp4,video/webm"
                        disabled={uploadingSlot !== null}
                        onChange={(e) => handleVideoFileUpload('hero', e.target.files?.[0])}
                        className="sr-only"
                      />
                    </label>
                  </div>

                  <div>
                    <label htmlFor="admin-hero-title" className="block text-xs font-bold text-gray-300 mb-1">
                      عنوان الفيديو الأول
                    </label>
                    <input
                      id="admin-hero-title"
                      type="text"
                      value={heroTitleInput}
                      onChange={(e) => setHeroTitleInput(e.target.value)}
                      className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="admin-hero-url" className="block text-xs font-bold text-gray-300 mb-1">
                      رابط الفيديو الأول (MP4 أو WebM)
                    </label>
                    <input
                      id="admin-hero-url"
                      type="text"
                      value={heroVideoUrlInput}
                      onChange={(e) => setHeroVideoUrlInput(e.target.value)}
                      dir="ltr"
                      className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white"
                    />
                  </div>
                </div>

                {/* Video 2 Config */}
                <div className="p-4 rounded-2xl bg-zinc-900/70 border border-zinc-800 space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-sm font-extrabold text-amber-400">
                      الفيديو الثاني (قسم التصنيع والتركيب المميز)
                    </h3>
                    <label className="px-3 py-1.5 rounded-lg bg-zinc-950 hover:bg-amber-500 text-amber-300 hover:text-black border border-amber-500/35 text-xs font-bold cursor-pointer transition inline-flex items-center gap-1.5">
                      <Upload className="w-3.5 h-3.5" />
                      <span>{uploadingSlot === 'mfg' ? 'جاري الرفع...' : 'رفع فيديو MP4/WebM'}</span>
                      <input
                        type="file"
                        accept="video/mp4,video/webm"
                        disabled={uploadingSlot !== null}
                        onChange={(e) => handleVideoFileUpload('mfg', e.target.files?.[0])}
                        className="sr-only"
                      />
                    </label>
                  </div>

                  <div>
                    <label htmlFor="admin-mfg-title" className="block text-xs font-bold text-gray-300 mb-1">
                      عنوان الفيديو الثاني
                    </label>
                    <input
                      id="admin-mfg-title"
                      type="text"
                      value={mfgTitleInput}
                      onChange={(e) => setMfgTitleInput(e.target.value)}
                      className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="admin-mfg-url" className="block text-xs font-bold text-gray-300 mb-1">
                      رابط الفيديو الثاني (MP4 أو WebM)
                    </label>
                    <input
                      id="admin-mfg-url"
                      type="text"
                      value={mfgVideoUrlInput}
                      onChange={(e) => setMfgVideoUrlInput(e.target.value)}
                      dir="ltr"
                      className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    disabled={videoSaving || uploadingSlot !== null}
                    className="px-5 py-2.5 bg-gradient-to-r from-amber-600 to-yellow-500 text-black font-black text-xs rounded-xl hover:brightness-110 transition cursor-pointer"
                  >
                    {videoSaving ? 'جاري الحفظ...' : 'حفظ وتطبيق الفيديوهات'}
                  </button>
                  <button
                    type="button"
                    onClick={handleResetVideos}
                    disabled={videoSaving}
                    className="px-4 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-gray-300 border border-zinc-700 text-xs font-bold rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>استعادة الافتراضي</span>
                  </button>
                </div>
              </form>
            )}

            {activeTab === 'security' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-extrabold text-white mb-3 flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-red-400" />
                    <span>العناوين المحظورة مؤقتاً ({blockedIps.length})</span>
                  </h3>
                  {blockedIps.length === 0 ? (
                    <p className="text-xs text-gray-400 bg-zinc-900/60 p-4 rounded-xl border border-zinc-800">
                      لا توجد عناوين IP محظورة حالياً.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {blockedIps.map((b) => (
                        <div
                          key={b.ip}
                          className="p-3 rounded-xl bg-red-950/30 border border-red-500/30 flex items-center justify-between gap-3 text-xs"
                        >
                          <div>
                            <span className="font-bold text-white" dir="ltr">
                              {b.ip}
                            </span>
                            <span className="text-red-300 mr-2">· {b.reason}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleUnblockIp(b.ip)}
                            className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-amber-300 border border-amber-500/30 font-bold flex items-center gap-1 cursor-pointer"
                          >
                            <Unlock className="w-3.5 h-3.5" />
                            <span>فك الحظر</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="text-sm font-extrabold text-white mb-3">أحدث أحداث الحماية</h3>
                  <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                    {events.map((ev) => (
                      <div
                        key={ev.id}
                        className="p-3 rounded-xl bg-zinc-900/70 border border-zinc-800 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                      >
                        <div>
                          <span
                            className={`inline-block px-2 py-0.5 rounded font-bold ml-2 ${
                              ev.action === 'blocked'
                                ? 'bg-red-500/20 text-red-300'
                                : 'bg-emerald-500/20 text-emerald-300'
                            }`}
                          >
                            {ev.eventType}
                          </span>
                          <span className="text-gray-300">{ev.details}</span>
                        </div>
                        <span className="text-gray-500 tabular-nums shrink-0" dir="ltr">
                          {ev.ip} · {ev.timestamp.slice(11, 19)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'upload' && (
              <form onSubmit={handleValidateUpload} className="space-y-4 max-w-xl">
                <div className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800 text-xs text-gray-300 leading-relaxed flex items-start gap-2.5">
                  <FileCheck2 className="w-5 h-5 text-amber-400 shrink-0" />
                  <span>
                    أداة التحقق من أمان المرفقات: تفحص أسماء الملفات لمنع اختراق المسارات، وتتحقق من الامتدادات والأنواع المعتمدة (JPG, PNG, WEBP, PDF) وتوقيع الملف الداخلي (Magic Bytes).
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="upload-name" className="block text-xs font-bold text-gray-300 mb-1">
                      اسم الملف
                    </label>
                    <input
                      id="upload-name"
                      type="text"
                      value={testFileName}
                      onChange={(e) => setTestFileName(e.target.value)}
                      className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white"
                      dir="ltr"
                    />
                  </div>
                  <div>
                    <label htmlFor="upload-mime" className="block text-xs font-bold text-gray-300 mb-1">
                      نوع MIME
                    </label>
                    <input
                      id="upload-mime"
                      type="text"
                      value={testMimeType}
                      onChange={(e) => setTestMimeType(e.target.value)}
                      className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white"
                      dir="ltr"
                    />
                  </div>
                  <div>
                    <label htmlFor="upload-size" className="block text-xs font-bold text-gray-300 mb-1">
                      الحجم (بالبايت)
                    </label>
                    <input
                      id="upload-size"
                      type="number"
                      value={testSizeBytes}
                      onChange={(e) => setTestSizeBytes(e.target.value)}
                      className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white"
                      dir="ltr"
                    />
                  </div>
                  <div>
                    <label htmlFor="upload-magic" className="block text-xs font-bold text-gray-300 mb-1">
                      التوقيع السداسي عشر (Hex)
                    </label>
                    <input
                      id="upload-magic"
                      type="text"
                      value={testHeaderHex}
                      onChange={(e) => setTestHeaderHex(e.target.value)}
                      className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white"
                      dir="ltr"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs rounded-xl flex items-center gap-2 cursor-pointer"
                >
                  <Upload className="w-4 h-4" />
                  <span>فحص أمان الملف</span>
                </button>

                {uploadCheckResult && (
                  <div
                    role="status"
                    className={`p-3.5 rounded-xl border text-xs font-bold flex items-center gap-2 ${
                      uploadCheckResult.allowed
                        ? 'bg-emerald-950/70 border-emerald-500/50 text-emerald-200'
                        : 'bg-red-950/70 border-red-500/50 text-red-200'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>
                      {uploadCheckResult.reason}
                      {uploadCheckResult.safeName ? ` (الاسم الآمن: ${uploadCheckResult.safeName})` : ''}
                    </span>
                  </div>
                )}
              </form>
            )}

            {activeTab === 'backup' && (
              <div className="space-y-5 max-w-xl">
                <div className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800 flex items-center justify-between gap-4">
                  <div>
                    <h4 className="text-sm font-bold text-white">تصدير نسخة احتياطية مشفرة البنية</h4>
                    <p className="text-xs text-gray-400">تنزيل كافة طلبات المعاينة وسجل الأمان بصيغة JSON</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleDownloadBackup}
                    className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs rounded-xl flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    <DatabaseBackup className="w-4 h-4" />
                    <span>تنزيل النسخة</span>
                  </button>
                </div>

                <form onSubmit={handleRestoreBackup} className="space-y-3">
                  <label htmlFor="restore-json" className="block text-xs font-bold text-gray-300">
                    استعادة الطلبات من ملف JSON احتياطي
                  </label>
                  <textarea
                    id="restore-json"
                    rows={4}
                    value={restoreJson}
                    onChange={(e) => setRestoreJson(e.target.value)}
                    placeholder='{"quotes": [...]}'
                    dir="ltr"
                    className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white font-mono"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-amber-300 border border-amber-500/35 font-bold text-xs rounded-xl cursor-pointer"
                  >
                    استعادة النسخة الاحتياطية
                  </button>
                </form>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
