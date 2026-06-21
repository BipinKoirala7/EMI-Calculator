// Core EMI math + amortization schedule + prepayment impact calculations

export interface AmortizationRow {
  month: number;
  emi: number;
  principal: number;
  interest: number;
  prepayment: number;
  balance: number;
}

export interface AmortizationResult {
  schedule: AmortizationRow[];
  emi: number;
  totalMonths: number;
  totalInterest: number;
  totalPaid: number;
}

/**
 * Standard EMI formula: EMI = P * r * (1+r)^n / ((1+r)^n - 1)
 * P = principal, r = monthly interest rate, n = tenure in months
 */
export function calculateEMI(
  principal: number,
  annualRatePercent: number,
  tenureMonths: number
): number {
  if (!principal || !annualRatePercent || !tenureMonths) return 0;
  const r = annualRatePercent / 12 / 100;
  if (r === 0) return principal / tenureMonths;
  const emi =
    (principal * r * Math.pow(1 + r, tenureMonths)) /
    (Math.pow(1 + r, tenureMonths) - 1);
  return emi;
}

/**
 * Builds a full month-by-month amortization schedule.
 * Optionally applies a fixed monthly prepayment (extra amount applied to principal each month).
 */
export function buildAmortizationSchedule(
  principal: number,
  annualRatePercent: number,
  tenureMonths: number,
  monthlyPrepayment: number = 0
): AmortizationResult {
  const r = annualRatePercent / 12 / 100;
  const emi = calculateEMI(principal, annualRatePercent, tenureMonths);

  let balance = principal;
  const schedule: AmortizationRow[] = [];
  let month = 0;
  let totalInterest = 0;

  while (balance > 0.5 && month < tenureMonths + 1200) {
    // safety cap against infinite loops
    month++;
    const interestForMonth = balance * r;
    let principalForMonth = emi - interestForMonth;
    let extra = monthlyPrepayment;

    // Don't overpay beyond remaining balance
    if (principalForMonth + extra > balance) {
      extra = Math.max(0, balance - principalForMonth);
      principalForMonth = balance - extra;
    }
    if (principalForMonth > balance) {
      principalForMonth = balance;
      extra = 0;
    }

    balance = balance - principalForMonth - extra;
    totalInterest += interestForMonth;

    schedule.push({
      month,
      emi: principalForMonth + interestForMonth,
      principal: principalForMonth,
      interest: interestForMonth,
      prepayment: extra,
      balance: Math.max(balance, 0),
    });

    if (balance <= 0.5) break;
  }

  return {
    schedule,
    emi,
    totalMonths: schedule.length,
    totalInterest,
    totalPaid: principal + totalInterest,
  };
}

export function formatCurrency(amount: number): string {
  if (isNaN(amount)) return "₹0";
  return "₹" + Math.round(amount).toLocaleString("en-IN");
}

export function monthsToYearsMonths(totalMonths: number): string {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  if (years === 0) return `${months} mo`;
  if (months === 0) return `${years} yr`;
  return `${years} yr ${months} mo`;
}
