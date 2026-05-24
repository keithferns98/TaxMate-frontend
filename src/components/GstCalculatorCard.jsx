import { useState } from "react";

const GST_RATES = [5, 12, 18, 28];

function fmt(n) {
  return "₹" + Math.round(n).toLocaleString("en-IN");
}

export default function GSTCalculatorCard() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState(18);

  const base = parseFloat(amount) || 0;
  const gst = base * rate / 100;
  const half = gst / 2;
  const total = base + gst;

  function handleChange(e) {
  let val = e.target.value;
  val = val.replace(/[^0-9.]/g, "");      // only digits and dot
  val = val.replace(/^0+(\d)/, "$1");     // strip leading zeros
  setAmount(val);
}

  return (
    <div className="bg-white rounded-3xl border border-gray-100 p-7 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">GST Calculator</h3>
          <p className="text-xs text-gray-400 mt-0.5">Live · updates instantly</p>
        </div>
        <div className="w-11 h-11 rounded-2xl bg-emerald-700 text-emerald-50 flex items-center justify-center text-xl font-semibold shadow-md">
          ₹
        </div>
      </div>

      <label className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wide">
        Amount (₹)
      </label>
      <input
        type="text"
        inputMode="decimal"
        value={amount}
        onChange={handleChange}
        placeholder="Enter amount"
        className="w-full px-4 py-3 rounded-2xl border border-gray-200 bg-gray-50 text-gray-900 text-base outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 mb-5 transition font-medium"
        />

      <label className="block text-xs font-medium text-gray-500 mb-2.5 uppercase tracking-wide">
        GST rate
      </label>
      <div className="flex gap-2 mb-6">
        {GST_RATES.map((r) => (
          <button
            key={r}
            onClick={() => setRate(r)}
            className={`flex-1 py-2.5 rounded-full text-sm font-semibold border transition-all duration-150 ${
              rate === r
                ? "bg-emerald-700 text-white border-emerald-700 shadow-md scale-105"
                : "bg-white text-gray-400 border-gray-200 hover:border-emerald-300 hover:text-emerald-600"
            }`}
          >
            {r}%
          </button>
        ))}
      </div>

      <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-5 border border-emerald-100">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm text-gray-500">Original amount</span>
          <span className="text-sm font-semibold text-gray-800">{fmt(base)}</span>
        </div>

        <div className="grid grid-cols-2 gap-2 mb-3">
          <div className="bg-white rounded-xl border border-emerald-100 p-3 text-center shadow-sm">
            <p className="text-xs text-gray-400 mb-1">CGST ({rate / 2}%)</p>
            <p className="text-base font-bold text-emerald-700">{fmt(half)}</p>
          </div>
          <div className="bg-white rounded-xl border border-emerald-100 p-3 text-center shadow-sm">
            <p className="text-xs text-gray-400 mb-1">SGST ({rate / 2}%)</p>
            <p className="text-base font-bold text-emerald-700">{fmt(half)}</p>
          </div>
        </div>

        <div className="flex justify-between items-center mb-3">
          <span className="text-sm text-gray-500">Total GST ({rate}%)</span>
          <span className="text-sm font-semibold text-gray-800">{fmt(gst)}</span>
        </div>

        <div className="border-t border-emerald-200 pt-3 flex justify-between items-center">
          <span className="text-base font-semibold text-gray-900">Total payable</span>
          <span className="text-xl font-bold text-emerald-700">{fmt(total)}</span>
        </div>
      </div>
    </div>
  );
}