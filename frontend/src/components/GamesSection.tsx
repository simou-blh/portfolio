"use client";
import { useState } from "react";
import Section from "@/components/Section";
import { favouriteGame, inRotation, wantToPlay, gamesILike, type Game } from "@/data/games";

function GameCard({ g, star = false }: { g: Game; star?: boolean }) {
  const [failed, setFailed] = useState(false);
  const src =
    g.cover ??
    (g.steamId
      ? `https://cdn.cloudflare.steamstatic.com/steam/apps/${g.steamId}/library_600x900.jpg`
      : undefined);
  return (
    <div className="w-[104px] shrink-0 sm:w-[118px]" title={g.title}>
      <div
        className={`relative aspect-[2/3] overflow-hidden rounded-lg border bg-gradient-to-br from-white/10 to-white/[0.02] transition duration-200 hover:-translate-y-1 hover:border-white/40 ${
          star ? "border-mint" : "border-white/10"
        }`}
      >
        {src && !failed ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={g.title} loading="lazy" onError={() => setFailed(true)} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center p-2 text-center text-[0.72rem] font-bold opacity-90">{g.title}</div>
        )}
      </div>
      <p className="mt-2 line-clamp-2 text-[0.78rem] font-semibold leading-tight opacity-85">{g.title}</p>
    </div>
  );
}

function Row({ title, hint, games, star = false }: { title: string; hint?: string; games: Game[]; star?: boolean }) {
  return (
    <div>
      <div className="mb-3 flex items-baseline gap-3">
        <h4 className="text-[1.05rem] font-extrabold text-mint">{title}</h4>
        {hint && <span className="text-[0.85rem] opacity-60">{hint}</span>}
      </div>
      <div className="flex flex-wrap gap-4">
        {games.map((g) => (
          <GameCard key={g.title} g={g} star={star} />
        ))}
      </div>
    </div>
  );
}

export default function GamesSection() {
  return (
    <Section id="games" label="Games" title="Game collection.">
      <div className="flex flex-col gap-8">
        <Row title="Favourite" games={[favouriteGame]} star />
        <Row title="In rotation" hint="playing now" games={inRotation} />
        <Row title="Want to play" games={wantToPlay} />
        <Row title="Games I like" games={gamesILike} />
      </div>
    </Section>
  );
}