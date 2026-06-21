# LedgerEMI — Loan & EMI Calculator

A free EMI / loan calculator that goes beyond the basic "enter numbers, get
EMI" tools. It shows the full month-by-month amortization schedule and lets
you simulate prepayments to see exactly how much time and interest you'd
save by paying extra toward principal each month.

**Live tool:** _add your Vercel URL here_

## Why I built this

I've taken/researched loans where the EMI calculator told me the monthly
payment but never showed the actual amortization breakdown or what an extra
monthly payment would actually do to the payoff date. Most free calculators
stop at the EMI number. This one shows the full picture: principal vs.
interest over time, and a "what if I pay more" simulation.

## Features

- Standard EMI calculation (principal, annual interest rate, tenure)
- Full month-by-month amortization schedule (principal / interest / balance
  per payment)
- Principal vs. interest breakdown chart
- Prepayment simulator — add a fixed extra amount per month and instantly
  see months saved and interest saved
- Visual payoff timeline comparing the original tenure against the
  prepayment scenario

## Stack

- React + Vite
- Recharts for the principal/interest chart
- Plain CSS (no UI framework) — custom "ledger" design system
- Deployed on Vercel (free Hobby plan)

## Running locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

---

Built for Digital Heroes trial task.
