import React, { useCallback, useEffect, useState } from 'react';
import {
  Activity,
  Cpu,
  Database,
  HardDrive,
  KeyRound,
  LogOut,
  Megaphone,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  Users,
} from 'lucide-react';

interface OverviewResponse {
  organization: string;
  metrics: {
    total_users: number;
    verified_users: number;
    active_sessions: number;
    total_exports: number;
    total_ad_rewards: number;
    total_credits_balance: number;
  };
  infrastructure: {
    disk_total_gb: number;
    disk_free_gb: number;
    db_size_kb: number;
  };
  gemini_pool: {
    load_balancer: string;
    total_keys: number;
    healthy_keys: number;
    cooldown_keys: number;
    daily_request_capacity: number;
    minute_request_capacity: number;
    keys: Array<{
      key_masked: string;
      status: string;
      total_requests: number;
      total_errors: number;
      cooldown_remaining_seconds: number;
    }>;
  };
}

interface AdminUser {
  user_id: string;
  email: string;
  full_name: string | null;
  is_verified: number;
  balance: number;
  created_at: string | null;
}

interface ActivityEvent {
  id: string;
  email: string;
  amount: number;
  reason: string;
  created_at: string | null;
}

interface AppUpdateItem {
  id: string;
  title: string;
  message: string;
  version_tag: string | null;
  update_url: string | null;
  is_active: boolean;
  created_at: string | null;
}

type TabKey = 'overview' | 'users' | 'activity' | 'updates';

const TOKEN_KEY = 'vk_admin_token';
const EMAIL_KEY = 'vk_admin_email';

export function AdminPage() {
  const [token, setToken] = useState<string>(() => localStorage.getItem(TOKEN_KEY) || '');
  const [adminEmail, setAdminEmail] = useState<string>(() => localStorage.getItem(EMAIL_KEY) || '');

  // Login form
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  // Dashboard state
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [overview, setOverview] = useState<OverviewResponse | null>(null);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [userSearch, setUserSearch] = useState('');
  const [events, setEvents] = useState<ActivityEvent[]>([]);
  const [updates, setUpdates] = useState<AppUpdateItem[]>([]);
  const [updTitle, setUpdTitle] = useState('');
  const [updMessage, setUpdMessage] = useState('');
  const [updVersion, setUpdVersion] = useState('');
  const [updUrl, setUpdUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [bannerError, setBannerError] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [busyUserId, setBusyUserId] = useState<string | null>(null);

  const handleLogout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(EMAIL_KEY);
    setToken('');
    setAdminEmail('');
    setOverview(null);
    setUsers([]);
    setEvents([]);
    setBannerError('');
  }, []);

  const authFetch = useCallback(
    async (url: string, options: RequestInit = {}) => {
      const res = await fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
          ...(options.headers || {}),
        },
      });
      if (res.status === 401 || res.status === 403) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.detail || 'Unauthorized. Founder admin access required.');
      }
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.detail || `Request failed (${res.status})`);
      }
      return res.json();
    },
    [token],
  );

  const loadOverview = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setBannerError('');
    try {
      const data = await authFetch('/api/v1/admin/overview');
      setOverview(data);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to load overview';
      setBannerError(msg);
      if (msg.toLowerCase().includes('unauthorized') || msg.toLowerCase().includes('admin access')) {
        handleLogout();
        setLoginError(msg);
      }
    } finally {
      setLoading(false);
    }
  }, [token, authFetch, handleLogout]);

  const loadUsers = useCallback(
    async (query: string) => {
      if (!token) return;
      setLoading(true);
      setBannerError('');
      try {
        const qs = query.trim() ? `?q=${encodeURIComponent(query.trim())}` : '';
        const data = await authFetch(`/api/v1/admin/users${qs}`);
        setUsers(data.users || []);
      } catch (err) {
        setBannerError(err instanceof Error ? err.message : 'Failed to load users');
      } finally {
        setLoading(false);
      }
    },
    [token, authFetch],
  );

  const loadActivity = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setBannerError('');
    try {
      const data = await authFetch('/api/v1/admin/activity');
      setEvents(data.events || []);
    } catch (err) {
      setBannerError(err instanceof Error ? err.message : 'Failed to load activity');
    } finally {
      setLoading(false);
    }
  }, [token, authFetch]);

  const loadUpdates = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setBannerError('');
    try {
      const data = await authFetch('/api/v1/admin/updates');
      setUpdates(data.updates || []);
    } catch (err) {
      setBannerError(err instanceof Error ? err.message : 'Failed to load app updates');
    } finally {
      setLoading(false);
    }
  }, [token, authFetch]);

  useEffect(() => {
    if (!token) return;
    if (activeTab === 'overview') loadOverview();
    if (activeTab === 'users') loadUsers(userSearch);
    if (activeTab === 'activity') loadActivity();
    if (activeTab === 'updates') loadUpdates();
  }, [token, activeTab, loadOverview, loadUsers, loadActivity, loadUpdates, userSearch]);

  const handlePublishUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setBannerError('');
    try {
      await authFetch('/api/v1/admin/updates', {
        method: 'POST',
        body: JSON.stringify({
          title: updTitle,
          message: updMessage,
          version_tag: updVersion || null,
          update_url: updUrl || null,
        }),
      });
      setUpdTitle('');
      setUpdMessage('');
      setUpdVersion('');
      setUpdUrl('');
      loadUpdates();
    } catch (err) {
      setBannerError(err instanceof Error ? err.message : 'Failed to publish update');
    }
  };

  const handleDeleteUpdate = async (id: string) => {
    setBannerError('');
    try {
      await authFetch(`/api/v1/admin/updates/${id}`, { method: 'DELETE' });
      setUpdates((prev) => prev.filter((u) => u.id !== id));
    } catch (err) {
      setBannerError(err instanceof Error ? err.message : 'Failed to delete update');
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);
    try {
      const res = await fetch('/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail.trim(), password: loginPassword }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.detail || `Login failed (${res.status})`);
      }
      const nextToken: string = data.token;
      const nextEmail: string = data.user?.email || loginEmail.trim();

      // Verify admin authorization immediately
      const checkRes = await fetch('/api/v1/admin/overview', {
        headers: { Authorization: `Bearer ${nextToken}` },
      });
      if (!checkRes.ok) {
        const checkBody = await checkRes.json().catch(() => ({}));
        throw new Error(checkBody.detail || 'This account does not have founder admin access.');
      }
      const overviewData: OverviewResponse = await checkRes.json();

      localStorage.setItem(TOKEN_KEY, nextToken);
      localStorage.setItem(EMAIL_KEY, nextEmail);
      setToken(nextToken);
      setAdminEmail(nextEmail);
      setOverview(overviewData);
      setLoginPassword('');
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleAdjustCredits = async (userId: string, delta: number) => {
    setBusyUserId(userId);
    setBannerError('');
    try {
      const res = await authFetch(`/api/v1/admin/users/${userId}/credits`, {
        method: 'POST',
        body: JSON.stringify({ delta, reason: 'ADMIN_ADJUST' }),
      });
      setUsers((prev) =>
        prev.map((u) => (u.user_id === userId ? { ...u, balance: res.balance } : u)),
      );
    } catch (err) {
      setBannerError(err instanceof Error ? err.message : 'Failed to update credits');
    } finally {
      setBusyUserId(null);
    }
  };

  const handleDeleteUser = async (userId: string) => {
    setBusyUserId(userId);
    setBannerError('');
    try {
      await authFetch(`/api/v1/admin/users/${userId}`, { method: 'DELETE' });
      setUsers((prev) => prev.filter((u) => u.user_id !== userId));
      setConfirmDeleteId(null);
    } catch (err) {
      setBannerError(err instanceof Error ? err.message : 'Failed to delete user');
    } finally {
      setBusyUserId(null);
    }
  };

  if (!token) {
    return (
      <div className="min-h-[75vh] bg-[#F5F6FA] flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md bg-white rounded-3xl border border-[#E5E7EB] shadow-sm p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-2xl bg-[#FFE500] flex items-center justify-center text-[#171923]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#171923]">VK Organization Admin</h1>
              <p className="text-xs text-[#6B7280]">Founder Control Center &bull; AVer Backend</p>
            </div>
          </div>

          {loginError && (
            <div className="mb-4 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#171923] mb-1.5">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="vk9199kadam@gmail.com"
                className="w-full rounded-xl border border-[#E5E7EB] px-4 py-2.5 text-sm text-[#171923] focus:outline-none focus:ring-2 focus:ring-[#FFE500]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#171923] mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-[#E5E7EB] px-4 py-2.5 text-sm text-[#171923] focus:outline-none focus:ring-2 focus:ring-[#FFE500]"
              />
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full rounded-full bg-[#FFE500] hover:bg-[#f2da00] text-[#171923] font-semibold py-2.5 text-sm transition disabled:opacity-60"
            >
              {loginLoading ? 'Verifying Admin...' : 'Sign In to Admin'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] bg-[#F5F6FA] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white rounded-3xl border border-[#E5E7EB] p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#FFE500] flex items-center justify-center text-[#171923]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#171923]">VK Organization Control Center</h1>
              <p className="text-xs text-[#6B7280]">
                Signed in as <span className="font-medium text-[#171923]">{adminEmail}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                if (activeTab === 'overview') loadOverview();
                if (activeTab === 'users') loadUsers(userSearch);
                if (activeTab === 'activity') loadActivity();
              }}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-4 py-2 text-sm font-medium text-[#171923] hover:bg-[#F5F6FA] transition"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-full bg-[#171923] text-white px-4 py-2 text-sm font-medium hover:bg-black transition"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'overview', label: 'Overview & Infra', icon: Cpu },
              { id: 'users', label: 'Users & Credits', icon: Users },
              { id: 'activity', label: 'Activity Feed', icon: Activity },
              { id: 'updates', label: 'App Updates & News', icon: Megaphone },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  active
                    ? 'bg-[#FFE500] text-[#171923] shadow-sm'
                    : 'bg-white text-[#4B5563] border border-[#E5E7EB] hover:bg-[#FFF9D6]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {bannerError && (
          <div className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
            {bannerError}
          </div>
        )}

        {/* TAB 1: OVERVIEW & INFRA */}
        {activeTab === 'overview' && overview && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { label: 'Total Users', value: overview.metrics.total_users },
                { label: 'Verified Users', value: overview.metrics.verified_users },
                { label: 'Active Sessions', value: overview.metrics.active_sessions },
                { label: 'Total Clip Exports', value: overview.metrics.total_exports },
                { label: 'Ad Rewards Earned', value: overview.metrics.total_ad_rewards },
                { label: 'Total Credits Balance', value: overview.metrics.total_credits_balance },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-white rounded-3xl border border-[#E5E7EB] p-6 flex flex-col justify-between"
                >
                  <span className="text-sm font-medium text-[#6B7280]">{item.label}</span>
                  <span className="mt-2 text-3xl font-bold text-[#171923]">{item.value}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Oracle Infrastructure */}
              <div className="bg-white rounded-3xl border border-[#E5E7EB] p-6 space-y-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#FFF9D6] flex items-center justify-center text-[#171923]">
                    <HardDrive className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-[#171923]">Oracle Server Health</h2>
                    <p className="text-xs text-[#6B7280]">130.210.123.13 &bull; FastAPI + SQLite</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 pt-2">
                  <div className="rounded-2xl bg-[#F5F6FA] p-4">
                    <div className="text-xs text-[#6B7280]">Disk Free</div>
                    <div className="mt-1 text-lg font-bold text-[#171923]">
                      {overview.infrastructure.disk_free_gb} GB
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#F5F6FA] p-4">
                    <div className="text-xs text-[#6B7280]">Disk Total</div>
                    <div className="mt-1 text-lg font-bold text-[#171923]">
                      {overview.infrastructure.disk_total_gb} GB
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#F5F6FA] p-4">
                    <div className="text-xs text-[#6B7280] flex items-center gap-1">
                      <Database className="w-3.5 h-3.5" /> DB Size
                    </div>
                    <div className="mt-1 text-lg font-bold text-[#171923]">
                      {overview.infrastructure.db_size_kb} KB
                    </div>
                  </div>
                </div>
              </div>

              {/* Gemini Key Pool */}
              <div className="bg-white rounded-3xl border border-[#E5E7EB] p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#FFF9D6] flex items-center justify-center text-[#171923]">
                      <KeyRound className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-[#171923]">Gemini Key Pool</h2>
                      <p className="text-xs text-[#6B7280]">
                        {overview.gemini_pool.healthy_keys} / {overview.gemini_pool.total_keys} healthy
                        &bull; {overview.gemini_pool.daily_request_capacity} req/day capacity
                      </p>
                    </div>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#E5E7EB] text-xs text-[#6B7280]">
                        <th className="py-2 pr-3">Key</th>
                        <th className="py-2 pr-3">Status</th>
                        <th className="py-2 pr-3">Requests</th>
                        <th className="py-2">Errors</th>
                      </tr>
                    </thead>
                    <tbody>
                      {overview.gemini_pool.keys.map((k) => (
                        <tr key={k.key_masked} className="border-b border-[#F3F4F6] last:border-0">
                          <td className="py-2.5 pr-3 font-mono text-xs text-[#171923]">
                            {k.key_masked}
                          </td>
                          <td className="py-2.5 pr-3">
                            <span
                              className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                k.status === 'HEALTHY'
                                  ? 'bg-emerald-50 text-emerald-700'
                                  : 'bg-amber-50 text-amber-700'
                              }`}
                            >
                              {k.status}
                            </span>
                          </td>
                          <td className="py-2.5 pr-3 text-[#171923]">{k.total_requests}</td>
                          <td className="py-2.5 text-[#171923]">{k.total_errors}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: USERS & CREDITS */}
        {activeTab === 'users' && (
          <div className="bg-white rounded-3xl border border-[#E5E7EB] p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <h2 className="text-lg font-bold text-[#171923]">Registered Users ({users.length})</h2>
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-[#9CA3AF] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  placeholder="Search by email or name..."
                  className="w-full rounded-full border border-[#E5E7EB] pl-10 pr-4 py-2 text-sm text-[#171923] focus:outline-none focus:ring-2 focus:ring-[#FFE500]"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E5E7EB] text-xs text-[#6B7280]">
                    <th className="py-3 pr-4">User</th>
                    <th className="py-3 pr-4">Status</th>
                    <th className="py-3 pr-4">Credits</th>
                    <th className="py-3 pr-4">Joined</th>
                    <th className="py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => {
                    const isBusy = busyUserId === u.user_id;
                    return (
                      <tr key={u.user_id} className="border-b border-[#F3F4F6] last:border-0">
                        <td className="py-3.5 pr-4">
                          <div className="font-medium text-[#171923]">{u.email}</div>
                          {u.full_name && <div className="text-xs text-[#6B7280]">{u.full_name}</div>}
                        </td>
                        <td className="py-3.5 pr-4">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                              u.is_verified
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {u.is_verified ? 'Verified' : 'Unverified'}
                          </span>
                        </td>
                        <td className="py-3.5 pr-4 font-bold text-[#171923]">{u.balance}</td>
                        <td className="py-3.5 pr-4 text-xs text-[#6B7280]">
                          {u.created_at ? new Date(u.created_at).toLocaleDateString() : '—'}
                        </td>
                        <td className="py-3.5 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              disabled={isBusy}
                              onClick={() => handleAdjustCredits(u.user_id, 5)}
                              className="rounded-full bg-[#FFF9D6] hover:bg-[#FFE500] text-[#171923] px-3 py-1 text-xs font-semibold transition disabled:opacity-50"
                            >
                              +5
                            </button>
                            <button
                              disabled={isBusy}
                              onClick={() => handleAdjustCredits(u.user_id, -1)}
                              className="rounded-full bg-[#F5F6FA] hover:bg-[#E5E7EB] text-[#171923] px-3 py-1 text-xs font-semibold transition disabled:opacity-50"
                            >
                              -1
                            </button>
                            {confirmDeleteId === u.user_id ? (
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  disabled={isBusy}
                                  onClick={() => handleDeleteUser(u.user_id)}
                                  className="rounded-full bg-red-600 text-white px-3 py-1 text-xs font-semibold hover:bg-red-700"
                                >
                                  Confirm
                                </button>
                                <button
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="rounded-full border border-[#E5E7EB] px-2.5 py-1 text-xs text-[#6B7280]"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                disabled={isBusy}
                                onClick={() => setConfirmDeleteId(u.user_id)}
                                title="Delete user"
                                className="p-1.5 rounded-full text-[#9CA3AF] hover:text-red-600 hover:bg-red-50 transition"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                  {users.length === 0 && !loading && (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-sm text-[#6B7280]">
                        No users found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: ACTIVITY FEED */}
        {activeTab === 'activity' && (
          <div className="bg-white rounded-3xl border border-[#E5E7EB] p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#171923]">Recent Activity Feed</h2>
            <div className="divide-y divide-[#F3F4F6]">
              {events.map((ev) => (
                <div
                  key={ev.id}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                >
                  <div>
                    <div className="text-sm font-medium text-[#171923]">{ev.email}</div>
                    <div className="text-xs text-[#6B7280]">{ev.reason}</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-0.5 text-xs font-bold ${
                        ev.amount >= 0
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {ev.amount >= 0 ? `+${ev.amount}` : ev.amount} credits
                    </span>
                    <span className="text-xs text-[#6B7280]">
                      {ev.created_at ? new Date(ev.created_at).toLocaleString() : '—'}
                    </span>
                  </div>
                </div>
              ))}
              {events.length === 0 && !loading && (
                <div className="py-8 text-center text-sm text-[#6B7280]">No activity recorded yet.</div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: APP UPDATES & NEWS */}
        {activeTab === 'updates' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl border border-[#E5E7EB] p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#171923]">Publish Home Screen Update / News</h2>
              <form onSubmit={handlePublishUpdate} className="space-y-3">
                <input
                  type="text"
                  required
                  value={updTitle}
                  onChange={(e) => setUpdTitle(e.target.value)}
                  placeholder="Title (e.g. AVer v1.1 Coming Soon)"
                  className="w-full rounded-xl border border-[#E5E7EB] px-4 py-2.5 text-sm"
                />
                <textarea
                  required
                  rows={3}
                  value={updMessage}
                  onChange={(e) => setUpdMessage(e.target.value)}
                  placeholder="News or update details shown on AVer Home screen..."
                  className="w-full rounded-xl border border-[#E5E7EB] px-4 py-2.5 text-sm"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={updVersion}
                    onChange={(e) => setUpdVersion(e.target.value)}
                    placeholder="Version (e.g. v1.1.0)"
                    className="w-full rounded-xl border border-[#E5E7EB] px-4 py-2.5 text-sm"
                  />
                  <input
                    type="url"
                    value={updUrl}
                    onChange={(e) => setUpdUrl(e.target.value)}
                    placeholder="Update URL (optional)"
                    className="w-full rounded-xl border border-[#E5E7EB] px-4 py-2.5 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-full bg-[#FFE500] hover:bg-[#f2da00] text-[#171923] font-semibold px-6 py-2.5 text-sm transition"
                >
                  Publish to AVer Home
                </button>
              </form>
            </div>

            <div className="bg-white rounded-3xl border border-[#E5E7EB] p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#171923]">Active Announcements ({updates.length})</h2>
              <div className="divide-y divide-[#F3F4F6]">
                {updates.map((u) => (
                  <div key={u.id} className="py-3 flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm text-[#171923]">{u.title}</span>
                        {u.version_tag && (
                          <span className="rounded-full bg-[#FFF9D6] px-2.5 py-0.5 text-xs font-semibold text-[#171923]">
                            {u.version_tag}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#4B5563] mt-1">{u.message}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteUpdate(u.id)}
                      className="p-1.5 rounded-full text-[#9CA3AF] hover:text-red-600 hover:bg-red-50"
                      title="Delete update"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                {updates.length === 0 && !loading && (
                  <div className="py-6 text-center text-sm text-[#6B7280]">No updates published yet.</div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

