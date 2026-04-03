export const fmtCurr = (v) => "₹" + Math.abs(v).toLocaleString("en-IN");

export const fmtK = (v) =>
  Math.abs(v) >= 1000
    ? "₹" + (Math.abs(v) / 1000).toFixed(1) + "K"
    : "₹" + Math.abs(v);
