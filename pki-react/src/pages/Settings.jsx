import { useEffect, useState } from 'react';
import { fetchCAInfo } from '../api';
import {
  Shield, Key, Clock, Fingerprint, Globe, Server, Database, Bell,
  RefreshCw, Copy, Check,
} from 'lucide-react';

export default function Settings() {
  const [caInfo, setCaInfo] = useState(null);
  const [copied, setCopied] = useState('');

  useEffect(() => {
    fetchCAInfo().then(setCaInfo);
  }, []);

  const copyText = (text) => {
    navigator.clipboard?.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(''), 1500);
  };

  return (
    <div className="space-y-5 fade-in max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">系统设置</h1>
        <p className="text-sm text-slate-500">查看和配置 PKI 系统参数与 CA 信息</p>
      </div>

      {/* CA Info */}
      {caInfo && (
        <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          <div className="flex items-center gap-3 bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-slate-200">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
              <Shield size={20} className="text-white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-slate-800">{caInfo.commonName}</h2>
              <p className="text-xs text-slate-500">{caInfo.organization}</p>
            </div>
          </div>

          <div className="p-6 grid gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <p className="flex items-center gap-1.5 text-xs text-slate-400"><Fingerprint size={14} /> 证书序列号</p>
              <p className="font-mono text-sm text-slate-700">{caInfo.serialNumber}</p>
            </div>
            <div className="space-y-1">
              <p className="flex items-center gap-1.5 text-xs text-slate-400"><Key size={14} /> 签名算法</p>
              <p className="text-sm text-slate-700">{caInfo.algorithm}</p>
            </div>
            <div className="space-y-1">
              <p className="flex items-center gap-1.5 text-xs text-slate-400"><Clock size={14} /> 有效期起</p>
              <p className="text-sm text-slate-700">{caInfo.validFrom.slice(0, 10)}</p>
            </div>
            <div className="space-y-1">
              <p className="flex items-center gap-1.5 text-xs text-slate-400"><Clock size={14} /> 有效期止</p>
              <p className="text-sm text-slate-700">{caInfo.validTo.slice(0, 10)}</p>
            </div>
            <div className="space-y-1 sm:col-span-2">
              <p className="flex items-center gap-1.5 text-xs text-slate-400"><Fingerprint size={14} /> CA 指纹</p>
              <div className="flex items-center gap-2">
                <p className="font-mono text-sm text-slate-700">{caInfo.fingerprint}</p>
                <button onClick={() => copyText(caInfo.fingerprint)}
                  className="rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600">
                  {copied === caInfo.fingerprint ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Config panels */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-4">
            <Globe size={16} /> 服务端点
          </h3>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-slate-400">CRL 分发点</label>
              <input readOnly value="https://ca.securecorp.cn/crl"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 py-2 px-3 font-mono text-xs text-slate-600" />
            </div>
            <div>
              <label className="text-xs text-slate-400">OCSP 响应端点</label>
              <input readOnly value="https://ca.securecorp.cn/ocsp"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 py-2 px-3 font-mono text-xs text-slate-600" />
            </div>
            <div>
              <label className="text-xs text-slate-400">CA 证书下载</label>
              <input readOnly value="https://ca.securecorp.cn/ca.crt"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 py-2 px-3 font-mono text-xs text-slate-600" />
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-4">
              <Bell size={16} /> 通知配置
            </h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between">
                <span className="text-sm text-slate-600">证书即将过期通知</span>
                <input type="checkbox" defaultChecked className="h-4 w-4 rounded text-blue-600" />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-sm text-slate-600">吊销事件通知</span>
                <input type="checkbox" defaultChecked className="h-4 w-4 rounded text-blue-600" />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-sm text-slate-600">CRL 更新通知</span>
                <input type="checkbox" defaultChecked className="h-4 w-4 rounded text-blue-600" />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-sm text-slate-600">安全事件告警</span>
                <input type="checkbox" defaultChecked className="h-4 w-4 rounded text-blue-600" />
              </label>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-4">
              <Database size={16} /> 系统状态
            </h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">数据库</span>
                <span className="flex items-center gap-1.5 text-emerald-600"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> 正常</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">HSM 连接</span>
                <span className="flex items-center gap-1.5 text-emerald-600"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> 正常</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">CRL 最后更新</span>
                <span className="text-slate-600">2026-05-16 08:00</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">OCSP 查询/日</span>
                <span className="text-slate-600">3,421</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 transition-colors">
          <RefreshCw size={14} /> 刷新 CA 状态
        </button>
      </div>
    </div>
  );
}
