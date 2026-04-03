import { useEffect, useState } from "react";
import BalanceChart from "./components/BalanceChart";
import SpendingDonut from "./components/SpendingDonut";
import { CATS } from "./data/categories";
import { fmtCurr } from "./utils/format";
import SummaryCards from "./components/SummaryCards";
import TransactionsPage from "./pages/TransactionsPage";
import InsightsPage from "./pages/InsightsPage";
import { SEED } from "./data/transactions";

export default function App() {
  const [txns, setTxns] = useState(() => {
    try {
      const s = localStorage.getItem("fintrack_txns");
      return s ? JSON.parse(s) : [...SEED];
    } catch {
      return SEED;
    }
  });

  const [role, setRole] = useState("admin");
  const [page, setPage] = useState("dashboard");

  useEffect(() => {
    localStorage.setItem("fintrack_txns", JSON.stringify(txns));
  }, [txns]);

  const toggleRole = () => setRole((r) => (r === "admin" ? "viewer" : "admin"));

  const pages = {
    dashboard: (
      <div>
        {/* Section title with proper top breathing room */}
        <div className="section-header">
          <div className="section-title">Dashboard</div>
          <span className={`role-badge ${role}`}>
            {role === "admin" ? "⚙ Admin" : "👁 Viewer"}
          </span>
        </div>

        <SummaryCards transactions={txns} />

        <div className="charts-row">
          <BalanceChart transactions={txns} />
          <SpendingDonut transactions={txns} />
        </div>

        <div className="section-header" style={{ marginTop: 8 }}>
          <div className="section-title" style={{ fontSize: 18 }}>
            Recent Transactions
          </div>
          <button className="sort-btn" onClick={() => setPage("transactions")}>
            View all →
          </button>
        </div>

        <div className="table-wrap">
          <table className="txn-table">
            <thead>
              <tr>
                <th>Transaction</th>
                <th>Category</th>
                <th>Date</th>
                <th style={{ textAlign: "right" }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {[...txns]
                .sort((a, b) => new Date(b.date) - new Date(a.date))
                .slice(0, 6)
                .map((tx) => {
                  const cat = CATS[tx.category] || CATS.Other;
                  return (
                    <tr key={tx.id}>
                      <td>
                        <div className="txn-info">
                          <div
                            className="txn-icon"
                            style={{ background: cat.bg }}
                          >
                            {cat.icon}
                          </div>
                          <div className="txn-name">{tx.name}</div>
                        </div>
                      </td>
                      <td>
                        <span
                          className="cat-badge"
                          style={{ background: cat.bg, color: cat.color }}
                        >
                          {tx.category}
                        </span>
                      </td>
                      <td style={{ color: "var(--text3)", fontSize: 12 }}>
                        {new Date(tx.date).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                        })}
                      </td>
                      <td style={{ textAlign: "right" }}>
                        <span
                          className={
                            tx.type === "income" ? "amt-income" : "amt-expense"
                          }
                        >
                          {tx.type === "income" ? "+" : "-"}
                          {fmtCurr(tx.amount)}
                        </span>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      </div>
    ),

    transactions: (
      <div>
        <div className="section-header">
          <div className="section-title">Transactions</div>
        </div>
        <TransactionsPage
          transactions={txns}
          setTransactions={setTxns}
          role={role}
        />
      </div>
    ),

    insights: (
      <div>
        <div className="section-header">
          <div className="section-title">Insights</div>
        </div>
        <InsightsPage transactions={txns} />
      </div>
    ),
  };

  return (
    <div className="app">
      {/* ── Role switcher bar ── */}
      <div className="role-switcher">
        <span className="role-mode-text">
          Current Mode: {role.toUpperCase()}
        </span>
        <button className="role-toggle-btn" onClick={toggleRole}>
          Switch to {role === "admin" ? "Viewer" : "Admin"}
        </button>
      </div>

      {/* ── Tab navigation ── */}
      <nav className="tab-nav">
        {[
          ["dashboard", "Dashboard"],
          ["transactions", "Transactions"],
          ["insights", "Insights"],
        ].map(([key, label]) => (
          <button
            key={key}
            className={`tab-btn${page === key ? " active" : ""}`}
            onClick={() => setPage(key)}
          >
            {label}
          </button>
        ))}
      </nav>

      {/* ── Page content ── */}
      <div className="content">{pages[page]}</div>
    </div>
  );
}
