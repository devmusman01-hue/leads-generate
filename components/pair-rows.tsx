"use client";

import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export type Pair = { id: number; a: string; b: string };

export function PairRows({
  rows,
  setRows,
  names,
  placeholders,
  suggestions,
}: {
  rows: Pair[];
  setRows: (r: Pair[]) => void;
  names: [string, string];
  placeholders: [string, string];
  suggestions?: string[];
}) {
  const nextId = () => (rows.at(-1)?.id ?? 0) + 1;
  const add = (a = "") => setRows([...rows, { id: nextId(), a, b: "" }]);
  return (
    <div className="space-y-2">
      {rows.map((r) => (
        <div key={r.id} className="flex gap-2">
          <Input name={names[0]} defaultValue={r.a} placeholder={placeholders[0]} className="w-2/5" />
          <Input name={names[1]} defaultValue={r.b} placeholder={placeholders[1]} />
          <Button type="button" variant="ghost" size="icon" onClick={() => setRows(rows.filter((x) => x.id !== r.id))} aria-label="Remove"><X size={14} /></Button>
        </div>
      ))}
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="glass" size="sm" onClick={() => add()}><Plus size={14} /> Add row</Button>
        {suggestions?.map((s) => (
          <button key={s} type="button" onClick={() => add(s)} className="cursor-pointer rounded-full border border-white/10 px-3 py-1 text-xs text-muted transition-colors hover:bg-white/10 hover:text-foreground">+ {s}</button>
        ))}
      </div>
    </div>
  );
}
