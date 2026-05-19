import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { cn } from '../lib/utils';
import { DataStatusBanner } from '../components/DataStatusBanner';
import { useAuth } from '../contexts/AuthContext';
import { hasSupabaseConfig } from '../lib/supabaseClient';
import {
  approveHerbSubmission,
  fetchCustomCabinets,
  fetchMySubmissions,
  fetchPendingSubmissions,
  isHerbAdminUser,
  mergeCabinetTitles,
  rejectHerbSubmission,
  submitHerbToCabinet,
  type HerbSubmissionRow,
} from '../data/herbCabinetManage';

const LOCAL_ADMIN_KEY = 'guanyi_herb_local_admin_session';

const HerbCabinetManage: React.FC = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();

  const [cabinetTitles, setCabinetTitles] = useState<string[]>([]);
  const [cabLoadErr, setCabLoadErr] = useState<string | null>(null);
  const [cabUsedLocal, setCabUsedLocal] = useState(false);

  const [cabinetTitle, setCabinetTitle] = useState('');
  const [name, setName] = useState('');
  const [latin, setLatin] = useState('');
  const [effect, setEffect] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [submitMsg, setSubmitMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [pending, setPending] = useState<HerbSubmissionRow[]>([]);
  const [myList, setMyList] = useState<HerbSubmissionRow[]>([]);
  const [reviewErr, setReviewErr] = useState<string | null>(null);
  const [localAdmin, setLocalAdmin] = useState(() => sessionStorage.getItem(LOCAL_ADMIN_KEY) === '1');
  const [pinInput, setPinInput] = useState('');
  const localPin = (import.meta.env.VITE_HERB_LOCAL_ADMIN_PIN as string | undefined)?.trim();

  const envAdmin = useMemo(() => isHerbAdminUser(user), [user]);
  /** 云端：以 env 邮箱识别管理员入口（数据库权限依赖 app_admins）；本地：PIN 解锁后有效 */
  const showAdminPanel = hasSupabaseConfig ? envAdmin : localAdmin;

  const reloadCabinets = useCallback(() => {
    fetchCustomCabinets().then((res) => {
      setCabinetTitles(mergeCabinetTitles(res.rows));
      setCabLoadErr(res.error);
      setCabUsedLocal(res.usedLocal);
    });
  }, []);

  const reloadReview = useCallback(async () => {
    if (!showAdminPanel) {
      setPending([]);
      setReviewErr(null);
      return;
    }
    const { rows, error } = await fetchPendingSubmissions();
    setPending(rows);
    setReviewErr(error);
  }, [showAdminPanel]);

  const reloadMine = useCallback(async () => {
    const id = hasSupabaseConfig ? user?.id : user?.id ?? 'guest';
    if (!id) {
      setMyList([]);
      return;
    }
    const { rows } = await fetchMySubmissions(id);
    setMyList(rows);
  }, [user?.id]);

  useEffect(() => {
    reloadCabinets();
  }, [reloadCabinets]);

  useEffect(() => {
    void reloadReview();
  }, [reloadReview]);

  useEffect(() => {
    void reloadMine();
  }, [reloadMine]);

  const unlockLocalAdmin = () => {
    if (!localPin) return;
    if (pinInput.trim() === localPin) {
      sessionStorage.setItem(LOCAL_ADMIN_KEY, '1');
      setLocalAdmin(true);
      setPinInput('');
      void reloadReview();
    }
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitMsg(null);
    if (hasSupabaseConfig && !user) {
      setSubmitMsg('请先登录后再上传药品。');
      return;
    }
    const uid = hasSupabaseConfig ? user!.id : user?.id ?? 'guest';
    if (!cabinetTitle.trim() || !name.trim()) {
      setSubmitMsg('请选择药柜并填写药品名称。');
      return;
    }
    setSubmitting(true);
    const res = await submitHerbToCabinet({
      cabinetTitle: cabinetTitle,
      name,
      latin,
      effect,
      imageUrl,
      userId: uid,
    });
    setSubmitting(false);
    if (!res.ok) {
      setSubmitMsg(res.error ?? '提交失败');
      return;
    }
    setSubmitMsg('已提交审核，请耐心等待管理员处理。');
    setName('');
    setLatin('');
    setEffect('');
    setImageUrl('');
    void reloadMine();
    if (showAdminPanel) void reloadReview();
  };

  const onApprove = async (row: HerbSubmissionRow) => {
    const r = await approveHerbSubmission(row);
    if (!r.ok) {
      setReviewErr(r.error ?? '通过失败');
      return;
    }
    void reloadReview();
    void reloadMine();
  };

  const onReject = async (row: HerbSubmissionRow) => {
    const note = window.prompt('驳回原因（可选）', '') ?? '';
    const r = await rejectHerbSubmission(row.id, note || undefined);
    if (!r.ok) {
      setReviewErr(r.error ?? '驳回失败');
      return;
    }
    void reloadReview();
  };

  return (
    <main className="pt-24 pb-32 px-6 max-w-screen-md mx-auto min-h-screen space-y-10">
      <button
        type="button"
        onClick={() => navigate('/encyclopedia')}
        className="inline-flex items-center gap-1 text-sm text-primary hover:underline font-serif"
      >
        <Icons.ChevronLeft size={16} />
        返回本草百科
      </button>

      <section className="space-y-2">
        <h2 className="text-3xl font-serif font-bold text-on-surface">管理药柜</h2>
        <p className="text-sm text-outline font-serif leading-relaxed">
          在此向指定药柜提交草本信息；管理员审核通过后将写入本草库并在药柜分类中展示。
        </p>
      </section>

      <DataStatusBanner fetchError={cabLoadErr} usedFallback={cabUsedLocal} />

      {!hasSupabaseConfig && localPin && !localAdmin && (
        <section className="rounded-2xl border border-outline-variant/30 bg-surface-container-low p-5 space-y-3">
          <h3 className="font-bold font-serif text-on-surface">本地演示 · 管理员入口</h3>
          <p className="text-xs text-outline font-serif">未配置 Supabase 时，输入环境变量中的 PIN 可解锁待审列表（仅本机）。</p>
          <div className="flex gap-2">
            <input
              type="password"
              className="flex-1 rounded-xl border border-outline-variant/30 bg-background px-3 py-2 text-sm font-serif"
              placeholder="管理员 PIN"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
            />
            <button
              type="button"
              onClick={unlockLocalAdmin}
              className="rounded-xl bg-primary px-4 py-2 text-sm font-bold text-white"
            >
              解锁
            </button>
          </div>
        </section>
      )}

      {hasSupabaseConfig && user && !envAdmin && (
        <p className="text-xs text-outline font-serif rounded-xl border border-outline-variant/30 bg-surface-container-low px-4 py-3">
          管理员审核需在 Supabase 表 <code className="text-[10px]">app_admins</code> 中加入你的登录邮箱；也可在{' '}
          <code className="text-[10px]">.env</code> 配置 <code className="text-[10px]">VITE_HERB_ADMIN_EMAILS</code>{' '}
          便于界面识别（数据库权限仍以 app_admins 为准）。
        </p>
      )}

      {/* 部分 1：用户上传 */}
      <section className="rounded-3xl border border-outline-variant/20 bg-surface-container-low/80 p-6 space-y-5 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
            <Icons.Upload size={18} />
          </div>
          <div>
            <h3 className="text-lg font-bold font-serif text-on-surface">向药柜提交药品</h3>
            <p className="text-xs text-outline font-serif">选择目标药柜并填写信息，提交后进入待审核队列。</p>
          </div>
        </div>

        {authLoading ? (
          <p className="text-sm text-outline font-serif">正在检查登录状态…</p>
        ) : hasSupabaseConfig && !user ? (
          <div className="rounded-2xl border border-secondary/20 bg-secondary-container/15 p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-serif text-on-surface">上传需先登录账号。</p>
            <button
              type="button"
              onClick={() => navigate('/login?redirect=' + encodeURIComponent('/encyclopedia/manage'))}
              className="rounded-full bg-primary px-5 py-2 text-sm font-bold text-white"
            >
              去登录
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-bold text-on-surface-variant font-serif">目标药柜</label>
              <select
                className="w-full rounded-2xl border-none bg-background py-3 px-4 font-serif text-on-surface focus:ring-2 focus:ring-primary/20"
                value={cabinetTitle}
                onChange={(e) => setCabinetTitle(e.target.value)}
                required
              >
                <option value="">请选择药柜</option>
                {cabinetTitles.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-on-surface-variant font-serif">药品名称</label>
              <input
                className="w-full rounded-2xl border-none bg-background py-3 px-4 font-serif focus:ring-2 focus:ring-primary/20"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="如：麻黄"
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-on-surface-variant font-serif">拉丁名（可选）</label>
              <input
                className="w-full rounded-2xl border-none bg-background py-3 px-4 font-serif focus:ring-2 focus:ring-primary/20"
                value={latin}
                onChange={(e) => setLatin(e.target.value)}
                placeholder="如：Ephedrae Herba"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-on-surface-variant font-serif">功效 / 主治摘要（可选）</label>
              <textarea
                className="min-h-[88px] w-full rounded-2xl border-none bg-background py-3 px-4 font-serif focus:ring-2 focus:ring-primary/20"
                value={effect}
                onChange={(e) => setEffect(e.target.value)}
                placeholder="可填写药典功效或简短主治"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-on-surface-variant font-serif">图片地址（可选）</label>
              <input
                className="w-full rounded-2xl border-none bg-background py-3 px-4 font-serif text-sm focus:ring-2 focus:ring-primary/20"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="Storage 公开 URL 或签名 URL"
              />
            </div>
            {submitMsg && (
              <p className={cn('text-sm font-serif', submitMsg.includes('失败') ? 'text-error' : 'text-primary')}>
                {submitMsg}
              </p>
            )}
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-2xl bg-primary py-3 text-center text-sm font-bold text-white shadow-md disabled:opacity-60"
            >
              {submitting ? '提交中…' : '提交审核'}
            </button>
          </form>
        )}

        {user && myList.length > 0 && (
          <div className="border-t border-outline-variant/20 pt-4 space-y-2">
            <h4 className="text-sm font-bold font-serif text-on-surface">我的提交记录</h4>
            <ul className="space-y-2 text-xs text-outline font-serif">
              {myList.slice(0, 8).map((s) => (
                <li key={s.id} className="flex justify-between gap-2 rounded-lg bg-background/60 px-3 py-2">
                  <span className="truncate">{s.name}</span>
                  <span className="shrink-0 text-primary">{s.status === 'pending' ? '待审' : s.status === 'approved' ? '已通过' : '已驳回'}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* 部分 2：管理员审核 */}
      <section className="rounded-3xl border border-outline-variant/20 bg-surface-container-low/80 p-6 space-y-5 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary/15 text-secondary">
            <Icons.ShieldCheck size={18} />
          </div>
          <div>
            <h3 className="text-lg font-bold font-serif text-on-surface">管理员审核</h3>
            <p className="text-xs text-outline font-serif">通过后将写入 <code className="text-[10px]">herbs</code> 表并出现在对应药柜。</p>
          </div>
        </div>

        {!showAdminPanel ? (
          <p className="text-sm text-outline font-serif">当前账号无管理员权限。</p>
        ) : (
          <>
            {reviewErr && (
              <div className="rounded-xl border border-error/30 bg-error-container/20 px-3 py-2 text-xs text-error font-serif">
                {reviewErr}
              </div>
            )}
            {pending.length === 0 ? (
              <p className="text-sm text-outline font-serif">暂无待审核提交。</p>
            ) : (
              <ul className="space-y-3">
                {pending.map((s) => (
                  <li
                    key={s.id}
                    className="rounded-2xl border border-outline-variant/15 bg-background/70 p-4 space-y-2"
                  >
                    <div className="flex justify-between gap-2">
                      <span className="font-bold font-serif text-on-surface">{s.name}</span>
                      <span className="text-[10px] uppercase tracking-wider text-outline">{s.cabinet_title}</span>
                    </div>
                    {s.latin && <p className="text-xs text-outline font-serif">{s.latin}</p>}
                    {s.effect && <p className="text-xs text-on-surface-variant font-serif line-clamp-3">{s.effect}</p>}
                    <div className="flex gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => void onApprove(s)}
                        className="flex-1 rounded-xl bg-primary py-2 text-xs font-bold text-white"
                      >
                        通过并入库
                      </button>
                      <button
                        type="button"
                        onClick={() => void onReject(s)}
                        className="flex-1 rounded-xl border border-outline-variant py-2 text-xs font-bold text-on-surface"
                      >
                        驳回
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </section>

      <button
        type="button"
        onClick={() => navigate('/encyclopedia/cabinets/new')}
        className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-primary/40 py-4 text-sm font-bold text-primary font-serif hover:bg-primary/5"
      >
        <Icons.PlusCircle size={18} />
        新建药柜
      </button>
    </main>
  );
};

export default HerbCabinetManage;
