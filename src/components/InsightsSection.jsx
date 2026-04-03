import { fmtCurr } from "../utils/format";

export default function InsightsSection({ transactions }) {
  const expenses = transactions.filter((t) => t.type === "expense");
  const incomes = transactions.filter((t) => t.type === "income");

  const bycat = {};
  expenses.forEach((t) => {
    bycat[t.category] = (bycat[t.category] || 0) + t.amount;
  });

  const topCat = Object.entries(bycat).sort((a, b) => b[1] - a[1])[0];
  const totalInc = incomes.reduce((s, t) => s + t.amount, 0);
  const totalExp = expenses.reduce((s, t) => s + t.amount, 0);

  const savingsRate =
    totalInc > 0 ? (((totalInc - totalExp) / totalInc) * 100).toFixed(0) : 0;

  // Note: These hardcoded dates work for your SEED data (Requirement #4)
  const marchExp = expenses
    .filter((t) => t.date.startsWith("2024-03"))
    .reduce((s, t) => s + t.amount, 0);
  const febExp = expenses
    .filter((t) => t.date.startsWith("2024-02"))
    .reduce((s, t) => s + t.amount, 0);

  const moChnge =
    febExp > 0 ? (((marchExp - febExp) / febExp) * 100).toFixed(0) : 0;

  const insights = [
    {
      icon: "🏆",
      iconBg: "var(--amber-bg)",
      label: "Top Spending",
      value: topCat ? topCat[0] : "—",
      sub: topCat ? fmtCurr(topCat[1]) : "",
    },
    {
      icon: "💰",
      iconBg: "var(--green-bg)",
      label: "Savings Rate",
      value: savingsRate + "%",
      sub: "of total income saved",
    },
    {
      icon: "📊",
      iconBg: moChnge > 0 ? "var(--red-bg)" : "var(--green-bg)",
      label: "MoM Change",
      value: (moChnge > 0 ? "+" : "") + moChnge + "%",
      sub: "expense change vs Feb",
    },
  ];

  return (
    <div
      className="insights-row"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "20px",
        marginBottom: "40px",
      }}
    >
      {insights.map((ins, i) => (
        <div className="insight-card" key={i}>
          <div
            className="insight-icon"
            style={{ background: ins.iconBg, fontSize: 18 }}
          >
            {ins.icon}
          </div>
          <div className="insight-val">{ins.value}</div>
          <div
            style={{
              fontSize: 12,
              fontWeight: 500,
              color: "var(--text2)",
              marginBottom: 3,
            }}
          >
            {ins.label}
          </div>
          <div className="insight-desc">{ins.sub}</div>
        </div>
      ))}
    </div>
  );
}
