import React, { useEffect, useRef } from "react";
import Chart from "chart.js/auto";
import InsightsSection from "../components/InsightsSection";
import { CATS } from "../data/categories";
import { fmtCurr } from "../utils/format";

// CHANGE: Add 'export default' before the function name
export default function InsightsPage({ transactions }) {
  const ref = useRef(null);
  const chartRef = useRef(null);

  const expenses = transactions.filter((t) => t.type === "expense");
  const bycat = {};

  expenses.forEach((t) => {
    bycat[t.category] = (bycat[t.category] || 0) + t.amount;
  });

  const sorted = Object.entries(bycat).sort((a, b) => b[1] - a[1]);
  const total = sorted.reduce((s, [, v]) => s + v, 0);

  useEffect(() => {
    if (!ref.current) return;
    if (chartRef.current) chartRef.current.destroy();

    const months = ["Jan", "Feb", "Mar"];
    const data = months.map((_, i) => {
      const m = ["2024-01", "2024-02", "2024-03"][i];
      return transactions
        .filter((t) => t.type === "expense" && t.date.startsWith(m))
        .reduce((s, t) => s + t.amount, 0);
    });

    chartRef.current = new Chart(ref.current, {
      type: "line",
      data: {
        labels: months,
        datasets: [
          {
            label: "Expenses",
            data,
            borderColor: "#f87171",
            backgroundColor: "rgba(248,113,113,0.1)",
            borderWidth: 2,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: "#f87171",
            pointRadius: 4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "#1c2030",
            titleColor: "#9ba3c4",
            bodyColor: "#e8eaf2",
            borderColor: "#2a2f45",
            borderWidth: 1,
            callbacks: {
              label: (ctx) => "Expenses: " + fmtCurr(ctx.raw),
            },
          },
        },
        scales: {
          x: {
            grid: { color: "rgba(255,255,255,0.04)" },
            ticks: { color: "#5c6484" },
          },
          y: {
            grid: { color: "rgba(255,255,255,0.04)" },
            ticks: {
              color: "#5c6484",
              callback: (v) => "₹" + Math.round(v / 1000) + "K",
            },
            border: { dash: [4, 4] },
          },
        },
      },
    });

    return () => {
      if (chartRef.current) chartRef.current.destroy();
    };
  }, [transactions]);

  return (
    <div>
      <div className="section-header" style={{ marginBottom: 20 }}>
        <div className="section-title">Financial Insights</div>
      </div>

      <InsightsSection transactions={transactions} />

      <div className="insights-charts-row">
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <div className="chart-title">Monthly Expense Trend</div>
              <div className="chart-sub">Jan – Mar 2024</div>
            </div>
          </div>

          <div style={{ height: 200, position: "relative" }}>
            <canvas ref={ref}></canvas>
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <div className="chart-title">Category Breakdown</div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 10,
              marginTop: 4,
            }}
          >
            {sorted.map(([cat, amt]) => {
              const pct = total > 0 ? ((amt / total) * 100).toFixed(1) : 0;
              const c = CATS[cat];

              return (
                <div key={cat}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: 4,
                      fontSize: 12,
                    }}
                  >
                    <span
                      style={{
                        color: "var(--text2)",
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        minWidth: 0,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      <span style={{ fontSize: 14, flexShrink: 0 }}>
                        {c?.icon}
                      </span>
                      {cat}
                    </span>
                    <span
                      style={{
                        color: "var(--text)",
                        fontWeight: 500,
                        flexShrink: 0,
                        marginLeft: 8,
                      }}
                    >
                      {pct}%
                    </span>
                  </div>
                  <div
                    style={{
                      height: 4,
                      background: "var(--bg3)",
                      borderRadius: 2,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: pct + "%",
                        background: c?.color || "#94a3b8",
                        borderRadius: 2,
                        transition: "width 0.5s ease",
                      }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
