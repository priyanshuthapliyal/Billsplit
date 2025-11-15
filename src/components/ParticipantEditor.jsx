import React, { useState } from "react";

export default function ParticipantEditor({ participants, onAdd, onRemove }) {
  const [name, setName] = useState("");
  
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAdd();
    }
  };
  
  const handleAdd = () => {
    const n = name.trim();
    if (!n) return alert("Please enter a name");
    onAdd(n);
    setName("");
  };
  
  return (
    <div className="card">
      <h3>Participants</h3>
      <div className="row" style={{marginTop:8}}>
        <input 
          className="input" 
          value={name} 
          onChange={e=>setName(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Enter participant name"
          style={{flex:1}}
        />
        <button className="btn" onClick={handleAdd}>
          ➕ Add
        </button>
      </div>
      <div className="list" style={{marginTop:16}}>
        {participants.length === 0 && (
          <div className="small" style={{textAlign:"center", padding:"20px"}}>
            No participants yet. Add people who will share the expenses.
          </div>
        )}
        {participants.map((p, index) => (
          <div key={p.id} className="participant">
            <div style={{display:"flex", alignItems:"center", gap:"12px"}}>
              <div style={{
                width:"32px", 
                height:"32px", 
                borderRadius:"50%", 
                background:"linear-gradient(135deg, #4caf50 0%, #2e7d32 100%)",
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
            <div style={{display:"flex",gap:8}}>
              <button className="btn ghost" onClick={()=>onRemove(p.id)}>
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

