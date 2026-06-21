import { useState, useMemo, type ChangeEvent } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import {
  calculateEMI,
  buildAmortizationSchedule,
  formatCurrency,
  monthsToYearsMonths,
} from "./emiCalculations";
import "./App.css";

// ⚠️ REPLACE WITH YOUR REAL, REACHABLE EMAIL BEFORE DEPLOYING
const YOUR_NAME = "Bipin Koirala";
const YOUR_EMAIL = "bipinkoirala2061@gmail.com";

function App() {
  const [principal, setPrincipal] = useState<number>(1000000);
  const [rate, setRate] = useState<number>(9.5);
  const [tenureYears, setTenureYears] = useState<number>(20);
  const [prepayment, setPrepayment] = useState<number>(0);
  const [showSchedule, setShowSchedule] = useState<boolean>(false);

  const tenureMonths = tenureYears * 12;

  const base = useMemo(
    () => buildAmortizationSchedule(principal, rate, tenureMonths, 0),
    [principal, rate, tenureMonths],
  );

  const withPrepay = useMemo(
    () =>
      prepayment > 0
        ? buildAmortizationSchedule(principal, rate, tenureMonths, prepayment)
        : null,
    [principal, rate, tenureMonths, prepayment],
  );

  const emi = calculateEMI(principal, rate, tenureMonths);

  const chartData = [
    {
      name: "Principal",
      value: Math.round(principal),
      fill: "#D4924A",
    },
    {
      name: "Interest",
      value: Math.round(base.totalInterest),
      fill: "#C2533E",
    },
  ];

  const monthsSaved = withPrepay
    ? base.totalMonths - withPrepay.totalMonths
    : 0;
  const interestSaved = withPrepay
    ? base.totalInterest - withPrepay.totalInterest
    : 0;

  const activeSchedule = withPrepay ? withPrepay.schedule : base.schedule;
  const activeTotalMonths = withPrepay
    ? withPrepay.totalMonths
    : base.totalMonths;

  const handleNumberInput = (
    e: ChangeEvent<HTMLInputElement>,
    setter: (value: number) => void,
  ) => {
    setter(Number(e.target.value) || 0);
  };

  return (
    <div className="page">
      <header className="topbar">
        <div className="brand">
          Ledger<span className="brand-accent">EMI</span>
        </div>
        <a
          className="built-for-btn"
          href="https://digitalheroesco.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          Built for Digital Heroes
        </a>
      </header>

      <main className="layout">
        <section className="panel inputs-panel">
          <p className="eyebrow">The decision</p>
          <h1>
            What you borrow,
            <br />
            shapes what you owe.
          </h1>

          <div className="field">
            <label htmlFor="principal">Loan amount</label>
            <div className="input-with-prefix">
              <span>₹</span>
              <input
                id="principal"
                type="number"
                min="0"
                value={principal}
                onChange={(e) => handleNumberInput(e, setPrincipal)}
              />
            </div>
            <input
              type="range"
              min="50000"
              max="20000000"
              step="50000"
              value={principal}
              onChange={(e) => setPrincipal(Number(e.target.value))}
            />
          </div>

          <div className="field">
            <label htmlFor="rate">Interest rate (annual)</label>
            <div className="input-with-prefix">
              <input
                id="rate"
                type="number"
                min="0"
                step="0.1"
                value={rate}
                onChange={(e) => handleNumberInput(e, setRate)}
              />
              <span>%</span>
            </div>
            <input
              type="range"
              min="1"
              max="24"
              step="0.1"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
            />
          </div>

          <div className="field">
            <label htmlFor="tenure">Tenure</label>
            <div className="input-with-prefix">
              <input
                id="tenure"
                type="number"
                min="1"
                max="40"
                value={tenureYears}
                onChange={(e) =>
                  handleNumberInput(e, (v) => setTenureYears(v || 1))
                }
              />
              <span>years</span>
            </div>
            <input
              type="range"
              min="1"
              max="40"
              value={tenureYears}
              onChange={(e) => setTenureYears(Number(e.target.value))}
            />
          </div>

          <div className="field prepay-field">
            <label htmlFor="prepay">
              Extra monthly prepayment{" "}
              <span className="optional">optional</span>
            </label>
            <div className="input-with-prefix">
              <span>₹</span>
              <input
                id="prepay"
                type="number"
                min="0"
                value={prepayment}
                onChange={(e) => handleNumberInput(e, setPrepayment)}
              />
            </div>
            <input
              type="range"
              min="0"
              max={Math.round(emi * 2)}
              step="500"
              value={prepayment}
              onChange={(e) => setPrepayment(Number(e.target.value))}
            />
            <p className="hint">
              Pay this extra toward principal every month, on top of your EMI.
            </p>
          </div>
        </section>

        <section className="panel result-panel">
          <p className="eyebrow">The consequence</p>

          <div className="emi-headline">
            <span className="emi-label">Your monthly EMI</span>
            <span className="emi-amount">{formatCurrency(emi)}</span>
          </div>

          <div className="stat-grid">
            <div className="stat">
              <span className="stat-label">Total interest paid</span>
              <span className="stat-value interest-text">
                {formatCurrency(base.totalInterest)}
              </span>
            </div>
            <div className="stat">
              <span className="stat-label">Total amount paid</span>
              <span className="stat-value">
                {formatCurrency(base.totalPaid)}
              </span>
            </div>
          </div>

          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height={140}>
              <BarChart
                data={chartData}
                layout="vertical"
                margin={{ left: 0, right: 20 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#23354d"
                  horizontal={false}
                />
                <XAxis type="number" hide />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={70}
                  tick={{
                    fill: "#C9D2DC",
                    fontSize: 13,
                    fontFamily: "Inter, sans-serif",
                  }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={false}
                  formatter={(v) => formatCurrency(Number(v))}
                  contentStyle={{
                    background: "transparent",
                    border: "1px solid #23354d",
                    borderRadius: 8,
                  }}
                  labelStyle={{ color: "#8C99A8" }}
                  itemStyle={{ color: "#F7F4ED" }}
                  wrapperStyle={{
                    backgroundColor: "#0F1B2D",
                    borderRadius: 8,
                  }}
                />
                <Bar
                  dataKey="value"
                  radius={[0, 6, 6, 0]}
                  barSize={28}
                  activeBar={{ fillOpacity: 1, stroke: "none" }}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Payoff timeline — signature element */}
          <div className="timeline-block">
            <p className="timeline-label">Payoff timeline</p>
            <div className="timeline-bar-wrap">
              <div className="timeline-bar">
                <div className="timeline-fill base" style={{ width: "100%" }} />
                {withPrepay && (
                  <div
                    className="timeline-fill prepay"
                    style={{
                      width: `${(withPrepay.totalMonths / base.totalMonths) * 100}%`,
                    }}
                  />
                )}
              </div>
              <div className="timeline-ticks">
                <span>0</span>
                <span>{monthsToYearsMonths(base.totalMonths)}</span>
              </div>
            </div>

            {withPrepay && monthsSaved > 0 && (
              <div className="prepay-result">
                <p>
                  Paying <strong>{formatCurrency(prepayment)}</strong> extra
                  each month pays off your loan{" "}
                  <strong>{monthsToYearsMonths(monthsSaved)} sooner</strong> and
                  saves you <strong>{formatCurrency(interestSaved)}</strong> in
                  interest.
                </p>
              </div>
            )}
          </div>

          <button
            className="schedule-toggle"
            onClick={() => setShowSchedule((s) => !s)}
          >
            {showSchedule ? "Hide" : "View"} full amortization schedule
            <span className="chevron">{showSchedule ? "▲" : "▼"}</span>
          </button>

          {showSchedule && (
            <div className="schedule-table-wrap">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th>Month</th>
                    <th>EMI</th>
                    <th>Principal</th>
                    <th>Interest</th>
                    {withPrepay && <th>Prepay</th>}
                    <th>Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {activeSchedule.map((row) => (
                    <tr key={row.month}>
                      <td>{row.month}</td>
                      <td>{formatCurrency(row.emi)}</td>
                      <td>{formatCurrency(row.principal)}</td>
                      <td className="interest-text">
                        {formatCurrency(row.interest)}
                      </td>
                      {withPrepay && (
                        <td>
                          {row.prepayment > 0
                            ? formatCurrency(row.prepayment)
                            : "—"}
                        </td>
                      )}
                      <td>{formatCurrency(row.balance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="table-footnote">
                {activeTotalMonths} payments shown
                {withPrepay ? " (with prepayment applied)" : ""}.
              </p>
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        <div className="footer-content">
          <p className="footer-name">{YOUR_NAME}</p>
          <a className="footer-email" href={`mailto:${YOUR_EMAIL}`}>
            {YOUR_EMAIL}
          </a>
        </div>
        <p className="footer-note">
          Built to plan a real loan — EMI, full amortization schedule, and what
          prepaying does to your payoff date.
        </p>
      </footer>
    </div>
  );
}

export default App;
