// Deal signals: what "is it really a deal" means on this board, and the
// small money helpers every view uses. A signal is a judgement about the
// evidence in data.js, not a marketing label.

export const SIGNALS = {
  "new-low": {
    label: "New low",
    short: "Lowest price tracked",
    rank: 3,
    blurb: "The cheapest this product has been — buy it now if you want it.",
  },
  strong: {
    label: "Strong price",
    short: "A real cut",
    rank: 2,
    blurb: "A genuine saving worth acting on, just not the lowest ever.",
  },
  routine: {
    label: "Routine sale",
    short: "Real cut, no rush",
    rank: 1,
    blurb: "The discount is real, but this price comes back often. No rush.",
  },
};

export function signalOf(deal) {
  return SIGNALS[deal.signal] ?? SIGNALS.routine;
}

export function saveAmount(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

export function percentOff(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function usd(n) {
  return `$${Number(n).toLocaleString("en-US", {
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

export function checkedLabel(iso) {
  const d = new Date(iso);
  return (
    d.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      timeZone: "UTC",
    }) + " UTC"
  );
}

// Board totals for the stat strip: deals, new lows, dollars saved in all.
export function boardStats(deals) {
  const totalSave = deals.reduce((sum, d) => sum + (d.was - d.price), 0);
  return {
    count: deals.length,
    newLows: deals.filter((d) => d.signal === "new-low").length,
    totalSave: Math.round(totalSave),
    bestPercent: Math.max(...deals.map(percentOff)),
  };
}
