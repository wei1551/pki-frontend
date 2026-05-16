import { useEffect, useState } from 'react';
import { fetchCertificates, downloadCertificate } from '../api';
import { Link } from 'react-router-dom';
import { Search, Filter, Download, ChevronRight, Plus, X } from 'lucide-react';

export default function Certificates() {
  const [certs, setCerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');

  useEffect(() => {
    setLoading(true);
    fetchCertificates({ search, status: statusFilter, type: typeFilter }).then((data) => {
      setCerts(data);
      setLoading(false);
    });
  }, [search, statusFilter, typeFilter]);

  const clearFilters = () => { setSearch(''); setStatusFilter(''); setTypeFilter(''); };

  return (
    <div className="space-y-5 fade-in">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">证书管理</h1>
          <p className="text-sm text-slate-500">管理所有已签发、待签发、吊销和过期证书</p>
        </div>
        <Link to="/request" className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition-colors">
          <Plus size={16} /> 申请证书
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="relative flex-1 min-w-[240px]">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="搜索证书名称或编号..."
            className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm text-slate-700 placeholder:text-slate-400 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white py-2 px-3 text-sm text-slate-700 focus:border-blue-400 focus:outline-none"
        >
          <option value="">全部状态</option>
          <option value="active">有效</option>
          <option value="revoked">已吊销</option>
          <option value="expired">已过期</option>
          <option value="pending">待签发</option>
        </select>

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white py-2 px-3 text-sm text-slate-700 focus:border-blue-400 focus:outline-none"
        >
          <option value="">全部类型</option>
          <option value="server">服务器证书</option>
          <option value="client">客户端证书</option>
          <option value="code">代码签名</option>
        </select>

        {(search || statusFilter || typeFilter) && (
          <button onClick={clearFilters} className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm text-slate-500 hover:bg-slate-100">
            <X size={14} /> 清除
          </button>
        )}
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        {loading ? (
          <div className="flex h-48 items-center justify-center text-slate-400">加载中...</div>
        ) : certs.length === 0 ? (
          <div className="flex h-48 items-center justify-center text-slate-400">未找到匹配的证书</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3">证书编号</th>
                <th className="px-5 py-3">主题</th>
                <th className="px-5 py-3">类型</th>
                <th className="px-5 py-3">算法</th>
                <th className="px-5 py-3">有效期至</th>
                <th className="px-5 py-3">状态</th>
                <th className="px-5 py-3">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {certs.map((cert) => (
                <tr key={cert.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-5 py-3">
                    <Link to={`/certificates/${cert.id}`} className="font-mono text-xs text-blue-600 hover:text-blue-700">{cert.id}</Link>
                  </td>
                  <td className="px-5 py-3 font-medium text-slate-700">{cert.subject}</td>
                  <td className="px-5 py-3 text-slate-500">
                    {cert.type === 'server' ? '服务器' : cert.type === 'client' ? '客户端' : cert.type === 'code' ? '代码签名' : cert.type}
                  </td>
                  <td className="px-5 py-3 font-mono text-xs text-slate-500">{cert.algorithm}</td>
                  <td className="px-5 py-3 font-mono text-xs text-slate-500">{cert.expiresAt.slice(0, 10)}</td>
                  <td className="px-5 py-3">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      cert.status === 'active'  ? 'bg-emerald-50 text-emerald-700' :
                      cert.status === 'expired' ? 'bg-amber-50 text-amber-700' :
                      cert.status === 'revoked' ? 'bg-red-50 text-red-700' :
                      'bg-slate-100 text-slate-600'
                    }`}>
                      {cert.status === 'active' ? '有效' : cert.status === 'expired' ? '过期' :
                       cert.status === 'revoked' ? '吊销' : cert.status === 'pending' ? '待签发' : cert.status}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <Link to={`/certificates/${cert.id}`}
                        className="rounded-lg px-2 py-1 text-xs text-blue-600 hover:bg-blue-50 transition-colors">
                        详情
                      </Link>
                      <button
                        onClick={() => downloadCertificate(cert)}
                        className="rounded-lg px-2 py-1 text-xs text-slate-500 hover:bg-slate-100 transition-colors"
                      >
                        <Download size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
