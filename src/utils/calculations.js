/**
 * participants: [{id, name}]
 * expenses: [{id, title, amount (number), payerId, split: {type: "equal"|"shares", shares: {participantId: number}}}]
 *
 * returns {balances: {participantId: number}, transactions: [{from,to,amount}] (optional)}
 */

// helper: round to 2 decimals
export const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

export function computeBalances(participants, expenses) {
  const balances = {};
  participants.forEach(p => balances[p.id] = 0);

  for (const e of expenses) {
    const amount = Number(e.amount) || 0;
    if (amount === 0) continue;

    // payer pays +amount
    balances[e.payerId] = round2((balances[e.payerId] || 0) + amount);

    // determine shares
    if (!e.split || e.split.type === "equal") {
      const n = participants.length;
      const share = round2(amount / n);
      participants.forEach(p => {
        balances[p.id] = round2((balances[p.id] || 0) - share);
      });
      // fix rounding difference by adjusting payer
      const totalDistributed = round2(share * participants.length);
      const diff = round2(amount - totalDistributed);
      if (diff !== 0) balances[e.payerId] = round2(balances[e.payerId] + diff);
    } else if (e.split.type === "shares") {
      const shares = e.split.shares || {};
      let totalShares = 0;
      participants.forEach(p => totalShares += Number(shares[p.id] || 0));
      if (totalShares === 0) {
        // fallback to equal
        const n = participants.length;
        const share = round2(amount / n);
        participants.forEach(p => {
          balances[p.id] = round2((balances[p.id] || 0) - share);
        });
      } else {
        participants.forEach(p => {
          const s = Number(shares[p.id] || 0);
          const share = round2((s / totalShares) * amount);
          balances[p.id] = round2((balances[p.id] || 0) - share);
        });
        // rounding fix: compute distributed and adjust payer
        let distributed = 0;
        participants.forEach(p => {
          const s = Number(shares[p.id] || 0);
          distributed = round2(distributed + round2((s / totalShares) * amount));
        });
        const diff = round2(amount - distributed);
        if (diff !== 0) balances[e.payerId] = round2(balances[e.payerId] + diff);
      }
    }
  }

  return balances;
}
