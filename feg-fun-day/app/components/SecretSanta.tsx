"use client";
import { useState } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { BUDGET_TEXT } from "../data/santa";

type State = { people: string[]; pairs: Record<string, string> | null };

// Sattolo's algorithm: one single cycle, so nobody can draw themselves.
function draw(people: string[]) {
  const a = [...people];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return Object.fromEntries(people.map((p, i) => [p, a[i]]));
}

export default function SecretSanta() {
  const [s, setS] = useLocalStorage<State>("fd-santa", { people: [], pairs: null });
  const [name, setName] = useState("");
  const [who, setWho] = useState("");
  const [shown, setShown] = useState<string | null>(null);

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    const n = name.trim();
    if (!n || s.people.some((p) => p.toLowerCase() === n.toLowerCase())) return;
    setS({ ...s, people: [...s.people, n], pairs: null });
    setName("");
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-mist rounded-3xl p-6">
        <h3 className="font-script text-3xl mb-3">1. Who is playing?</h3>
        <form onSubmit={add} className="flex gap-2 mb-3">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Add a name"
            className="flex-1 bg-white rounded-full outline-none focus:ring-1 focus:ring-maroon px-4 py-2 text-sm" />
          <button className="rounded-full bg-maroon text-white px-6 text-lg font-semibold cursor-pointer">Add</button>
        </form>
        <ul className="flex flex-wrap gap-2 mb-4">
          {s.people.map((p) => (
            <li key={p} className="bg-white rounded-full pl-3 pr-1 py-1 text-sm flex items-center gap-1">
              {p}
              <button aria-label={`Remove ${p}`} className="w-5 h-5 rounded-full hover:bg-white cursor-pointer"
                onClick={() => setS({ ...s, people: s.people.filter((x) => x !== p), pairs: null })}>×</button>
            </li>
          ))}
          {!s.people.length && <li className="text-sm text-gray-500">No one yet. Add at least 3 people.</li>}
        </ul>
        <p className="text-base mb-4">Gift budget: <b>{BUDGET_TEXT}</b></p>
        <button disabled={s.people.length < 3}
          onClick={() => { setS({ ...s, pairs: draw(s.people) }); setShown(null); setWho(""); }}
          className="rounded-full bg-maroon text-white text-lg font-semibold px-7 py-2 disabled:opacity-40 cursor-pointer">
          {s.pairs ? "Re-draw names" : "Draw names 🎲"}
        </button>
      </div>

      <div className="bg-mist rounded-3xl p-6">
        <h3 className="font-script text-3xl mb-3">2. Find out who you got</h3>
        {!s.pairs ? (
          <p className="text-sm text-gray-500">Draw the names first. Then each person picks their own name and peeks in private.</p>
        ) : (
          <>
            <select value={who} onChange={(e) => { setWho(e.target.value); setShown(null); }}
              className="bg-white rounded-full outline-none focus:ring-1 focus:ring-maroon px-4 py-2 text-sm w-full mb-3">
              <option value="">I am…</option>
              {s.people.map((p) => <option key={p}>{p}</option>)}
            </select>
            {who && shown === null && (
              <button onClick={() => setShown(s.pairs![who])}
                className="rounded-full bg-maroon text-white px-6 py-2 text-lg font-semibold cursor-pointer">
                Reveal my match 🤫
              </button>
            )}
            {shown && (
              <div className="rounded-xl bg-white p-5 text-center">
                <p className="text-sm">You are the Secret Santa for</p>
                <p className="font-script text-5xl text-maroon my-1">{shown}</p>
                <p className="text-sm mb-3">Spend {BUDGET_TEXT}. Keep it secret!</p>
                <button onClick={() => { setShown(null); setWho(""); }}
                  className="text-sm underline cursor-pointer">Hide</button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
