import { useEffect, useState } from 'react';
import { fetchAuditLogs } from '../api';
import { Search, Filter, X, ShieldAlert, AlertCircle, Info, AlertTriangle } from 'lucide-react';

const LEVEL_ICONS = {
  info: <Info size={14} className="text-blue-500" />,
  warning: <AlertTriangle size={14} className="text-amber-500" />,
  error: <ShieldAlert size={14} className="text-red-500" />,
};

export default function AuditLog() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState('');

  useEffect(() => {
    setLoading(true);
    fetchAuditLogs({ search, level: levelFilter }).then((data) => {
      setLogs(data);
      setLoading(false);
    });
  }, [search, levelFilter]);

  return (
    <div className="space-y-5 fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">审计日志</h1>
        <p className="text-sm text-slate-500">记录所有证书操作、系统行为和安全管理事件</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="relative flex-1 min-w-[240px]">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="搜索用户、目标或操作..."
            className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm text-slate-700 placeholder:text-slate-400 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
        </div>
        <select
          value={levelFilter}
          onChange={(e) => setLevelFilter(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white py-2 px-3 text-sm text-slate-700 focus:border-blue-400 focus:outline-none"
        >
          <option value="">全部级别</option>
          <option value="info">信息</option>
          <option value="warning">警告</option>
          <option value="error">错误</option>
        </select>
        {(search || levelFilter) && (
          <button onClick={() => { setSearch(''); setLevelFilter(''); }}
            className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm text-slate-500 hover:bg-slate-100">
            <X size={14} /> 清除
          </button>
        )}
      </div>

      {/* Log list */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        {loading ? (
          <div className="flex h-48 items-center justify-center text-slate-400">加载中...</div>
        ) : logs.length === 0 ? (
          <div className="flex h-48 items-center justify-center text-slate-400">未找到匹配的日志记录</div>
        ) : (
          <div className="divide-y divide-slate-100">
            {logs.map((log) => (
              <div key={log.id} className="flex items-start gap-4 px-5 py-3.5 hover:bg-slate-50/50 transition-colors">
                <div className="mt-1">{LEVEL_ICONS[log.level] || LEVEL_ICONS.info}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-sm font-medium text-slate-700">{log.action}</span>
                    <span className="font-mono text-xs text-slate-400">{log.target}</span>
                  </div>
                  <p className="text-xs text-slate-500 truncate">{log.detail}</p>
                </div>
                <div className="text-right whitespace-nowrap">
                  <p className="text-xs text-slate-400">{log.timestamp.slice(0, 16).replace('T', ' ')}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{log.user}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
