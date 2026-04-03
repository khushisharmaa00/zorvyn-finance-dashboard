import { useEffect, useRef } from "react";
import Chart from "chart.js/auto"; // Standard import for Vite
import { fmtCurr } from "../utils/format";

export default function BalanceChart({ transactions }) {
  const ref = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    if (chartRef.current) chartRef.current.destroy();

    const months = ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"];

    const getMonthlySum = (monthStr, type) =>
      transactions
        .filter((t) => t.type === type && t.date.startsWith(monthStr))
        .reduce((s, t) => s + t.amount, 0);

    const income = [
      95000,
      110000,
      98000,
      91000,
      101000,
      getMonthlySum("2024-03", "income"),
    ];
    const expense = [
      62000,
      71000,
      58000,
      52000,
      60000,
      getMonthlySum("2024-03", "expense"),
    ];

    chartRef.current = new Chart(ref.current, {
      type: "bar",
      data: {
        labels: months,
        datasets: [
          {
            label: "Income",
            data: income,
            backgroundColor: "rgba(74,222,128,0.75)",
            borderRadius: 5,
            barPercentage: 0.4,
          },
          {
            label: "Expenses",
            data: expense,
            backgroundColor: "rgba(248,113,113,0.75)",
            borderRadius: 5,
            barPercentage: 0.4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: { label: (ctx) => fmtCurr(ctx.raw) },
          },
        },
        scales: {
          y: {
            ticks: { callback: (v) => "₹" + Math.round(v / 1000) + "K" },
          },
        },
      },
    });

    return () => chartRef.current?.destroy();
  }, [transactions]);

  return (
    <div className="chart-card">
      <div className="chart-header">
        <div>
          <div className="chart-title">Income vs Expenses</div>
          <div className="chart-sub">6-month overview</div>
        </div>
      </div>
      <div className="chart-canvas-wrap" style={{ height: "220px" }}>
        <canvas ref={ref}></canvas>
      </div>
    </div>
  );
}
