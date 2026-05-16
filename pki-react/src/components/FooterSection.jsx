export default function FooterSection() {
  return (
    <section className="rounded-3xl bg-slate-900/80 backdrop-blur-xl p-6 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.9)] border border-slate-800/70 transition duration-300 ease-out transform hover:-translate-y-1 hover:scale-105 hover:bg-slate-800/90 hover:shadow-[0_25px_80px_-25px_rgba(56,189,248,0.28)] hover:ring-1 hover:ring-cyan-400/20">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">课堂演示</p>
          <h2 className="mt-2 text-xl font-semibold text-white">项目亮点</h2>
        </div>
        <span className="rounded-full bg-slate-800 px-4 py-2 text-sm text-slate-300">演示工具</span>
      </div>

      <div className="space-y-4 text-slate-300">
        <div className="rounded-3xl bg-slate-950 p-5">
          <p className="font-semibold text-slate-100">可视化流程</p>
          <p className="mt-2 text-sm leading-7 text-slate-400">
            完整还原 CA 签发、双向身份认证与 AES 安全通信，让抽象 PKI 原理变成可交互演示。
          </p>
        </div>

        <div className="rounded-3xl bg-slate-950 p-5">
          <p className="font-semibold text-slate-100">教学场景</p>
          <p className="mt-2 text-sm leading-7 text-slate-400">
            适合密码学老师直接给学生演示 PKI 信任链与认证流程，降低理解门槛。
          </p>
        </div>

        <div className="rounded-3xl bg-slate-950 p-5">
          <p className="font-semibold text-slate-100">安全要素</p>
          <ul className="mt-3 list-disc list-inside space-y-2 text-sm text-slate-400">
            <li>CA 签发证书建立信任链。</li>
            <li>挑战应答验证客户端私钥所有权。</li>
            <li>RSA + AES 组合实现安全、高效通信。</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
