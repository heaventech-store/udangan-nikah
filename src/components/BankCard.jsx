export default function BankCard({ bankLogo, bankName, number, name }) {
  const copyRek = () => {
    navigator.clipboard.writeText(number)
    alert("Nomor rekening berhasil disalin")
  }

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 mb-5">
      <div className="flex items-center gap-4 mb-4">
        <img src={bankLogo} alt={bankName} className="w-12 h-12 object-contain" />
        <div>
          <p className="text-sm text-gray-400">{bankName}</p>
          <p className="text-lg font-semibold tracking-wider">
            {number}
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-300 mb-4">
        a.n <span className="font-medium text-white">{name}</span>
      </p>

      <button
        onClick={copyRek}
        className="w-full py-3 rounded-xl border border-red-600 text-red-500 hover:bg-red-600 hover:text-white transition"
      >
        Salin Nomor Rekening
      </button>
    </div>
  )
}
