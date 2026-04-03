import { useEffect, useRef } from "react";
import Chart from "chart.js/auto";
import { CATS } from "../data/categories";
import { fmtK } from "../utils/format";

export default function SpendingDonut({ transactions }) {
  const ref = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    if (chartRef.current) chartRef.current.destroy();

    const expenses = transactions.filter((t) => t.type === "expense");
    const bycat = {};
    expenses.forEach((t) => {
      bycat[t.category] = (bycat[t.category] || 0) + t.amount;
    });

    const sorted = Object.entries(bycat)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);
    const colors = sorted.map(([cat]) => CATS[cat]?.color || "#94a3b8");

    chartRef.current = new Chart(ref.current, {
      type: "doughnut",
      data: {
        labels: sorted.map((s) => s[0]),
        datasets: [
          {
            data: sorted.map((s) => s[1]),
            backgroundColor: colors,
            borderColor: "#151820",
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "72%",
        plugins: { legend: { display: false } },
      },
    });
    return () => chartRef.current?.destroy();
  }, [transactions]);

  const sortedList = Object.entries(
    transactions
      .filter((t) => t.type === "expense")
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {}),
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <div className="chart-card">
      <div className="chart-header">
        <div className="chart-title">Spending Breakdown</div>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr auto",
          gap: 16,
          alignItems: "center",
        }}
      >
        <div style={{ height: "180px" }}>
          <canvas ref={ref}></canvas>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {sortedList.map(([cat, amt]) => (
            <div
              key={cat}
              style={{ display: "flex", alignItems: "center", gap: 8 }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 2,
                  background: CATS[cat]?.color,
                }}
              ></span>
              <div style={{ fontSize: 11 }}>
                {cat} ({fmtK(amt)})
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
