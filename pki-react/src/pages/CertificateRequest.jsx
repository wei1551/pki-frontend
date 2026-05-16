import { useState } from 'react';
import { submitCSR } from '../api';
import {
  FilePlus, Key, User, Building, Globe, Mail, Server, Shield,
  CheckCircle, AlertCircle,
} from 'lucide-react';

const INITIAL_FORM = {
  commonName: '',
  organization: '',
  orgUnit: '',
  country: 'CN',
  state: '',
  city: '',
  email: '',
  type: 'server',
  algorithm: 'RSA-2048',
  keySize: '2048',
  san: '',
  validity: '365',
};

export default function CertificateRequest() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.commonName.trim()) { setError('请输入证书通用名称 (CN)'); return; }
    if (!form.organization.trim()) { setError('请输入组织名称'); return; }
    setError('');
    setSubmitting(true);
    try {
      await submitCSR(form);
      setSubmitted(true);
    } catch {
      setError('提交失败，请重试');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex items-center justify-center py-20 fade-in">
        <div className="text-center max-w-md">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
            <CheckCircle size={32} className="text-emerald-600" />
          </div>
          <h2 className="mt-4 text-xl font-bold text-slate-800">CSR 提交成功</h2>
          <p className="mt-2 text-sm text-slate-500">
            证书申请已提交至 CA，请等待管理员审核后签发。您可以在证书管理页面关注签发进度。
          </p>
          <button onClick={() => { setSubmitted(false); setForm(INITIAL_FORM); }}
            className="mt-6 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition-colors">
            再申请一张
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5 fade-in max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">证书申请</h1>
        <p className="text-sm text-slate-500">填写信息生成证书签名请求 (CSR)</p>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle size={16} /> {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        {/* Subject info */}
        <div className="space-y-4">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-700"><User size={16} /> 主体信息</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-500">通用名称 (CN) <span className="text-red-500">*</span></label>
              <input value={form.commonName} onChange={update('commonName')} placeholder="api.example.com"
                className="w-full rounded-lg border border-slate-200 py-2 px-3 text-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100" />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-500">邮箱</label>
              <input value={form.email} onChange={update('email')} placeholder="admin@example.com"
                className="w-full rounded-lg border border-slate-200 py-2 px-3 text-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100" />
            </div>
          </div>
        </div>

        {/* Organization info */}
        <div className="space-y-4">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-700"><Building size={16} /> 组织信息</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-500">组织 (O) <span className="text-red-500">*</span></label>
              <input value={form.organization} onChange={update('organization')} placeholder="SecureCorp Inc."
                className="w-full rounded-lg border border-slate-200 py-2 px-3 text-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100" />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-500">部门 (OU)</label>
              <input value={form.orgUnit} onChange={update('orgUnit')} placeholder="IT Department"
                className="w-full rounded-lg border border-slate-200 py-2 px-3 text-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100" />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-500">国家 (C)</label>
              <select value={form.country} onChange={update('country')}
                className="w-full rounded-lg border border-slate-200 bg-white py-2 px-3 text-sm focus:border-blue-400 focus:outline-none">
                <option value="CN">CN — 中国</option>
                <option value="US">US — 美国</option>
                <option value="JP">JP — 日本</option>
                <option value="EU">EU — 欧盟</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-500">省/州 (ST)</label>
              <input value={form.state} onChange={update('state')} placeholder="Beijing"
                className="w-full rounded-lg border border-slate-200 py-2 px-3 text-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100" />
            </div>
          </div>
        </div>

        {/* Certificate config */}
        <div className="space-y-4">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-700"><Shield size={16} /> 证书配置</h3>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-500">证书类型</label>
              <select value={form.type} onChange={update('type')}
                className="w-full rounded-lg border border-slate-200 bg-white py-2 px-3 text-sm focus:border-blue-400 focus:outline-none">
                <option value="server">服务器证书</option>
                <option value="client">客户端证书</option>
                <option value="code">代码签名证书</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-500">签名算法</label>
              <select value={form.algorithm} onChange={update('algorithm')}
                className="w-full rounded-lg border border-slate-200 bg-white py-2 px-3 text-sm focus:border-blue-400 focus:outline-none">
                <option value="RSA-2048">RSA-2048</option>
                <option value="RSA-4096">RSA-4096</option>
                <option value="ECDSA-P256">ECDSA P-256</option>
                <option value="ECDSA-P384">ECDSA P-384</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-500">有效期 (天)</label>
              <select value={form.validity} onChange={update('validity')}
                className="w-full rounded-lg border border-slate-200 bg-white py-2 px-3 text-sm focus:border-blue-400 focus:outline-none">
                <option value="90">90 天</option>
                <option value="180">180 天</option>
                <option value="365">365 天 (推荐)</option>
                <option value="730">730 天</option>
              </select>
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-500">主题备用名称 (SAN)</label>
            <input value={form.san} onChange={update('san')} placeholder="api.example.com, *.api.example.com (以逗号分隔)"
              className="w-full rounded-lg border border-slate-200 py-2 px-3 text-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100" />
          </div>
        </div>

        <button type="submit" disabled={submitting}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60 transition-colors">
          <FilePlus size={16} /> {submitting ? '提交中...' : '提交 CSR 申请'}
        </button>
      </form>
    </div>
  );
}
