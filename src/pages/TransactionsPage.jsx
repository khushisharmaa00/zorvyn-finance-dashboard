import { useMemo, useState } from "react";
import TransactionModal from "../components/TransactionModal";
import { CATS } from "../data/categories";
import { fmtCurr } from "../utils/format";

export default function TransactionsPage({
  transactions,
  setTransactions,
  role,
}) {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCat, setFilterCat] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const [sortDir, setSortDir] = useState("desc");
  const [showModal, setShowModal] = useState(false);
  const [editTx, setEditTx] = useState(null);

  const sorted = useMemo(() => {
    let r = [...transactions];
    if (search)
      r = r.filter(
        (t) =>
          t.name.toLowerCase().includes(search.toLowerCase()) ||
          t.category.toLowerCase().includes(search.toLowerCase()),
      );
    if (filterType !== "all") r = r.filter((t) => t.type === filterType);
    if (filterCat !== "all") r = r.filter((t) => t.category === filterCat);

    r.sort((a, b) => {
      let diff = 0;
      if (sortBy === "date") diff = new Date(b.date) - new Date(a.date);
      else if (sortBy === "amount") diff = b.amount - a.amount;
      else if (sortBy === "name") diff = a.name.localeCompare(b.name);
      return sortDir === "asc" ? -diff : diff;
    });
    return r;
  }, [transactions, search, filterType, filterCat, sortBy, sortDir]);

  const delTx = (id) =>
    setTransactions((prev) => prev.filter((t) => t.id !== id));

  const saveTx = (tx) => {
    if (editTx) {
      setTransactions((prev) => prev.map((t) => (t.id === tx.id ? tx : t)));
    } else {
      setTransactions((prev) => [tx, ...prev]);
    }
    setEditTx(null);
  };

  const toggleSort = (col) => {
    if (sortBy === col) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortBy(col);
      setSortDir("desc");
    }
  };

  return (
    <div>
      <div className="section-header">
        <div className="section-title">
          All Transactions{" "}
          <span
            style={{ color: "var(--text3)", fontWeight: 400, fontSize: 12 }}
          >
            ({sorted.length})
          </span>
        </div>
        {role === "admin" && (
          <button
            className="add-btn"
            onClick={() => {
              setEditTx(null);
              setShowModal(true);
            }}
          >
            + Add Transaction
          </button>
        )}
      </div>

      <div className="filter-row">
        <div className="search-box" style={{ width: 200 }}>
          <svg
            width="13"
            height="13"
            viewBox="0 0 16 16"
            fill="none"
            stroke="var(--text3)"
            strokeWidth="1.8"
          >
            <circle cx="7" cy="7" r="5" />
            <path d="M11 11l3 3" />
          </svg>
          <input
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          className="filter-select"
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select
          className="filter-select"
          value={filterCat}
          onChange={(e) => setFilterCat(e.target.value)}
        >
          <option value="all">All Categories</option>
          {Object.keys(CATS).map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <button
          className={`sort-btn${sortBy === "date" ? " active" : ""}`}
          onClick={() => toggleSort("date")}
        >
          Date {sortBy === "date" ? (sortDir === "asc" ? "↑" : "↓") : ""}
        </button>
        <button
          className={`sort-btn${sortBy === "amount" ? " active" : ""}`}
          onClick={() => toggleSort("amount")}
        >
          Amount {sortBy === "amount" ? (sortDir === "asc" ? "↑" : "↓") : ""}
        </button>
      </div>

      <div className="table-wrap">
        {sorted.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <div style={{ color: "var(--text2)", fontWeight: 500 }}>
              No transactions found
            </div>
          </div>
        ) : (
          <table className="txn-table">
            <thead>
              <tr>
                <th>Transaction</th>
                <th>Category</th>
                <th>Date</th>
                <th style={{ textAlign: "right" }}>Amount</th>
                {role === "admin" && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {sorted.map((tx) => {
                const cat = CATS[tx.category] || CATS.Other;
                return (
                  <tr key={tx.id}>
                    <td>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                        }}
                      >
                        <div
                          className="txn-icon"
                          style={{
                            background: cat.bg,
                            padding: "8px",
                            borderRadius: "8px",
                            fontSize: "18px",
                          }}
                        >
                          {cat.icon}
                        </div>
                        <div>
                          <div
                            className="txn-name"
                            style={{
                              fontWeight: "500",
                              color: "var(--text-h)",
                            }}
                          >
                            {tx.name}
                          </div>
                        </div>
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
                      {new Date(tx.date).toLocaleDateString("en-IN")}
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
                    {role === "admin" && (
                      <td>
                        <div
                          style={{
                            display: "flex",
                            gap: 6,
                            justifyContent: "flex-end",
                          }}
                        >
                          <button
                            className="edit-del-btn"
                            onClick={() => {
                              setEditTx(tx);
                              setShowModal(true);
                            }}
                          >
                            ✎
                          </button>
                          <button
                            className="del-btn"
                            onClick={() => delTx(tx.id)}
                          >
                            ✕
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
      {showModal && (
        <TransactionModal
          onClose={() => {
            setShowModal(false);
            setEditTx(null);
          }}
          onSave={saveTx}
          editTx={editTx}
        />
      )}
    </div>
  );
}
