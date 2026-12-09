import { useState } from "react";
import { CandlestickChart } from "../components/CandlestickChart";

const markets = [
  { ticker: "^NDX", name: "Nasdaq 100", basis: "Kontantindex · indexpunkter" },
  { ticker: "SI=F", name: "Silver", basis: "Terminsproxy · USD/troy oz" },
  { ticker: "GC=F", name: "Guld", basis: "Terminsproxy · USD/troy oz" },
  { ticker: "HG=F", name: "Koppar", basis: "Terminsproxy · USD/lb" },
  { ticker: "BZ=F", name: "Brentolja", basis: "Terminsproxy · USD/fat" },
  { ticker: "CL=F", name: "WTI-olja", basis: "Terminsproxy · USD/fat" },
  { ticker: "NG=F", name: "Naturgas", basis: "Terminsproxy · USD/MMBtu" },
] as const;

export function CrossAsset() {
  const [selected, setSelected] = useState(0);
  const market = markets[selected]!;
  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-3xl font-bold tracking-tight">Index &amp; råvaror</h2>
        <p className="text-muted-foreground mt-1">AG Invest · separat marknadsresearch · WATCH</p>
      </header>
      <div className="rounded-lg border border-border bg-card p-4 text-sm">
        <p className="font-semibold">Ej validerad för handel</p>
        <p className="text-muted-foreground mt-1">Daglig Yahoo Finance-historik, inte verifierad realtid. Senaste stapeln kan vara pågående. Råvaror visas som terminsproxy, inte spot eller köpbar mini future. Kontraktsrullning, basrisk och sessionsdatum måste kontrolleras separat. Ingen automatisk signal, entry, stop eller order.</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
        {markets.map((m,i)=>(
          <button type="button" key={m.ticker} onClick={()=>setSelected(i)} aria-pressed={selected===i}
            className={`rounded-lg border p-3 text-left ${selected===i?"border-primary bg-primary/10":"border-border bg-card hover:bg-muted"}`}>
            <span className="block font-medium">{m.name}</span>
            <span className="block text-xs text-muted-foreground">{m.ticker}</span>
          </button>
        ))}
      </div>
      <section className="rounded-lg border border-border bg-card p-4">
        <h3 className="font-semibold text-lg">{market.name}</h3>
        <p className="text-sm text-muted-foreground mb-4">{market.basis} · dagsgraf · Yahoo Finance</p>
        <CandlestickChart key={market.ticker} ticker={market.ticker} height={440}/>
        <p className="text-xs text-muted-foreground mt-3">Volym kan saknas för index. RSI och Bollingerband är researchindikatorer, inte handelsbeslut.</p>
      </section>
      <a className="text-primary text-sm underline" href="https://github.com/alexgianni777-tech/edgeai/blob/main/ag-invest/CORE-DOCUMENT-v2.8-2026-12-09-MULTI-ASSET.md" target="_blank" rel="noreferrer">Marknadsmandat och valideringskrav</a>
    </div>
  );
}
