export default function ControlPanel({
  state,
  onGenerateKey,
  onSubmitCSR,
  onCASign,
  onVerify,
  onReset
}) {
  return (
    <section className="max-w-6xl mx-auto mt-8 flex flex-col md:flex-row gap-4 px-2 md:px-0">
      <div className="flex-1 flex flex-wrap gap-3 items-center justify-center md:justify-start">
        <button
          onClick={onGenerateKey}
          disabled={state !== 0 && state !== 4}
          className="transition px-5 py-2 rounded-lg font-semibold bg-blue-500 text-white shadow hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          生成我的密钥
        </button>

        <button
          onClick={onSubmitCSR}
          disabled={state !== 1}
          className="transition px-5 py-2 rounded-lg font-semibold bg-blue-400 text-white shadow hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          发送 CSR
        </button>

        <button
          onClick={onCASign}
          disabled={state !== 2}
          className="transition px-5 py-2 rounded-lg font-semibold bg-purple-500 text-white shadow hover:bg-purple-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          CA 颁发证书
        </button>

        <button
          onClick={onVerify}
          disabled={state !== 3}
          className="transition px-5 py-2 rounded-lg font-semibold bg-green-500 text-white shadow hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          客户端验证
        </button>

        <button
          onClick={onReset}
          className="transition px-5 py-2 rounded-lg font-semibold bg-gray-400 text-white shadow hover:bg-gray-500"
        >
          重新开始
        </button>
      </div>
    </section>
  )
}
