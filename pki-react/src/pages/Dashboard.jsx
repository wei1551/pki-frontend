import { useEffect, useState } from 'react';
import { fetchDashboardStats, fetchCertificates, fetchAuditLogs } from '../api';
import {
  FileKey, ShieldCheck, ShieldAlert, ShieldX, Clock, Search,
  ArrowUpRight, ArrowDownRight,
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { Link } from 'react-router-dom';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [recentCerts, setRecentCerts] = useState([]);
  const [recentLogs, setRecentLogs] = useState([]);

  useEffect(() => {
    fetchDashboardStats().then(setStats);
    fetchCertificates().then((c) => setRecentCerts(c.slice(-4).reverse()));
    fetchAuditLogs().then((l) => setRecentLogs(l.slice(0, 5)));
  }, []);

  if (!stats) return <div className="flex h-64 items-center justify-center text-slate-400">加载中...</div>;

  const statCards = [
    { label: '证书总数', value: stats.totalCerts, icon: FileKey,        color: 'blue',   delta: '+2 本月' },
    { label: '有效证书', value: stats.activeCerts, icon: ShieldCheck,  color: 'emerald', delta: `${stats.activeCerts} 张` },
    { label: '已吊销',  value: stats.revokedCerts, icon: ShieldX,      color: 'red',    delta: 'CRL: ' + stats.crlSize },
    { label: '验证次数', value: stats.verificationCount, icon: Search, color: 'purple',  delta: `${stats.ocspQueries} OCSP` },
  ];

  return (
    <div className="space-y-6 fade-in">
      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((s, i) => (
          <div key={s.label} className={`fade-in-d${Math.min(i, 3)} rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-400">{s.label}</span>
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg bg-${s.color}-100`}>
                <s.icon size={20} className={`text-${s.color}-600`} />
              </div>
            </div>
            <p className="mt-3 text-3xl font-bold text-slate-800">{s.value}</p>
            <p className="mt-1 text-xs text-slate-400">{s.delta}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-base font-semibold text-slate-700">证书颁发趋势 (近6个月)</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={[
              { month: '2025-12', 签发: 18, 吊销: 1 }, { month: '2026-01', 签发: 22, 吊销: 0 },
              { month: '2026-02', 签发: 15, 吊销: 2 }, { month: '2026-03', 签发: 30, 吊销: 1 },
              { month: '2026-04', 签发: 25, 吊销: 0 }, { month: '2026-05', 签发: 22, 吊销: 1 },
            ]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94a3b8" />
              <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" />
              <Tooltip />
              <Bar dataKey="签发" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="吊销" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-base font-semibold text-slate-700">证书类型分布</h3>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={[
                  { name: '服务器证书', value: 4 }, { name: '客户端证书', value: 1 },
                  { name: '代码签名', value: 1 }, { name: '待签发', value: 1 },
                ]}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={90}
                paddingAngle={3}
                dataKey="value"
              >
                {[
                  { name: '服务器证书', value: 4 }, { name: '客户端证书', value: 1 },
                  { name: '代码签名', value: 1 }, { name: '待签发', value: 1 },
                ].map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent certs & logs */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-slate-700">最近证书</h3>
            <Link to="/certificates" className="text-sm text-blue-600 hover:text-blue-700">查看全部 →</Link>
          </div>
          <div className="space-y-3">
            {recentCerts.map((cert) => (
              <Link key={cert.id} to={`/certificates/${cert.id}`}
                className="flex items-center justify-between rounded-lg border border-slate-100 p-3 hover:bg-slate-50 transition-colors"
              >
                <div>
                  <p className="text-sm font-medium text-slate-700">{cert.subject}</p>
                  <p className="text-xs text-slate-400">{cert.type} · {cert.algorithm}</p>
                </div>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  cert.status === 'active'  ? 'bg-emerald-50 text-emerald-700' :
                  cert.status === 'expired' ? 'bg-amber-50 text-amber-700' :
                  cert.status === 'revoked' ? 'bg-red-50 text-red-700' :
                  'bg-slate-100 text-slate-600'
                }`}>
                  {cert.status === 'active' ? '有效' : cert.status === 'expired' ? '过期' :
                   cert.status === 'revoked' ? '吊销' : cert.status === 'pending' ? '待签发' : cert.status}
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-slate-700">最近日志</h3>
            <Link to="/audit" className="text-sm text-blue-600 hover:text-blue-700">查看全部 →</Link>
          </div>
          <div className="space-y-3">
            {recentLogs.map((log) => (
              <div key={log.id} className="flex items-start gap-3 rounded-lg border border-slate-100 p-3">
                <div className={`mt-0.5 h-2 w-2 rounded-full ${
                  log.level === 'error' ? 'bg-red-500' : log.level === 'warning' ? 'bg-amber-500' : 'bg-blue-500'
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-700">{log.action} — {log.target}</p>
                  <p className="text-xs text-slate-400 truncate">{log.detail}</p>
                </div>
                <span className="text-xs text-slate-400 whitespace-nowrap">{log.timestamp.slice(0, 16).replace('T', ' ')}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
