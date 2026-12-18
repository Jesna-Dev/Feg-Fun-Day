"use client";
import { useCallback, useEffect, useState } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { allMembers, teamOf, teams } from "../data/teams";

const SAMPLE_WISHES: Wish[] = [
  { id: "s1", name: "Jolly Elf", text: "A cozy, snowy Christmas with everyone I love!", createdAt: 0 },
  { id: "s2", name: "Rudolph", text: "Lots of carrots, bright lights and no traffic on the sleigh route.", createdAt: 0 },
  { id: "s3", name: "Frosty", text: "May the new year be as bright as a snowman's smile.", createdAt: 0 },
  { id: "s4", name: "Mrs. Claus", text: "Warm cookies, warm hugs and a whole lot of laughter.", createdAt: 0 },
  { id: "s5", name: "Holly", text: "Peace, health and happiness for every team member.", createdAt: 0 },
  { id: "s6", name: "Jingle", text: "A Christmas full of music, carols and silly games!", createdAt: 0 },
  { id: "s7", name: "Buddy", text: "I just like smiling. Smiling's my favourite!", createdAt: 0 },
  { id: "s8", name: "Santa's Helper", text: "May every Secret Santa gift put a big smile on someone's face.", createdAt: 0 },
];
const MIN_ITEMS = 8; // samples fill the strip until there are this many real wishes

type Wish = { id: string; name: string; text: string; createdAt: number };

export default function Wishes() {
  const [wishes, setWishes] = useState<Wish[] | null>(null);
  const [tokens, setTokens] = useLocalStorage<Record<string, string>>("fd-wish-tokens", {});
  const [name, setName] = useLocalStorage("fd-wish-name", "");
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState("All");

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/wishes", { cache: "no-store" });
      if (!res.ok) throw new Error();
      setWishes(await res.json());
      setError("");
    } catch {
      setError("Couldn't load wishes. Retrying…");
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
    const id = setInterval(load, 5000); // pick up other people's wishes
    return () => clearInterval(id);
  }, [load]);

  const post = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim() || busy) return;
    setBusy(true);
    try {
      const res = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, text }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setTokens((t) => ({ ...t, [data.wish.id]: data.token }));
      setWishes((w) => [data.wish, ...(w ?? [])]);
      setText("");
      setError("");
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : "Couldn't post your wish.");
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id: string) => {
    const res = await fetch(`/api/wishes?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: { "x-wish-token": tokens[id] },
    });
    if (res.ok || res.status === 404) {
      setWishes((w) => (w ?? []).filter((x) => x.id !== id));
      setTokens((t) => {
        const { [id]: _gone, ...rest } = t;
        return rest;
      });
    }
  };

  const real = (wishes ?? []).filter((w) => filter === "All" || teamOf(w.name) === filter);
  // real wishes first; samples only top the strip up (and only on the "All" tab)
  const items = filter === "All" ? [...real, ...SAMPLE_WISHES.slice(0, Math.max(0, MIN_ITEMS - real.length))] : real;
  const chips = ["All", ...teams.map((t) => t.name)];

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8">
      {/* 1. Display: the team's wishes */}
      <div>
        <h3 className="font-script text-4xl text-center">Wishes from our teams</h3>
        <div className="flex flex-wrap justify-center gap-2 mt-4 mb-6">
          {chips.map((c) => (
            <button key={c} onClick={() => setFilter(c)}
              className={`rounded-full px-4 py-1 text-base cursor-pointer transition-colors ${filter === c ? "bg-maroon text-white" : "bg-mist hover:bg-[#d8d8d8]"}`}>
              {c}
            </button>
          ))}
        </div>
        {error && <p className="text-center text-base text-maroon mb-4" role="alert">{error}</p>}
        {wishes === null && !error && <p className="text-center text-base text-gray-500">Loading wishes…</p>}
        {wishes !== null && real.length === 0 && filter !== "All" && (
          <p className="text-center text-base text-gray-500">No wishes from {filter} yet.</p>
        )}
        {wishes !== null && real.length === 0 && filter === "All" && (
          <p className="text-center text-sm text-gray-500 mb-4">These are sample wishes. Add yours below and it will appear here!</p>
        )}

        {items.length > 0 && (
          <div className="marquee -mx-5 sm:-mx-14 lg:-mx-24">
            <div className="marquee-track flex gap-5 w-max py-4" style={{ animationDuration: `${Math.max(30, items.length * 7)}s` }}>
              {[0, 1].map((copy) =>
                items.map((w) => {
                  const team = teamOf(w.name);
                  const sample = w.id.startsWith("s");
                  return (
                    <div key={`${copy}-${w.id}`} aria-hidden={copy === 1} className="w-80 shrink-0 bg-mist rounded-3xl p-5 relative">
                      {tokens[w.id] && copy === 0 && (
                        <button aria-label="Delete your wish" onClick={() => remove(w.id)}
                          className="absolute top-2 right-4 text-gray-400 hover:text-maroon cursor-pointer">×</button>
                      )}
                      <p className="text-base break-words">&ldquo;{w.text}&rdquo;</p>
                      <div className="flex items-center justify-between gap-2 mt-3">
                        <p className="font-script text-3xl text-maroon">— {w.name}</p>
                        {team && <span className="text-xs rounded-full bg-white px-3 py-0.5 shrink-0">{team}</span>}
                        {sample && <span className="text-xs rounded-full bg-white/70 px-3 py-0.5 shrink-0 text-black/60">Sample</span>}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>

      {/* 2. Entry: add your wish */}
      <form onSubmit={post} className="bg-mist rounded-3xl p-6 sm:p-8">
        <h3 className="font-script text-4xl mb-1">Add your wish</h3>
        <p className="text-base mb-5">Pick your name from the team list (or type it), then write your Christmas wish.</p>
        <div className="grid gap-3 md:grid-cols-[260px_1fr_auto]">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" maxLength={40} list="team-members"
            className="bg-white rounded-full outline-none focus:ring-1 focus:ring-maroon px-5 py-2.5 text-base" />
          <datalist id="team-members">{allMembers.map((m) => <option key={m} value={m} />)}</datalist>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Your Christmas wish…" maxLength={200}
            className="bg-white rounded-full outline-none focus:ring-1 focus:ring-maroon px-5 py-2.5 text-base" />
          <button disabled={busy || !name.trim() || !text.trim()} className="rounded-full bg-maroon text-white px-7 py-2 text-lg font-semibold cursor-pointer disabled:opacity-50">
            {busy ? "Pinning…" : "Pin wish ⭐"}
          </button>
        </div>
        {name.trim() && teamOf(name) && <p className="text-sm mt-3">Posting as <b>{name.trim()}</b> · {teamOf(name)}</p>}
      </form>
    </div>
  );
}
