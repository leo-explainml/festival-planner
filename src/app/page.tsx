"use client";

import Link from "next/link";
import { lineup } from "@/lib/lineup";
import { useStore } from "@/lib/store";

const dayInfo = {
  friday: { label: "Friday", date: "April 10" },
  saturday: { label: "Saturday", date: "April 11" },
  sunday: { label: "Sunday", date: "April 12" },
} as const;

export default function Home() {
  const { state } = useStore();

  const myPicks = state.selectedArtists.length;
  const totalArtists = lineup.length;

  return (
    <div className="py-12">
      {/* Hero */}
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">
          <span className="text-accent">Coachella</span> 2026
        </h1>
        <p className="text-foreground/60 text-lg md:text-xl max-w-lg mx-auto">
          Plan your weekend, pick your artists, coordinate with your crew.
        </p>
        <div className="mt-8 flex gap-4 justify-center">
          <Link
            href="/lineup"
            className="px-6 py-3 bg-accent text-black font-semibold rounded-lg hover:bg-accent-dim transition-colors"
          >
            Browse Lineup
          </Link>
          <Link
            href="/group"
            className="px-6 py-3 border border-border rounded-lg font-semibold hover:bg-card transition-colors"
          >
            Group Planning
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mb-16">
        <div className="bg-card rounded-xl p-6 text-center border border-border">
          <div className="text-3xl font-bold text-accent">{totalArtists}</div>
          <div className="text-sm text-foreground/50 mt-1">Artists</div>
        </div>
        <div className="bg-card rounded-xl p-6 text-center border border-border">
          <div className="text-3xl font-bold text-accent">3</div>
          <div className="text-sm text-foreground/50 mt-1">Days</div>
        </div>
        <div className="bg-card rounded-xl p-6 text-center border border-border">
          <div className="text-3xl font-bold text-accent">{myPicks}</div>
          <div className="text-sm text-foreground/50 mt-1">My Picks</div>
        </div>
      </div>

      {/* Day Cards */}
      <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {(["friday", "saturday", "sunday"] as const).map((day) => {
          const info = dayInfo[day];
          const artists = lineup.filter((a) => a.day === day);
          const headliner = artists.find((a) =>
            a.stage === "Coachella Stage" && a.startTime >= "22:00"
          );
          return (
            <Link
              key={day}
              href={`/lineup?day=${day}`}
              className="bg-card rounded-xl p-6 border border-border hover:border-accent/50 transition-colors group"
            >
              <div className="text-sm text-accent font-medium">
                {info.date}
              </div>
              <div className="text-2xl font-bold mt-1 group-hover:text-accent transition-colors">
                {info.label}
              </div>
              <div className="text-foreground/50 text-sm mt-3">
                {artists.length} artists
              </div>
              {headliner && (
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="text-xs text-foreground/40 uppercase tracking-wider">
                    Headliner
                  </div>
                  <div className="font-semibold mt-1">{headliner.name}</div>
                  <div className="text-sm text-foreground/50">
                    {headliner.genre}
                  </div>
                </div>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
