"use client";

import { Zap } from "lucide-react";

const headlines = [
  "Prefeitura anuncia R$ 8 milhões para pavimentação de bairros",
  "PM prende quadrilha de tráfico no Jardim Santana",
  "Juruá FC avança à semifinal da Copa do Amazonas",
  "Chuvas causam alagamentos em 8 bairros da cidade",
  "Hospital Regional recebe tomógrafo de última geração",
  "Vale do Juruá cresce 12% no primeiro trimestre",
];

export function BreakingTicker() {
  return (
    <div className="bg-primary text-primary-foreground overflow-hidden">
      <div className="flex items-stretch h-9">
        <div className="flex items-center gap-1.5 px-3 bg-primary-foreground/10 shrink-0 z-10">
          <Zap className="w-3.5 h-3.5 fill-current" />
          <span className="text-[11px] font-black uppercase tracking-widest whitespace-nowrap">
            Últimas
          </span>
        </div>
        <div className="flex-1 overflow-hidden relative flex items-center">
          <div className="ticker-track text-xs font-medium leading-none">
            {[...headlines, ...headlines].map((h, i) => (
              <span key={i} className="inline-block px-8">
                <span className="opacity-60 mr-2">◆</span>
                {h}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
