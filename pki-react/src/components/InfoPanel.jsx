export default function InfoPanel({ step, verified }) {
  const titles = [
    '准备就绪',
    'CA 证书已生成',
    'CSR 已提交',
    '挑战已发起',
    '挑战验证成功',
    '密钥交换完成',
    'AES 通信完成'
  ]

  const descriptions = [
    '完成 CA 证书生成后，客户端才可以发起证书申请。',
    '根证书作为信任根，后续所有签名都基于它。',
    'CSR 包含客户端公钥和身份信息，CA 负责验证并签发证书。',
    '挑战应答可防止中间人和重放攻击，证明客户端拥有私钥。',
    '验证通过后，客户端身份确认，安全链路进入密钥交换阶段。',
    'RSA 用于密钥协商，生成对称 AES 会话密钥。',
    '使用 AES 加密后，消息在传输中被安全保护。'
  ]

  return (
    <section className="rounded-3xl bg-slate-900/80 backdrop-blur-xl p-6 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.9)] border border-slate-800/70 transition duration-300 ease-out transform hover:-translate-y-1 hover:scale-105 hover:bg-slate-800/90 hover:shadow-[0_25px_80px_-25px_rgba(56,189,248,0.28)] hover:ring-1 hover:ring-cyan-400/20">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">安全洞察</p>
          <h2 className="mt-2 text-xl font-semibold text-white">实时分析</h2>
        </div>
        <span className="rounded-full bg-slate-800 px-4 py-2 text-sm text-slate-300">阶段 {Math.min(step + 1, 7)}</span>
      </div>

      <div className="rounded-3xl bg-slate-950 p-5 text-slate-300">
        <p className="text-sm text-slate-400">当前状态</p>
        <p className="mt-3 text-base font-medium text-white">{titles[step] || titles[0]}</p>
        <p className="mt-3 leading-7 text-slate-400">{descriptions[step] || descriptions[0]}</p>
      </div>

      <div className="mt-6 space-y-4">
        <div className="rounded-3xl bg-slate-950 p-5 text-slate-300">
          <p className="font-semibold text-slate-100">安全要点</p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-400">
            <li>CA 签名建立信任根，证书来源可验证。</li>
            <li>挑战应答防止冒名顶替和重放攻击。</li>
            <li>RSA + AES 组合兼顾安全性与性能。</li>
            <li>{verified ? '验证结果良好：客户端身份可信。' : '验证尚未完成，请执行挑战应答。'}</li>
          </ul>
        </div>

        <div className="rounded-3xl bg-slate-950 p-5 text-slate-300">
          <p className="font-semibold text-slate-100">教学价值</p>
          <p className="mt-3 text-sm leading-7 text-slate-400">
            本演示适合密码学课堂使用，清晰展示 CA 签发、挑战应答和对称加密之间的完整 PKI 流程。
          </p>
        </div>
      </div>
    </section>
  )
}
