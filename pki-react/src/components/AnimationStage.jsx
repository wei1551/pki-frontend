import { SVGKey, SVGServer, SVGCA, SVGClient, SVGCSR, SVGHash, SVGSign, SVGCert } from './SVGIcons'

export default function AnimationStage({
  state,
  keyPair,
  csr,
  cert,
  verifyResult,
  animationTrigger
}) {
  return (
    <section className="relative flex-1 min-w-[320px] bg-white/80 rounded-2xl shadow-lg p-4 md:p-8 flex flex-col items-center overflow-hidden">
      {/* 角色区块 */}
      <div className="w-full flex justify-between items-end md:items-center h-64 md:h-80 relative">
        {/* 申请者 Applicant */}
        <div className="flex flex-col items-center w-1/4">
          <div className="rounded-full bg-blue-100 border-4 border-blue-400 w-16 h-16 flex items-center justify-center mb-2 text-blue-500">
            <SVGServer />
          </div>
          <span className="font-bold text-blue-600 text-center">
            申请者<br />(Alice/Server)
          </span>
          {/* 动态钥匙 */}
          <div className="mt-4 flex flex-col items-center gap-2">
            {keyPair && (
              <div className="flex gap-2 fade-in">
                <div className="flex flex-col items-center">
                  <span className="text-xs text-yellow-500 font-semibold">公钥</span>
                  <SVGKey color="gold" />
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-xs text-red-500 font-semibold">私钥</span>
                  <SVGKey color="red" />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 中间CA */}
        <div className="flex flex-col items-center w-1/4">
          <div className="rounded-full bg-purple-100 border-4 border-purple-400 w-16 h-16 flex items-center justify-center mb-2 text-purple-500">
            <SVGCA />
          </div>
          <span className="font-bold text-purple-600 text-center">
            证书颁发机构<br />(CA)
          </span>
          {/* 动态签名/证书 */}
          <div className="mt-4 flex flex-col items-center gap-2">
            {state === 2 && (
              <div className="flex flex-col items-center fade-in">
                <span className="text-xs text-purple-500 font-semibold">收到CSR</span>
                <SVGCSR />
              </div>
            )}
            {state >= 3 && (
              <div className="flex flex-col items-center gap-2 fade-in">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-purple-500 font-semibold">Hash摘要</span>
                  <SVGHash />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-purple-500 font-semibold">CA私钥签名</span>
                  <SVGKey color="purple" />
                  <span className="text-xs text-purple-500">→</span>
                  <SVGSign />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-blue-500 font-semibold">数字证书</span>
                  <SVGCert />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 验证者 Verifier */}
        <div className="flex flex-col items-center w-1/4">
          <div className="rounded-full bg-green-100 border-4 border-green-400 w-16 h-16 flex items-center justify-center mb-2 text-green-500">
            <SVGClient />
          </div>
          <span className="font-bold text-green-600 text-center">
            验证者<br />(Bob/Client)
          </span>
          {/* 动态证书/验证结果 */}
          <div className="mt-4 flex flex-col items-center gap-2">
            {state >= 3 && state < 4 && (
              <div className="flex flex-col items-center fade-in">
                <span className="text-xs text-blue-500 font-semibold">收到证书</span>
                <SVGCert />
              </div>
            )}
            {state === 4 && (
              <div className="flex flex-col items-center gap-2 fade-in">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-purple-500 font-semibold">解密签名得Hash1</span>
                  <SVGHash />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-green-500 font-semibold">明文Hash2</span>
                  <SVGHash />
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs text-green-600 font-semibold">比对结果</span>
                  <span className="ml-2 text-3xl text-green-500 pulse">✔️</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="w-full mt-4 rounded-3xl bg-slate-950/5 border border-slate-200/70 p-4 text-slate-700 shadow-inner">
        <div className="flex flex-col gap-3 md:flex-row md:justify-between md:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">当前流程</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">
              {state === 0 && '准备开始'}
              {state === 1 && '密钥已生成'}
              {state === 2 && 'CSR 已发送'}
              {state === 3 && '证书已颁发'}
              {state === 4 && '验证通过'}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
            <div className="rounded-2xl bg-white p-3 shadow-sm">
              <p className="text-xs text-slate-400">关键对象</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {state === 0 && '等待操作'}
                {state === 1 && '密钥对'}
                {state === 2 && 'CSR'}
                {state >= 3 && '证书'}
              </p>
            </div>
            <div className="rounded-2xl bg-white p-3 shadow-sm">
              <p className="text-xs text-slate-400">下一步动作</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {state === 0 && '生成密钥后继续'}
                {state === 1 && '发送 CSR 到 CA'}
                {state === 2 && '让 CA 签发证书'}
                {state === 3 && '让客户端验证证书'}
                {state === 4 && '重新开始体验'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SVG虚线路径 */}
      <svg className="absolute left-0 top-0 w-full h-full pointer-events-none" id="svg-paths">
        {state === 2 && (
          <path
            d="M 20 180 Q 180 80 320 80"
            stroke="#6366f1"
            strokeWidth="3"
            fill="none"
            className="dashed-path"
          />
        )}
        {state >= 3 && (
          <path
            d="M 320 80 Q 460 80 600 180"
            stroke="#22c55e"
            strokeWidth="3"
            fill="none"
            className="dashed-path"
          />
        )}
      </svg>

      {/* 动态移动的CSR/证书 */}
      <div id="moving-obj" className="absolute z-30 pointer-events-none"></div>
    </section>
  )
}
