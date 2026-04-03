import { fmtCurr } from "../utils/format";

export default function SummaryCards({ transactions }) {
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + t.amount, 0);

  const balance = income - expense;

  const savings =
    income > 0 ? (((income - expense) / income) * 100).toFixed(1) : 0;

  const cards = [
    {
      label: "Total Balance",
      value: fmtCurr(balance),
      change: "+8.2%",
      dir: "up",
      color: "#6c7fff",
    },
    {
      label: "Total Income",
      value: fmtCurr(income),
      change: "+12.4%",
      dir: "up",
      color: "#4ade80",
    },
    {
      label: "Total Expenses",
      value: fmtCurr(expense),
      change: "+5.1%",
      dir: "down",
      color: "#f87171",
    },
    {
      label: "Savings Rate",
      value: savings + "%",
      change: "-2.3%",
      dir: "down",
      color: "#c084fc",
    },
  ];

  return (
    <div className="cards-grid">
      {cards.map((c, i) => (
        <div className="card" key={i}>
          <div className="card-accent" style={{ background: c.color }}></div>
          <div className="card-label">{c.label}</div>
          <div className="card-value" style={{ color: c.color }}>
            {c.value}
          </div>
          <div className={`card-change ${c.dir}`}>
            <span>{c.dir === "up" ? "↑" : "↓"}</span>
            <span>{c.change} vs last month</span>
          </div>
        </div>
      ))}
    </div>
  );
}
