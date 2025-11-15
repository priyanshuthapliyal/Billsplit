import React, { useEffect, useState } from "react";
import ScenarioList from "./components/ScenarioList";
import ParticipantEditor from "./components/ParticipantEditor";
import ExpenseEditor from "./components/ExpenseEditor";
import Summary from "./components/Summary";
import { loadAll, saveAll } from "./utils/storage";

function emptyScenario(name = "New scenario") {
  return {
    id: crypto.randomUUID(),
    name,
    participants: [],
    expenses: []
  };
}

export default function App() {
  const [data, setData] = useState(() => {
    const saved = loadAll();
    if (saved && saved.scenarios) return saved;
    return {
      scenarios: [emptyScenario("Restaurant bill")],
      activeScenarioId: null
    };
  });

  useEffect(() => {
    saveAll(data);
  }, [data]);

  useEffect(() => {
    if (!data.activeScenarioId && data.scenarios.length > 0) {
      setData(d => ({ ...d, activeScenarioId: d.scenarios[0].id }));
    }
  }, []);

  function updateScenario(id, patch) {
    setData(d => ({
      ...d,
      scenarios: d.scenarios.map(s =>
        s.id === id ? { ...s, ...patch } : s
      )
    }));
  }

  function addScenario() {
    const s = emptyScenario(`Scenario ${data.scenarios.length + 1}`);
    setData(d => ({
      ...d,
      scenarios: [...d.scenarios, s],
      activeScenarioId: s.id
    }));
  }

  function deleteScenario(id) {
    setData(d => {
      const scenarios = d.scenarios.filter(s => s.id !== id);
      const newActive =
        d.activeScenarioId === id
          ? scenarios[0]?.id ?? null
          : d.activeScenarioId;

      return {
        ...d,
        scenarios,
        activeScenarioId: newActive
      };
    });
  }

  function renameScenario(id, name) {
    updateScenario(id, { name });
  }

  function selectScenario(id) {
    setData(d => ({ ...d, activeScenarioId: id }));
  }

  const active = data.scenarios.find(s => s.id === data.activeScenarioId);

  function addParticipant(name) {
    const p = { id: crypto.randomUUID(), name };
    updateScenario(active.id, {
      participants: [...active.participants, p]
    });
  }

  function removeParticipant(pid) {
    const nextExpenses = active.expenses.map(e => {
      if (e.split?.type === "shares") {
        const newShares = { ...e.split.shares };
        delete newShares[pid];
        return { ...e, split: { ...e.split, shares: newShares } };
      }
      return e;
    });

    updateScenario(active.id, {
      participants: active.participants.filter(p => p.id !== pid),
      expenses: nextExpenses
    });
  }

  function addExpense(expense) {
    updateScenario(active.id, {
      expenses: [...active.expenses, expense]
    });
  }

  function removeExpense(eid) {
    updateScenario(active.id, {
      expenses: active.expenses.filter(e => e.id !== eid)
    });
  }

  return (
    <div className="container">
      <div style={{
        textAlign:"center",
        marginBottom:"2rem",
        padding:"2rem",
        background:"linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)",
        borderRadius:"16px",
        boxShadow:"0 4px 6px rgba(46, 125, 50, 0.1)"
      }}>
        <h1 style={{
          display:"flex",
          alignItems:"center",
          justifyContent:"center",
          gap:"16px",
          margin:0
        }}>
          <span style={{fontSize:"3rem"}}></span>
          <span>Billit</span>
        </h1>
        <p style={{
          color:"#558b2f",
          fontSize:"1.1rem",
          margin:"0.5rem 0 0 0",
          fontWeight:500
        }}>
          Split expenses easily with friends and family
        </p>
      </div>
      
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "340px 1fr",
          gap: 20,
          alignItems: "start"
        }}
      >
        <div>
          <ScenarioList
            scenarios={data.scenarios}
            activeId={data.activeScenarioId}
            onCreate={addScenario}
            onSelect={selectScenario}
            onDelete={deleteScenario}
            onRename={renameScenario}
          />
        </div>

        <div>
          {!active && (
            <div className="card" style={{
              textAlign:"center",
              padding:"4rem 2rem",
              background:"linear-gradient(135deg, #f1f8e9 0%, #ffffff 100%)"
            }}>
              <div style={{fontSize:"4rem", marginBottom:"1rem"}}>📋</div>
              <h3 style={{color:"#1b5e20", marginBottom:"0.5rem"}}>No Scenario Selected</h3>
              <p className="small">Select an existing scenario or create a new one to get started!</p>
            </div>
          )}

          {active && (
            <>
              <div className="card" style={{
                background:"linear-gradient(135deg, #e8f5e9 0%, #ffffff 100%)",
                borderLeft:"4px solid #2e7d32"
              }}>
                <h2 style={{margin:0, marginBottom:"8px"}}>{active.name}</h2>
                <div className="small">
                   {active.participants.length} participants • {active.expenses.length} expenses
                </div>
              </div>

              <ParticipantEditor
                participants={active.participants}
                onAdd={addParticipant}
                onRemove={removeParticipant}
              />

              <ExpenseEditor
                participants={active.participants}
                onAdd={addExpense}
              />

              <Summary
                participants={active.participants}
                expenses={active.expenses}
                onRemoveExpense={removeExpense}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
