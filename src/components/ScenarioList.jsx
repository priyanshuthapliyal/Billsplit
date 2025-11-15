import React from "react";

export default function ScenarioList({ scenarios, activeId, onSelect, onCreate, onDelete, onRename }) {
  return (
    <div className="card">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center", marginBottom:"16px"}}>
        <h3 style={{margin:0}}>Scenarios</h3>
        <button className="btn" onClick={onCreate}>+ New</button>
      </div>
      <div className="list" style={{marginTop:12}}>
        {scenarios.length === 0 && <div className="small" style={{textAlign:"center", padding:"20px"}}>No scenarios yet. Create one to get started!</div>}
        {scenarios.map(s => (
          <div 
            key={s.id} 
            className="participant" 
            style={{
              flexDirection: "column", 
              alignItems: "stretch",
              border: activeId === s.id ? "2px solid #2e7d32" : "2px solid #c8e6c9",
              backgroundColor: activeId === s.id ? "#e8f5e9" : "linear-gradient(135deg, #f1f8e9 0%, #ffffff 100%)"
            }}
          >
            <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"8px"}}>
              <div style={{fontWeight:700, fontSize:"16px", color:"#1b5e20"}}>{s.name}</div>
              {activeId === s.id && <span className="badge">Active</span>}
            </div>
            <div className="small" style={{marginBottom:"12px"}}>
              {s.participants?.length ?? 0} people • {s.expenses?.length ?? 0} expenses
            </div>
            <div style={{display:"flex", gap:8, flexWrap:"wrap"}}>
              <button 
                className="btn ghost" 
                onClick={() => onSelect(s.id)}
                style={{flex:"1", minWidth:"60px"}}
              >
                {activeId === s.id ? "Open" : "Open"}
              </button>
              <button 
                className="btn ghost" 
                onClick={() => {
                  const n = prompt("Rename scenario", s.name);
                  if (n) onRename(s.id, n);
                }}
                style={{flex:"1", minWidth:"60px"}}
              >
                Rename
              </button>
              <button 
                className="btn ghost" 
                onClick={() => {
                  if (confirm("Delete scenario? This cannot be undone.")) onDelete(s.id);
                }}
                style={{flex:"1", minWidth:"60px"}}
              >
                 Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
