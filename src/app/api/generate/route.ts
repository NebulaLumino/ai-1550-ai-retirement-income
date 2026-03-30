import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const openai = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.OPENAI_API_KEY });
    const { retirementAge, nestEgg, monthlyNeed, inflationRate, safeWithdrawal, socialSecurity, pension, otherIncome, notes } = await req.json();

    const egg = Number(nestEgg) || 0;
    const monthly = Number(monthlyNeed) || 0;
    const swr = Number(safeWithdrawal) || 4;
    const ss = Number(socialSecurity) || 0;
    const pen = Number(pension) || 0;
    const other = Number(otherIncome) || 0;
    const inflation = Number(inflationRate) || 3;

    const initialAnnualWithdrawal = egg * (swr / 100);
    const gapAfterSS = monthly - ss - pen - other;
    const shortfallMonthly = gapAfterSS > 0 ? gapAfterSS : 0;
    const yearsFromNestEgg = egg > 0 && shortfallMonthly > 0 ? egg / (shortfallMonthly * 12) : 999;

    const prompt = `You are an expert retirement income planner. Generate a comprehensive retirement sustainability report.

**Retirement Profile:**
${retirementAge ? `Retirement Age: ${retirementAge}` : "Retirement Age: Not specified"}
${nestEgg ? `Nest Egg: $${Number(nestEgg).toLocaleString()}` : "Nest Egg: Not specified"}
${monthlyNeed ? `Monthly Need: $${Number(monthlyNeed).toLocaleString()}` : "Monthly Need: Not specified"}
${inflationRate ? `Expected Inflation: ${inflationRate}%` : "Inflation: 3%"}
${safeWithdrawal ? `Safe Withdrawal Rate: ${safeWithdrawal}%` : "SWR: 4%"}
${socialSecurity ? `Social Security: $${Number(socialSecurity).toLocaleString()}/mo` : "Social Security: Not specified"}
${pension ? `Pension: $${Number(pension).toLocaleString()}/mo` : "Pension: $0/mo"}
${otherIncome ? `Other Income: $${Number(otherIncome).toLocaleString()}/mo` : "Other Income: $0/mo"}
${notes ? `Notes: ${notes}` : ""}

**Calculated:**
Initial Annual Withdrawal Capacity: $${initialAnnualWithdrawal.toLocaleString(undefined, {maximumFractionDigits: 0})} (${swr}% of nest egg)
Monthly Gap After Guaranteed Income: $${shortfallMonthly.toLocaleString(undefined, {maximumFractionDigits: 0})}
${shortfallMonthly > 0 ? `Nest Egg Drawdown Period: ${yearsFromNestEgg > 100 ? "30+ years (sustainable)" : `~${yearsFromNestEgg.toFixed(0)} years`}` : "No nest egg drawdown needed — fully covered by guaranteed income"}

Generate a comprehensive retirement income report in markdown:

## Retirement Income Sustainability Report

### 1. Income Gap Analysis
- Total monthly income needed
- Guaranteed income sources (SS, pension, other)
- Gap analysis — how much must come from investments
- Monthly shortfall or surplus

### 2. Nest Egg Sustainability
- Safe withdrawal rate analysis
- Initial withdrawal capacity
- Projected annual withdrawals (inflation-adjusted)
- Sustainability score (10/25/30 year horizon)

### 3. Social Security Optimization
- Best age to claim (62 vs. 67 vs. 70)
- Spousal / survivor benefits
- Earnings test implications
- Break-even analysis by claiming age

### 4. Inflation Impact
- Purchasing power erosion over 20/30 years
- Real vs. nominal returns
- TIPS / I-Bonds strategy
- Healthcare cost inflation

### 5. Withdrawal Sequence Strategy
- Bucket strategy (1/3/5 year buckets)
- Tax-efficient withdrawal order
- Roth conversion ladder
- Annuity considerations

### 6. Sequence of Returns Risk
- Worst-case scenario analysis
- Guardrails strategy
- Dynamic withdrawal adjustments
- glide path considerations

### 7. Healthcare Planning
- Medicare enrollment timing
- Long-term care insurance
- Self-insuring healthcare costs
- Health savings account optimization

### 8. Legacy Planning
- Estate distribution strategy
- Charitable giving from RMDs
- 529 to IRA rollover strategy

### 9. Action Items
- Immediate actions to improve sustainability
- Annual review checklist
- Social Security claiming strategy
- Tax minimization actions

Format as clean markdown with tables. Include specific dollar amounts and year-by-year projections where relevant.`;

    const completion = await openai.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], temperature: 0.7, max_tokens: 3000 });
    return NextResponse.json({ output: completion.choices[0].message.content });
  } catch (error: unknown) {
    console.error("Error:", error);
    return NextResponse.json({ error: "Generation failed" }, { status: 500 });
  }
}
