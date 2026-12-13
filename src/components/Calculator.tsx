"use client";

import { useState } from "react";
import { BOOK_PRICES, PAGE_OPTIONS, RUN_OPTIONS, formatAmd } from "@/lib/prices";

type Labels = {
  pages: string; run: string; binding: string; bindings: string[]; bindNote: string;
  perCopy: string; total: string; summary: string; book: string; copies: string;
};

function Options<T extends string | number>({ label, values, value, onChange }: {
  label: string; values: readonly T[]; value: T; onChange: (v: T) => void;
}) {
  return (
    <fieldset className="opts">
      <legend>{label}</legend>
      <div className="opts-row">
        {values.map((v) => (
          <button key={String(v)} type="button" aria-pressed={v === value}
            className={v === value ? "opt on" : "opt"} onClick={() => onChange(v)}>
            {v}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function Calculator({ t, full = false, children }: {
  t: Labels; full?: boolean; children?: React.ReactNode;
}) {
  const [pages, setPages] = useState<number>(200);
  const [run, setRun] = useState<number>(300);
  const [binding, setBinding] = useState<string>(t.bindings[0]);
  const per = BOOK_PRICES[pages][run];
  const priced = binding === t.bindings[0];

  return (
    <div className={full ? "calc calc-full" : "calc"}>
      <div className="calc-inputs">
        <Options label={t.pages} values={PAGE_OPTIONS} value={pages} onChange={setPages} />
        <Options label={t.run} values={RUN_OPTIONS} value={run} onChange={setRun} />
        {full && <Options label={t.binding} values={t.bindings} value={binding} onChange={setBinding} />}
        {full && <p className="note">{t.bindNote}</p>}
        {full && children}
      </div>
      <div className={full ? "calc-sum dark" : "calc-sum"} aria-live="polite">
        {full && <div className="kicker">{t.summary}</div>}
        {full && <p className="muted">{t.book} · {pages} · {run} {t.copies} · {binding}</p>}
        <div>
          <div className="muted small">{t.perCopy}</div>
          <div className="price">{priced ? `${formatAmd(per)} ֏` : "—"}</div>
        </div>
        <div>
          <div className="muted small">{t.total}</div>
          <div className="price accent">{priced ? `${formatAmd(per * run)} ֏` : "—"}</div>
        </div>
      </div>
    </div>
  );
}
