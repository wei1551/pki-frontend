import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchCertificateById, revokeCertificate, downloadCertificate, CA_INFO } from '../api';
import {
  ArrowLeft, Download, ShieldX, ShieldCheck, ShieldAlert,
  Clock, Fingerprint, Key, Server, User, Code, Layers,
} from 'lucide-react';

export default function CertificateDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [cert, setCert] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showRevoke, setShowRevoke] = useState(false);
  const [revokeReason, setRevokeReason] = useState('');

  useEffect(() => {
    fetchCertificateById(id).then((data) => {
      setCert(data);
      setLoading(false);
    });
  }, [id]);

  const handleRevoke = async () => {
    if (!revokeReason.trim()) return;
    const updated = await revokeCertificate(id, revokeReason);
    if (updated) setCert({ ...cert, status: 'revoked', revokeReason });
    setShowRevoke(false);
  };

  if (loading) return <div className="flex h-64 items-center justify-center text-slate-400">加载中...</div>;
  if (!cert) return <div className="flex h-64 items-center justify-center text-slate-400">证书未找到</div>;

  const fields = [
    { icon: <User size={16} />, label: '主题 (Subject)', value: cert.subject },
    { icon: <Server size={16} />, label: '颁发者 (Issuer)', value: cert.issuer },
    { icon: <Fingerprint size={16} />, label: '序列号', value: cert.serialNumber, mono: true },
    { icon: <Fingerprint size={16} />, label: '指纹', value: cert.fingerprint, mono: true },
    { icon: <Key size={16} />, label: '算法', value: cert.algorithm },
    { icon: <Layers size={16} />, label: '密钥用途', value: cert.keyUsage },
    { icon: <ShieldCheck size={16} />, label: '扩展密钥用途', value: cert.extendedKeyUsage },
    { icon: <Code size={16} />, label: 'SAN', value: cert.san?.join(', ') || '-' },
    { icon: <Clock size={16} />, label: '签发日期', value: cert.issuedAt.slice(0, 10) },
    { icon: <Clock size={16} />, label: '过期日期', value: cert.expiresAt.slice(0, 10) },
  ];

  return (
    <div className="space-y-5 fade-in max-w-3xl">
      <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700">
        <ArrowLeft size={16} /> 返回
      </button>

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between bg-gradient-to-r from-slate-50 to-white px-6 py-5 border-b border-slate-200">
          <div>
            <h1 className="text-xl font-bold text-slate-800">{cert.subject}</h1>
            <p className="text-sm text-slate-500 mt-0.5 font-mono">{cert.id}</p>
          </div>
          <div className="flex items-center gap-2">
            {cert.status === 'active' && (
              <button onClick={() => setShowRevoke(true)} className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors">
                <ShieldX size={16} /> 吊销证书
              </button>
            )}
            <button onClick={() => downloadCertificate(cert)} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 transition-colors">
              <Download size={16} /> 下载
            </button>
          </div>
        </div>

        {/* Status bar */}
        <div className="grid grid-cols-3 divide-x divide-slate-200 bg-slate-50/50">
          <div className="px-6 py-4 text-center">
            <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">状态</p>
            <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
              cert.status === 'active'  ? 'bg-emerald-50 text-emerald-700' :
              cert.status === 'expired' ? 'bg-amber-50 text-amber-700' :
              cert.status === 'revoked' ? 'bg-red-50 text-red-700' :
              'bg-slate-100 text-slate-600'
            }`}>
              {cert.status === 'active' ? '有效' : cert.status === 'expired' ? '过期' :
               cert.status === 'revoked' ? '吊销' : cert.status === 'pending' ? '待签发' : cert.status}
            </span>
          </div>
          <div className="px-6 py-4 text-center">
            <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">证书类型</p>
            <p className="text-sm font-medium text-slate-700">
              {cert.type === 'server' ? '服务器证书' : cert.type === 'client' ? '客户端证书' : cert.type === 'code' ? '代码签名' : cert.type}
            </p>
          </div>
          <div className="px-6 py-4 text-center">
            <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">CA 颁发者</p>
            <p className="text-sm font-medium text-slate-700">{cert.issuer}</p>
          </div>
        </div>

        {/* Fields */}
        <div className="p-6 grid gap-4 grid-cols-1 sm:grid-cols-2">
          {fields.map((f) => (
            <div key={f.label} className="space-y-1">
              <p className="flex items-center gap-1.5 text-xs text-slate-400">{f.icon} {f.label}</p>
              <p className={`text-sm text-slate-700 ${f.mono ? 'font-mono text-xs break-all' : ''}`}>{f.value}</p>
            </div>
          ))}
        </div>

        {cert.revokeReason && (
          <div className="mx-6 mb-6 rounded-lg border border-red-100 bg-red-50 p-4">
            <p className="text-sm font-medium text-red-800">吊销原因: {cert.revokeReason}</p>
          </div>
        )}
      </div>

      {/* Revoke dialog */}
      {showRevoke && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-xl slide-in-right">
            <h3 className="text-lg font-semibold text-slate-800">吊销证书</h3>
            <p className="mt-1 text-sm text-slate-500">
              即将吊销 <span className="font-medium text-slate-700">{cert.subject}</span>
            </p>
            <input
              value={revokeReason}
              onChange={(e) => setRevokeReason(e.target.value)}
              placeholder="输入吊销原因..."
              className="mt-4 w-full rounded-lg border border-slate-200 py-2 px-3 text-sm focus:border-red-400 focus:outline-none focus:ring-2 focus:ring-red-100"
            />
            <div className="mt-4 flex gap-3 justify-end">
              <button onClick={() => setShowRevoke(false)} className="rounded-lg px-4 py-2 text-sm text-slate-600 hover:bg-slate-100">取消</button>
              <button onClick={handleRevoke} disabled={!revokeReason.trim()}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed">
                确认吊销
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
