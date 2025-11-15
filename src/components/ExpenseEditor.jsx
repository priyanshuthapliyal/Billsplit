import React, { useState } from "react";

export default function ExpenseEditor({ participants, onAdd }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [payer, setPayer] = useState(participants[0]?.id || "");
  const [splitType, setSplitType] = useState("equal");
  const [shares, setShares] = useState({});

  React.useEffect(()=> {
    setPayer(participants[0]?.id || "");
    setShares({});
  }, [participants]);

  function handleSubmit() {
    if (participants.length === 0) return alert("Add participants first!");
    const a = Number(amount);
    if (!title.trim()) return alert("Please enter a title for the expense");
    if (!payer) return alert("Please select who paid");
    if (isNaN(a) || a <= 0) return alert("Please enter a valid amount");
    
    const expense = {
      id: crypto.randomUUID(),
      title: title.trim(),
      amount: a,
      payerId: payer,
      split: splitType === "equal" ? {type: "equal"} : {type: "shares", shares}
    };
    onAdd(expense);
    setTitle(""); 
    setAmount(""); 
    setSplitType("equal"); 
    setShares({});
  }

  if (participants.length === 0) {
    return (
      <div className="card">
        <h3>Add Expense</h3>
        <div className="small" style={{textAlign:"center", padding:"20px", color:"#558b2f"}}>
          Please add participants first before adding expenses.
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h3>Add Expense</h3>
      <div className="col">
        <div>
          <label className="small" style={{display:"block", marginBottom:"6px", fontWeight:600}}>
            Expense Title
          </label>
          <input 
            className="input" 
            placeholder="e.g., Dinner at restaurant" 
            value={title} 
            onChange={e=>setTitle(e.target.value)}
            style={{width:"100%"}}
          />
        </div>
        
        <div className="row">
          <div style={{flex:1}}>
            <label className="small" style={{display:"block", marginBottom:"6px", fontWeight:600}}>
              Amount (₹)
            </label>
            <input 
              className="input" 
              type="number"
              placeholder="0.00" 
              value={amount} 
              onChange={e=>setAmount(e.target.value)}
              style={{width:"100%"}}
            />
          </div>
          
          <div style={{flex:1}}>
            <label className="small" style={{display:"block", marginBottom:"6px", fontWeight:600}}>
              Who Paid?
            </label>
            <select className="input" value={payer} onChange={e=>setPayer(e.target.value)} style={{width:"100%"}}>
              <option value="">-- Select payer --</option>
              {participants.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>
          
          <div style={{flex:1}}>
            <label className="small" style={{display:"block", marginBottom:"6px", fontWeight:600}}>
              Split Method
            </label>
            <select className="input" value={splitType} onChange={e=>setSplitType(e.target.value)} style={{width:"100%"}}>
              <option value="equal">Split equally</option>
              <option value="shares"> Split by shares</option>
            </select>
          </div>
        </div>

        {splitType === "shares" && (
          <div style={{
            background:"#f1f8e9", 
            padding:"16px", 
            borderRadius:"8px", 
            border:"2px solid #c8e6c9"
          }}>
            <div className="small" style={{marginBottom:"12px", fontWeight:600}}>
               Enter shares for each participant (e.g., 1, 2, 3). The amount will be split proportionally.
            </div>
            <div className="list" style={{marginTop:8}}>
              {participants.map(p => (
                <div key={p.id} className="row">
                  <div style={{minWidth:140, fontWeight:600}}>{p.name}</div>
                  <input 
                    className="input" 
                    type="number"
                    value={shares[p.id] ?? ""} 
                    onChange={e=>{
                      const v = e.target.value;
                      setShares(prev => ({...prev, [p.id]: v}));
                    }} 
                    placeholder="Enter share (e.g., 1)"
                    style={{flex:1}}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{display:"flex",gap:8,marginTop:16}}>
          <button className="btn" onClick={handleSubmit} style={{flex:1, fontSize:"15px", padding:"12px"}}>
            Add Expense
          </button>
        </div>
      </div>
    </div>
  );
}
