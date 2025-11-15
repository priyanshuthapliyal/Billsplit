import React from "react";
import { computeBalances, round2 } from "../utils/calculations";

export default function Summary({ participants, expenses, onRemoveExpense }) {
  const balances = computeBalances(participants, expenses);
  // prepare settle suggestions
  const creditors = [];
  const debtors = [];
  Object.entries(balances).forEach(([id, bal]) => {
    const v = round2(bal);
    if (v > 0.009) creditors.push({id, amount: v});
    else if (v < -0.009) debtors.push({id, amount: -v}); // amount owed
  });
  // simple greedy settle
  const tx = [];
  let cIdx = 0, dIdx = 0;
  while (cIdx < creditors.length && dIdx < debtors.length) {
    const c = creditors[cIdx];
    const d = debtors[dIdx];
    const pay = Math.min(c.amount, d.amount);
    tx.push({ from: d.id, to: c.id, amount: round2(pay) });
    c.amount = round2(c.amount - pay);
    d.amount = round2(d.amount - pay);
    if (Math.abs(c.amount) < 0.01) cIdx++;
    if (Math.abs(d.amount) < 0.01) dIdx++;
  }

  function personName(id) {
    return participants.find(p => p.id === id)?.name ?? id;
  }

  return (
    <div className="card">
      <h3> Summary</h3>
      
      <h4 style={{marginTop:16, marginBottom:12}}>Current Balances</h4>
      <div className="list" style={{marginTop:8}}>
        {participants.length === 0 && (
          <div className="small" style={{textAlign:"center", padding:"20px"}}>
            No participants to show balances for.
          </div>
        )}
        {participants.map(p => {
          const bal = round2(balances[p.id] || 0);
          return (
            <div key={p.id} className="participant" style={{
              borderLeft: bal >= 0 ? "4px solid #2e7d32" : "4px solid #d32f2f"
            }}>
              <div style={{display:"flex", alignItems:"center", gap:"12px"}}>
                <div style={{
                  width:"32px", 
                  height:"32px", 
                  borderRadius:"50%", 
                  background: bal >= 0 ? "linear-gradient(135deg, #4caf50 0%, #2e7d32 100%)" : "linear-gradient(135deg, #ef5350 0%, #d32f2f 100%)",
                  color:"white",
                  display:"flex",
                  alignItems:"center",
                  justifyContent:"center",
                  fontWeight:"bold",
                  fontSize:"14px"
                }}>
                  {p.name.charAt(0).toUpperCase()}
                </div>
                <div style={{fontWeight:600, fontSize:"15px"}}>{p.name}</div>
              </div>
              <div className={bal >= 0 ? "balance-positive" : "balance-negative"} style={{fontSize:"15px"}}>
                {bal >= 0 ? `Should receive ₹${Math.abs(bal).toFixed(2)}` : `Owes ₹${Math.abs(bal).toFixed(2)}`}
              </div>
            </div>
          );
        })}
      </div>

      <h4 style={{marginTop:20, marginBottom:12}}>Suggested Settlements</h4>
      <div className="list" style={{marginTop:8}}>
        {tx.length === 0 && (
          <div className="small" style={{textAlign:"center", padding:"20px", background:"#e8f5e9", borderRadius:"8px"}}>
            🎉 All settled! No payments needed.
          </div>
        )}
        {tx.map((t,i)=>(
          <div key={i} className="participant" style={{
            background:"linear-gradient(135deg, #fff8e1 0%, #ffffff 100%)",
            border:"2px solid #ffd54f"
          }}>
            <div style={{display:"flex", alignItems:"center", gap:"8px"}}>
              <span style={{fontSize:"20px"}}></span>
              <span style={{fontWeight:600}}>{personName(t.from)}</span>
              <span style={{color:"#f57c00"}}>→</span>
              <span style={{fontWeight:600}}>{personName(t.to)}</span>
            </div>
            <div style={{fontWeight:700, fontSize:"16px", color:"#f57c00"}}>
              ₹{t.amount.toFixed(2)}
            </div>
          </div>
        ))}
      </div>

      <h4 style={{marginTop:20, marginBottom:12}}> All Expenses</h4>
      <div className="list" style={{marginTop:8}}>
        {expenses.length === 0 && (
          <div className="small" style={{textAlign:"center", padding:"20px"}}>
            No expenses yet. Add your first expense above!
          </div>
        )}
        {expenses.slice().reverse().map(e => (
          <div key={e.id} className="expense">
            <div style={{display:"flex",justifyContent:"space-between", alignItems:"start", gap:"16px"}}>
              <div style={{flex:1}}>
                <div style={{display:"flex", alignItems:"center", gap:"8px", marginBottom:"6px"}}>
                  <span style={{fontSize:"18px"}}></span>
                  <strong style={{fontSize:"16px", color:"#1b5e20"}}>{e.title}</strong>
                </div>
                <div className="small" style={{marginBottom:"4px"}}>
                  Paid by <strong>{personName(e.payerId)}</strong>
                </div>
                <div className="small">
                  {e.split?.type === "equal" ? "Split equally" : "Split by shares"}
                </div>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={{fontSize:"18px", fontWeight:"700", color:"#2e7d32", marginBottom:"8px"}}>
                  ₹{Number(e.amount).toFixed(2)}
                </div>
                <button 
                  className="btn ghost" 
                  onClick={()=>onRemoveExpense(e.id)}
                  style={{fontSize:"13px", padding:"6px 12px"}}
                >
                   Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
