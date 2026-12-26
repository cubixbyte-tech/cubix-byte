"use client";

import { useState } from "react";
import { Button } from "@/components/ui";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Diamond, Flag, UserRound } from "lucide-react";

const tokens = [3, 8];
const exit = 11;
const directions = [
  { label: "Up", dx: 0, dy: -1, Icon: ArrowUp },
  { label: "Left", dx: -1, dy: 0, Icon: ArrowLeft },
  { label: "Down", dx: 0, dy: 1, Icon: ArrowDown },
  { label: "Right", dx: 1, dy: 0, Icon: ArrowRight },
];

export function GameLoop() {
  const [position, setPosition] = useState(0);
  const [collected, setCollected] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [message, setMessage] = useState("Collect both crystals, then reach the exit.");
  const won = position === exit && collected.length === tokens.length;
  function move(dx: number, dy: number) {
    if (won) return;
    const x = position % 4 + dx;
    const y = Math.floor(position / 4) + dy;
    if (x < 0 || x > 3 || y < 0 || y > 2) { setMessage("Edge of the board. Choose another direction."); return; }
    const next = y * 4 + x;
    const nextCollected = tokens.includes(next) && !collected.includes(next) ? [...collected, next] : collected;
    setPosition(next); setCollected(nextCollected); setMoves(moves + 1);
    setMessage(next === exit ? nextCollected.length === tokens.length ? "Exit reached. You completed the loop!" : "Exit locked until both crystals are collected." : nextCollected.length > collected.length ? "Crystal collected." : "Explore the board.");
  }
  function reset() { setPosition(0); setCollected([]); setMoves(0); setMessage("Collect both crystals, then reach the exit."); }
  return <section id="capabilities" className="grid scroll-mt-28 items-center gap-8 rounded-xl bg-surface-inverse p-5 text-ivory sm:p-10 lg:grid-cols-[1fr_1.1fr]" data-surface="inverse">
    <div><p className="typography-label text-jade">Playable concept · original mini-game</p><h2 className="typography-h2 mt-3">A core loop in your hands.</h2><p className="mt-4 text-mineral">Move, collect, unlock. This simple mechanic demonstrates readable goals, player feedback and a clear win condition before any larger investment in art or production.</p><p className="mt-4 text-sm text-mineral">The board has 4 columns and 3 rows. Crystals are at row 1, column 4 and row 3, column 1. The exit is at row 3, column 4.</p><p className="mt-5 text-sm text-mineral">This is an illustrative prototype, not a client game or a full engine build.</p></div>
    <div className="rounded-xl border border-mineral/30 bg-forest p-4 sm:p-6">
      <div className="mb-4 flex justify-between gap-3 text-sm"><span>Crystals: {collected.length}/2</span><span>Moves: {moves}</span></div>
      <div className="grid grid-cols-4 gap-2" aria-hidden="true">{Array.from({length: 12}, (_, i) => <div key={i} className={"relative grid aspect-square place-items-center rounded-lg border " + (i === position ? "border-jade bg-jade/20" : "border-mineral/20 bg-deep-forest")} >{i === position ? <UserRound className="size-6 text-ivory sm:size-8" /> : tokens.includes(i) && !collected.includes(i) ? <Diamond className="size-6 fill-jade text-jade sm:size-8" /> : i === exit ? <Flag className="size-6 text-mineral" /> : null}</div>)}</div>
      <p className="mt-4 min-h-14 text-sm text-mineral" role="status">Row {Math.floor(position / 4) + 1}, column {position % 4 + 1}. {collected.length} of 2 crystals. {message}</p>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">{directions.map(({ label, dx, dy, Icon }) => <Button key={label} variant="light" size="small" aria-label={"Move " + label.toLowerCase()} aria-disabled={won} onClick={() => move(dx, dy)}><Icon size={16} aria-hidden />{label}</Button>)}</div>
      <Button variant="quiet" className="mt-3 text-ivory hover:bg-forest" onClick={reset}>Restart</Button>
    </div>
  </section>;
}
