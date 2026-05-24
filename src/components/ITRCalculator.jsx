import { useState } from "react";

// New Tax Regime Slabs FY 2024-25 (AY 2025-26)
// Standard deduction: ₹75,000
// Rebate u/s 87A: up to ₹7,00,000 taxable income → nil tax
const SLABS = [
  { min: 0,        max: 300000,   rate: 0  },
  { min: 300000,   max: 700000,   rate: 5  },
  { min: 700000,   max: 1000000,  rate: 10 },
  { min: 1000000,  max: 1200000,  rate: 15 },
  { min: 1200000,  max: 1500000,  rate: 20 },
  { min: 1500000,  max: Infinity, rate: 30 },
];

const STANDARD_DEDUCTION = 75000;
const REBATE_LIMIT = 700000;
const CESS_RATE = 0.04;

function fmt(n) {
  return "₹" + Math.round(n).toLocaleString("en-IN");
}

function calcTax(taxableIncome) {
  let tax = 0;
  for (const slab of SLABS) {
    if (taxableIncome <= slab.min) break;
    const applicable = Math.min(taxableIncome, slab.max) - slab.min;
    tax += (applicable * slab.rate) / 100;
  }
  return tax;
}

export default function ITRCalculator() {
  const [income, setIncome] = useState("");

  function handleChange(e) {
    const val = e.target.value.replace(/[^0-9]/g, "").replace(/^0+(\d)/, "$1");
    setIncome(val);
  }

  const grossIncome = parseFloat(income) || 0;
  const taxableIncome = Math.max(0, grossIncome - STANDARD_DEDUCTION);
  const rawTax = calcTax(taxableIncome);

  // Rebate u/s 87A — if taxable income ≤ 7L, tax = 0
  const rebate = taxableIncome <= REBATE_LIMIT ? rawTax : 0;
  const taxAfterRebate = rawTax - rebate;
  const cess = taxAfterRebate * CESS_RATE;
  const totalTax = taxAfterRebate + cess;
  const inHand = grossIncome - totalTax;
  const effectiveRate = grossIncome > 0 ? (totalTax / grossIncome) * 100 : 0;

  const slabBreakdown = SLABS.map((s) => {
    if (taxableIncome <= s.min) return { ...s, taxable: 0, tax: 0 };
    const taxable = Math.min(taxableIncome, s.max) - s.min;
    return { ...s, taxable, tax: (taxable * s.rate) / 100 };
  }).filter((s) => s.taxable > 0);

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* Input Card */}
      <div className="bg-white rounded-3xl border border-gray-100 p-7 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">ITR Calculator</h3>
            <p className="text-xs text-gray-400 mt-0.5">New Regime · FY 2024-25</p>
          </div>
          <div className="w-11 h-11 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-xl font-semibold shadow-md">
            📊
          </div>
        </div>

        <label className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wide">
          Annual Gross Income (₹)
        </label>
        <input
          type="text"
          inputMode="numeric"
          value={income}
          onChange={handleChange}
          placeholder="Enter your annual income"
          className="w-full px-4 py-3 rounded-2xl border border-gray-200 bg-gray-50 text-gray-900 text-base outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 mb-6 transition font-medium"
        />

        {/* Key info */}
        <div className="space-y-2 mb-6">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Standard deduction</span>
            <span className="font-medium text-gray-700">{fmt(STANDARD_DEDUCTION)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Taxable income</span>
            <span className="font-medium text-gray-700">{fmt(taxableIncome)}</span>
          </div>
          {rebate > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Rebate u/s 87A</span>
              <span className="font-medium text-green-600">− {fmt(rebate)}</span>
            </div>
          )}
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Health & Education Cess (4%)</span>
            <span className="font-medium text-gray-700">{fmt(cess)}</span>
          </div>
        </div>

        {/* Result summary */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-5 border border-blue-100">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm text-gray-500">Total tax payable</span>
            <span className="text-xl font-bold text-blue-700">{fmt(totalTax)}</span>
          </div>
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm text-gray-500">Effective tax rate</span>
            <span className="text-sm font-semibold text-gray-700">{effectiveRate.toFixed(2)}%</span>
          </div>
          <div className="border-t border-blue-200 pt-3 flex justify-between items-center">
            <span className="text-base font-semibold text-gray-900">In-hand (annual)</span>
            <span className="text-xl font-bold text-green-600">{fmt(inHand)}</span>
          </div>
        </div>
      </div>

      {/* Slab Breakdown */}
      <div className="bg-white rounded-3xl border border-gray-100 p-7 shadow-sm">
        <h3 className="text-base font-semibold text-gray-900 mb-1">Slab Breakdown</h3>
        <p className="text-xs text-gray-400 mb-6">New regime slabs FY 2024-25</p>

        <div className="space-y-3">
          {SLABS.map((s, i) => {
            const label =
              s.max === Infinity
                ? `Above ${fmt(s.min)}`
                : `${fmt(s.min)} – ${fmt(s.max)}`;
            const breakdown = slabBreakdown.find((b) => b.min === s.min);
            const isActive = !!breakdown;

            return (
              <div
                key={i}
                className={`flex items-center justify-between p-3 rounded-xl border transition ${
                  isActive
                    ? "bg-blue-50 border-blue-100"
                    : "bg-gray-50 border-gray-100 opacity-50"
                }`}
              >
                <div>
                  <p className="text-xs font-medium text-gray-700">{label}</p>
                  <p className="text-xs text-gray-400">{s.rate}% tax</p>
                </div>
                <div className="text-right">
                  {isActive ? (
                    <>
                      <p className="text-xs text-gray-500">{fmt(breakdown.taxable)} taxable</p>
                      <p className="text-sm font-bold text-blue-700">{fmt(breakdown.tax)}</p>
                    </>
                  ) : (
                    <p className="text-xs text-gray-400">—</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Monthly take home */}
        {grossIncome > 0 && (
          <div className="mt-6 p-4 bg-green-50 rounded-2xl border border-green-100">
            <p className="text-xs text-gray-500 mb-1">Monthly in-hand (approx)</p>
            <p className="text-2xl font-bold text-green-700">{fmt(inHand / 12)}</p>
          </div>
        )}
      </div>
    </div>
  );
}