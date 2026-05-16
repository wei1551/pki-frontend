import { useState } from 'react'
import InfoPanel from './InfoPanel'
import FooterSection from './FooterSection'

const randomHash = () => Math.random().toString(36).slice(2, 10).toUpperCase()
const toBase64 = (text) => typeof window !== 'undefined' ? window.btoa(text) : text

export default function PKIVisualization() {
  const [step, setStep] = useState(0)
  const [caCert, setCaCert] = useState(null)
  const [clientCSR, setClientCSR] = useState(null)
  const [serverChallenge, setServerChallenge] = useState('')
  const [clientResponse, setClientResponse] = useState('')
  const [verified, setVerified] = useState(false)
  const [rsaPublicKey, setRsaPublicKey] = useState('')
  const [sessionKey, setSessionKey] = useState('')
  const [plainText, setPlainText] = useState('重要消息：通过认证后传输')
  const [cipherText, setCipherText] = useState('')

  const resetAll = () => {
    setStep(0)
    setCaCert(null)
    setClientCSR(null)
    setServerChallenge('')
    setClientResponse('')
    setVerified(false)
    setRsaPublicKey('')
    setSessionKey('')
    setCipherText('')
  }

  const issueCaCertificate = () => {
    setCaCert({
      caName: 'PKI Root CA',
      algo: 'RSA-2048',
      valid: '2030-12-31',
      thumbprint: randomHash()
    })
    setStep(1)
  }

  const requestClientCert = () => {
    setClientCSR({
      owner: 'student.app',
      org: 'Demo Lab',
      publicKey: 'PUBKEY-CLIENT-' + randomHash(),
      status: '等待签发'
    })
    setStep(2)
  }

  const emitChallenge = () => {
    const challenge = 'CHL-' + randomHash() + '-' + randomHash()
    setServerChallenge(challenge)
    setStep(3)
  }

  const respondChallenge = () => {
    setClientResponse('RESP-' + randomHash())
    setVerified(true)
    setStep(4)
  }

  const exchangeKeys = () => {
    setRsaPublicKey('RSA-PUB-' + randomHash())
    setSessionKey('AES-128-' + randomHash())
    setStep(5)
  }

  const encryptMessage = () => {
    setCipherText(toBase64(plainText))
    setStep(6)
  }

  const phaseLabels = ['CA 签发', 'CSR 提交', '挑战生成', '挑战验证', '密钥交换', 'AES 加密']

  return (
    <div className="dashboard-background min-h-screen text-slate-100">
      <div className="mx-auto max-w-[1440px] px-5 py-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-slate-700/60 bg-slate-950/80 p-8 shadow-[0_35px_100px_-60px_rgba(14,165,233,0.45)] ring-1 ring-slate-600/50 backdrop-blur-xl">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-500 opacity-80" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-4">
              <p className="inline-flex items-center gap-2 rounded-full border border-cyan-500/40 bg-slate-900/60 px-4 py-2 text-sm uppercase tracking-[0.35em] text-cyan-200/90">
                PKI 大屏演示
              </p>
              <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
                公钥基础设施可视化控制面板
              </h1>
              <p className="max-w-2xl text-slate-400">
                实时展示 CA 证书签发、双向挑战应答与 RSA/AES 安全通信，打造密码学课堂专用的大屏交互界面。
              </p>
            </div>
            <button
              onClick={() => {
                if (window.history.length > 1) {
                  window.history.back()
                } else {
                  window.location.href = '/'
                }
              }}
              className="inline-flex items-center justify-center rounded-full bg-slate-800/90 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              返回主系统
            </button>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="rounded-[1.75rem] border border-slate-700/60 bg-slate-950/80 p-5 shadow-[0_16px_50px_-35px_rgba(56,189,248,0.45)] ring-1 ring-cyan-400/10 transition duration-300 hover:-translate-y-1 hover:bg-slate-900/90">
              <p className="text-xs uppercase tracking-[0.35em] text-slate-500">数据采集</p>
              <p className="mt-4 text-5xl font-bold text-white">180</p>
              <p className="mt-2 text-sm text-slate-400">证书申请数量</p>
            </div>
            <div className="rounded-[1.75rem] border border-slate-700/60 bg-slate-950/80 p-5 shadow-[0_16px_50px_-35px_rgba(56,189,248,0.45)] ring-1 ring-cyan-400/10 transition duration-300 hover:-translate-y-1 hover:bg-slate-900/90">
              <p className="text-xs uppercase tracking-[0.35em] text-slate-500">实时状态</p>
              <p className="mt-4 text-5xl font-bold text-white">242</p>
              <p className="mt-2 text-sm text-slate-400">验证请求次数</p>
            </div>
            <div className="rounded-[1.75rem] border border-slate-700/60 bg-slate-950/80 p-5 shadow-[0_16px_50px_-35px_rgba(56,189,248,0.45)] ring-1 ring-cyan-400/10 transition duration-300 hover:-translate-y-1 hover:bg-slate-900/90">
              <p className="text-xs uppercase tracking-[0.35em] text-slate-500">安全评分</p>
              <p className="mt-4 text-5xl font-bold text-white">98.7</p>
              <p className="mt-2 text-sm text-slate-400">算法组合安全性</p>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-[1.2fr_1fr]">
          <div className="grid gap-6">
            <section className="relative overflow-hidden rounded-[2rem] border border-slate-700/60 bg-slate-950/85 p-6 shadow-[0_30px_100px_-70px_rgba(14,165,233,0.35)] ring-1 ring-cyan-400/10 backdrop-blur-xl">
              <div className="absolute -left-8 top-4 h-32 w-32 rounded-full bg-cyan-500/10 blur-3xl" />
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-slate-500">全视角视图</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">PKI 角色交互</h2>
                </div>
                <span className="rounded-full bg-slate-800/80 px-3 py-1 text-xs text-slate-300">可视化大屏</span>
              </div>
              <div className="mt-8 rounded-[1.75rem] border border-slate-700/60 bg-slate-900/95 p-6 text-slate-300 shadow-[inset_0_0_0_1px_rgba(148,163,184,0.08)]">
                <div className="grid gap-6 sm:grid-cols-3">
                  <div className="space-y-3 rounded-3xl border border-slate-700/60 bg-slate-950/90 p-4 text-sm text-slate-300">
                    <p className="text-slate-400">CA 根证书</p>
                    <p className="text-lg font-semibold text-white">PKI Root CA</p>
                    <p className="text-slate-500">RSA-2048 签名</p>
                  </div>
                  <div className="space-y-3 rounded-3xl border border-slate-700/60 bg-slate-950/90 p-4 text-sm text-slate-300">
                    <p className="text-slate-400">服务端</p>
                    <p className="text-lg font-semibold text-white">Server Node</p>
                    <p className="text-slate-500">挑战应答控制</p>
                  </div>
                  <div className="space-y-3 rounded-3xl border border-slate-700/60 bg-slate-950/90 p-4 text-sm text-slate-300">
                    <p className="text-slate-400">客户端</p>
                    <p className="text-lg font-semibold text-white">Client App</p>
                    <p className="text-slate-500">CSR / 签名应答</p>
                  </div>
                </div>
                <div className="mt-8 rounded-[1.75rem] border border-cyan-500/20 bg-slate-950/90 p-6 text-slate-200">
                  <div className="flex items-center justify-between gap-4 text-sm text-slate-400">
                    <span>角色通信拓扑</span>
                    <span className="rounded-full bg-slate-800/70 px-3 py-1 text-xs text-cyan-300">网络态势</span>
                  </div>
                  <div className="relative mt-6 h-56">
                    <div className="absolute left-4 top-8 h-16 w-16 rounded-full border border-cyan-400/30 bg-cyan-400/10" />
                    <div className="absolute right-4 top-8 h-16 w-16 rounded-full border border-sky-400/30 bg-sky-400/10" />
                    <div className="absolute left-1/2 top-24 -translate-x-1/2 h-18 w-18 rounded-full border border-emerald-400/30 bg-emerald-400/10" />
                    <div className="absolute left-[calc(50%-80px)] top-[45%] h-0.5 w-[160px] bg-cyan-400/40" />
                    <div className="absolute left-[calc(50%-80px)] top-[45%] h-[160px] w-0.5 bg-cyan-400/40" />
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-[2rem] border border-slate-700/60 bg-slate-950/85 p-6 shadow-[0_30px_80px_-60px_rgba(14,165,233,0.24)] ring-1 ring-cyan-400/10 backdrop-blur-xl">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-slate-500">密钥与通信</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">当前状态</h2>
                </div>
                <span className="rounded-full bg-slate-800/80 px-3 py-1 text-xs text-slate-300">阶段 {Math.min(step + 1, 7)}</span>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-slate-700/60 bg-slate-900/95 p-4 text-slate-300">
                  <p className="text-sm text-slate-500">RSA 公钥</p>
                  <p className="mt-3 text-lg font-semibold text-white">{rsaPublicKey || '待生成'}</p>
                </div>
                <div className="rounded-3xl border border-slate-700/60 bg-slate-900/95 p-4 text-slate-300">
                  <p className="text-sm text-slate-500">AES 会话密钥</p>
                  <p className="mt-3 text-lg font-semibold text-white">{sessionKey || '待交换'}</p>
                </div>
              </div>
              <div className="mt-6 rounded-3xl border border-slate-700/60 bg-slate-900/95 p-4 text-slate-300">
                <p className="text-sm text-slate-500">示例密文</p>
                <p className="mt-3 break-all text-sm text-slate-100">{cipherText || '暂无加密数据'}</p>
              </div>
            </section>
          </div>

          <div className="grid gap-6">
            <section className="rounded-[2rem] border border-slate-700/60 bg-slate-950/85 p-6 shadow-[0_30px_80px_-60px_rgba(14,165,233,0.24)] ring-1 ring-cyan-400/10 backdrop-blur-xl">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-slate-500">公告通知</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">系统提醒</h2>
                </div>
                <span className="rounded-full bg-slate-800/80 px-3 py-1 text-xs text-slate-300">实时更新</span>
              </div>
              <div className="mt-6 space-y-4 text-sm text-slate-300">
                <p className="rounded-3xl border border-slate-700/60 bg-slate-900/95 p-4">1. 证书申请流程已准备就绪，可立即发起CSR。</p>
                <p className="rounded-3xl border border-slate-700/60 bg-slate-900/95 p-4">2. 挑战应答阶段可检测身份伪造与重放攻击。</p>
                <p className="rounded-3xl border border-slate-700/60 bg-slate-900/95 p-4">3. RSA 公钥交换完成后，系统将生成 AES 会话密钥。</p>
                <p className="rounded-3xl border border-slate-700/60 bg-slate-900/95 p-4">4. 课堂演示中，可逐步展示每一步认证与加密。</p>
              </div>
            </section>

            <section className="rounded-[2rem] border border-slate-700/60 bg-slate-950/85 p-6 shadow-[0_30px_80px_-60px_rgba(14,165,233,0.24)] ring-1 ring-cyan-400/10 backdrop-blur-xl">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-slate-500">操作指引</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">快速执行</h2>
                </div>
                <span className="rounded-full bg-slate-800/80 px-3 py-1 text-xs text-slate-300">流程</span>
              </div>
              <div className="mt-6 grid gap-4">
                <button
                  onClick={issueCaCertificate}
                  disabled={step >= 1}
                  className="rounded-3xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  生成 CA 证书
                </button>
                <button
                  onClick={requestClientCert}
                  disabled={step < 1 || step >= 2}
                  className="rounded-3xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  提交 CSR
                </button>
                <button
                  onClick={emitChallenge}
                  disabled={step < 2 || step >= 3}
                  className="rounded-3xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  服务端生成挑战
                </button>
                <button
                  onClick={respondChallenge}
                  disabled={step < 3 || verified}
                  className="rounded-3xl bg-fuchsia-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-fuchsia-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  客户端签名应答
                </button>
                <button
                  onClick={exchangeKeys}
                  disabled={!verified || step >= 5}
                  className="rounded-3xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  进行密钥交换
                </button>
                <button
                  onClick={encryptMessage}
                  disabled={!sessionKey || step >= 6}
                  className="rounded-3xl bg-orange-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  执行 AES 加密
                </button>
              </div>
            </section>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <InfoPanel step={step} verified={verified} />
          <FooterSection />
        </div>
      </div>
    </div>
  )
}
