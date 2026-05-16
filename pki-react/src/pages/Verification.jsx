import { useState } from 'react';
import { verifyCertificate } from '../api';
import { ShieldCheck, ShieldX, ShieldAlert, Search, Clock, Key, Fingerprint, User, Server } from 'lucide-react';

export default function Verification() {
  const [serialNumber, setSerialNumber] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e) => {
    e.preventDefault();
    if (!serialNumber.trim()) return;
    setLoading(true);
    setResult(null);
    const res = await verifyCertificate(serialNumber.trim());
    setResult(res);
    setLoading(false);
  };

  const demoSerials = ['0A:1B:2C:3D:4E:5F:60', '4E:5F:60:71:82:93:A4', '3D:4E:5F:60:71:82:93', 'XX:FAKE:SERIAL:NE'];

  return (
    <div className="space-y-5 fade-in max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">证书验证</h1>
        <p className="text-sm text-slate-500">输入证书序列号查询证书有效性。系统将检查证书状态、过期时间和吊销状态。</p>
      </div>

      <form onSubmit={handleVerify} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-slate-500">证书序列号</label>
          <div className="relative">
            <Fingerprint size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={serialNumber}
              onChange={(e) => setSerialNumber(e.target.value)}
              placeholder="例: 0A:1B:2C:3D:4E:5F:60"
              className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 font-mono text-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        <button type="submit" disabled={loading || !serialNumber.trim()}
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60 transition-colors">
          <Search size={16} /> {loading ? '验证中...' : '验证证书'}
        </button>

        <div className="mt-4 flex flex-wrap gap-2">
          <span className="text-xs text-slate-400">试试这些序列号：</span>
          {demoSerials.map((s) => (
            <button key={s} type="button" onClick={() => setSerialNumber(s)}
              className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-xs text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-colors">
              {s}
            </button>
          ))}
        </div>
      </form>

      {result && (
        <div className={`rounded-xl border p-6 shadow-sm fade-in ${
          result.valid ? 'border-emerald-200 bg-emerald-50/50' : 'border-red-200 bg-red-50/50'
        }`}>
          <div className="flex items-center gap-3 mb-4">
            {result.valid ? (
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100">
                <ShieldCheck size={24} className="text-emerald-600" />
              </div>
            ) : (
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
                <ShieldX size={24} className="text-red-600" />
              </div>
            )}
            <div>
              <h3 className={`text-lg font-semibold ${result.valid ? 'text-emerald-800' : 'text-red-800'}`}>
                {result.valid ? '证书有效' : '证书无效'}
              </h3>
              <p className="text-sm text-slate-600">{result.reason}</p>
            </div>
          </div>

          {result.cert && (
            <div className="grid gap-3 sm:grid-cols-2 mt-4 pt-4 border-t border-slate-200/60">
              <div className="flex items-center gap-2 text-sm">
                <User size={14} className="text-slate-400" />
                <span className="text-slate-500">主题：</span>
                <span className="font-medium text-slate-700">{result.cert.subject}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Server size={14} className="text-slate-400" />
                <span className="text-slate-500">颁发者：</span>
                <span className="font-medium text-slate-700">{result.cert.issuer}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Key size={14} className="text-slate-400" />
                <span className="text-slate-500">算法：</span>
                <span className="font-medium text-slate-700">{result.cert.algorithm}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock size={14} className="text-slate-400" />
                <span className="text-slate-500">过期日期：</span>
                <span className="font-medium text-slate-700">{result.cert.expiresAt.slice(0, 10)}</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
