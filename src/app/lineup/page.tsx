"use client";

import { useSearchParams } from "next/navigation";
import { useState, useMemo, Suspense } from "react";
import { lineup, genres, stages } from "@/lib/lineup";
import { useStore } from "@/lib/store";
import { ArtistCard } from "@/components/artist-card";
import { Day } from "@/lib/types";

function LineupContent() {
  const searchParams = useSearchParams();
  const initialDay = (searchParams.get("day") as Day) || "friday";

  const [activeDay, setActiveDay] = useState<Day>(initialDay);
  const [search, setSearch] = useState("");
  const [genreFilter, setGenreFilter] = useState<string>("all");
  const [stageFilter, setStageFilter] = useState<string>("all");
  const [showMyPicks, setShowMyPicks] = useState(false);

  const { state } = useStore();

  const filteredArtists = useMemo(() => {
    return lineup.filter((a) => {
      if (a.day !== activeDay) return false;
      if (search && !a.name.toLowerCase().includes(search.toLowerCase()))
        return false;
      if (genreFilter !== "all" && a.genre !== genreFilter) return false;
      if (stageFilter !== "all" && a.stage !== stageFilter) return false;
      if (showMyPicks && !state.selectedArtists.includes(a.id)) return false;
      return true;
    });
  }, [activeDay, search, genreFilter, stageFilter, showMyPicks, state.selectedArtists]);

  // Group by stage and sort by time
  const grouped = useMemo(() => {
    const map = new Map<string, typeof filteredArtists>();
    for (const artist of filteredArtists) {
      const list = map.get(artist.stage) || [];
      list.push(artist);
      map.set(artist.stage, list);
    }
    // Sort artists within each stage by start time
    for (const [, artists] of map) {
      artists.sort((a, b) => a.startTime.localeCompare(b.startTime));
    }
    // Sort stages by order
    const stageOrder = stages as readonly string[];
    return Array.from(map.entries()).sort(
      (a, b) => stageOrder.indexOf(a[0]) - stageOrder.indexOf(b[0])
    );
  }, [filteredArtists]);

  const days: { key: Day; label: string; date: string }[] = [
    { key: "friday", label: "FRI", date: "Apr 10" },
    { key: "saturday", label: "SAT", date: "Apr 11" },
    { key: "sunday", label: "SUN", date: "Apr 12" },
  ];

  const myPicksCount = lineup.filter(
    (a) => a.day === activeDay && state.selectedArtists.includes(a.id)
  ).length;

  return (
    <div className="py-8">
      <div className="flex items-end justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Lineup</h1>
          <p className="text-foreground/50 text-sm mt-1">
            Tap artists to add them to your schedule
          </p>
        </div>
        <div className="text-sm text-foreground/50">
          {state.selectedArtists.length} artists selected
        </div>
      </div>

      {/* Day tabs */}
      <div className="flex gap-2 mb-6">
        {days.map((d) => (
          <button
            key={d.key}
            onClick={() => setActiveDay(d.key)}
            className={`flex-1 py-3 rounded-lg font-medium text-sm transition-colors ${
              activeDay === d.key
                ? "bg-accent text-black"
                : "bg-card border border-border text-foreground/70 hover:text-foreground"
            }`}
          >
            <div>{d.label}</div>
            <div className="text-xs opacity-70">{d.date}</div>
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <input
          type="text"
          placeholder="Search artists..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 min-w-[200px] bg-card border border-border rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-accent placeholder:text-foreground/30"
        />
        <select
          value={genreFilter}
          onChange={(e) => setGenreFilter(e.target.value)}
          className="bg-card border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent"
        >
          <option value="all">All Genres</option>
          {genres.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
        <select
          value={stageFilter}
          onChange={(e) => setStageFilter(e.target.value)}
          className="bg-card border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent"
        >
          <option value="all">All Stages</option>
          {stages.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <button
          onClick={() => setShowMyPicks(!showMyPicks)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            showMyPicks
              ? "bg-accent text-black"
              : "bg-card border border-border text-foreground/70 hover:text-foreground"
          }`}
        >
          My Picks ({myPicksCount})
        </button>
      </div>

      {/* Artist grid by stage */}
      {grouped.length === 0 ? (
        <div className="text-center py-16 text-foreground/40">
          No artists match your filters
        </div>
      ) : (
        <div className="space-y-8">
          {grouped.map(([stage, artists]) => (
            <div key={stage}>
              <h2 className="text-lg font-semibold mb-3 text-foreground/70">
                {stage}
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {artists.map((artist) => (
                  <ArtistCard key={artist.id} artist={artist} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function LineupPage() {
  return (
    <Suspense fallback={<div className="py-8 text-foreground/40">Loading lineup...</div>}>
      <LineupContent />
    </Suspense>
  );
}
