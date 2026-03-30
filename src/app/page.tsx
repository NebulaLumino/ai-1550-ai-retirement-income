"use client";
import { useState } from "react";

export default function RetirementIncomePage() {
  const [retirementAge, setRetirementAge] = useState("");
  const [nestEgg, setNestEgg] = useState("");
  const [monthlyNeed, setMonthlyNeed] = useState("");
  const [inflationRate, setInflationRate] = useState("3");
  const [safeWithdrawal, setSafeWithdrawal] = useState("4");
  const [socialSecurity, setSocialSecurity] = useState("");
  const [pension, setPension] = useState("");
  const [otherIncome, setOtherIncome] = useState("");
  const [notes, setNotes] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ retirementAge, nestEgg, monthlyNeed, inflationRate, safeWithdrawal, socialSecurity, pension, otherIncome, notes }),
      });
      const data = await res.json();
      setOutput(data.output || "No output generated.");
    } catch { setOutput("Error generating retirement analysis."); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(240deg, 70%, 60%)" }}>AI Retirement Income Planner</h1>
          <p className="text-gray-400">Plan sustainable retirement income that lasts a lifetime</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6 space-y-5">
            <div>
              <h2 className="text-lg font-semibold text-gray-200 mb-3">Retirement Profile</h2>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Retirement Age</label>
                  <input type="number" value={retirementAge} onChange={(e) => setRetirementAge(e.target.value)} placeholder="65" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Nest Egg ($)</label>
                  <input type="number" value={nestEgg} onChange={(e) => setNestEgg(e.target.value)} placeholder="1000000" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Monthly Need ($)</label>
                  <input type="number" value={monthlyNeed} onChange={(e) => setMonthlyNeed(e.target.value)} placeholder="5000" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Inflation Rate (%)</label>
                  <input type="number" value={inflationRate} onChange={(e) => setInflationRate(e.target.value)} placeholder="3" step="0.5" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Safe Withdrawal Rate (%)</label>
                  <input type="number" value={safeWithdrawal} onChange={(e) => setSafeWithdrawal(e.target.value)} placeholder="4" step="0.1" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Social Security ($/mo)</label>
                  <input type="number" value={socialSecurity} onChange={(e) => setSocialSecurity(e.target.value)} placeholder="2000" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Pension ($/mo)</label>
                  <input type="number" value={pension} onChange={(e) => setPension(e.target.value)} placeholder="0" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Other Income ($/mo)</label>
                  <input type="number" value={otherIncome} onChange={(e) => setOtherIncome(e.target.value)} placeholder="0" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
              </div>
            </div>
            <div>
              <label className="text-xs text-gray-400 uppercase tracking-wide">Additional Notes</label>
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} placeholder="Healthcare costs, travel plans, part-time income, inheritance, longevity concerns..." className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm resize-none mt-1" />
            </div>
            <button onClick={handleGenerate} disabled={loading} className="w-full py-3 rounded-xl font-semibold text-white transition disabled:opacity-50" style={{ backgroundColor: "hsl(240deg, 70%, 60%)" }}>
              {loading ? "Planning..." : "Generate Retirement Income Plan"}
            </button>
          </div>
          <div>
            {output ? (
              <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-200">Retirement Income Plan</h2>
                  <button onClick={() => navigator.clipboard.writeText(output)} className="text-xs px-3 py-1 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition">📋 Copy</button>
                </div>
                <pre className="text-sm text-gray-300 whitespace-pre-wrap font-mono leading-relaxed">{output}</pre>
              </div>
            ) : (
              <div className="bg-gray-800/40 border border-dashed border-gray-700 rounded-2xl p-12 flex items-center justify-center">
                <p className="text-gray-500 text-center">Your retirement income plan will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
