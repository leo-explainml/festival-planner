"use client";

import { Artist } from "@/lib/types";
import { useStore } from "@/lib/store";
import { hasTimeConflict, lineup } from "@/lib/lineup";

interface ArtistCardProps {
  artist: Artist;
  memberIndicators?: { name: string; color: string }[];
}

export function ArtistCard({ artist, memberIndicators }: ArtistCardProps) {
  const { state, dispatch } = useStore();
  const isSelected = state.selectedArtists.includes(artist.id);

  const conflicts = isSelected
    ? lineup.filter(
        (a) =>
          a.id !== artist.id &&
          state.selectedArtists.includes(a.id) &&
          hasTimeConflict(artist, a)
      )
    : [];

  return (
    <button
      onClick={() => dispatch({ type: "TOGGLE_ARTIST", artistId: artist.id })}
      className={`w-full text-left p-4 rounded-xl border transition-all ${
        isSelected
          ? "border-accent bg-accent/10 ring-1 ring-accent/30"
          : "border-border bg-card hover:bg-card-hover hover:border-border"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="font-semibold truncate">{artist.name}</div>
          <div className="text-sm text-foreground/50 mt-0.5">
            {artist.genre}
          </div>
        </div>
        <div
          className={`shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
            isSelected
              ? "border-accent bg-accent"
              : "border-foreground/30"
          }`}
        >
          {isSelected && (
            <svg
              className="w-3 h-3 text-black"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 mt-3 text-xs text-foreground/40">
        <span className="flex items-center gap-1">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {artist.startTime} – {artist.endTime}
        </span>
        <span className="flex items-center gap-1">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {artist.stage}
        </span>
      </div>

      {/* Member indicators */}
      {memberIndicators && memberIndicators.length > 0 && (
        <div className="flex items-center gap-1.5 mt-3">
          {memberIndicators.map((m) => (
            <span
              key={m.name}
              className="text-[10px] px-1.5 py-0.5 rounded-full font-medium"
              style={{ backgroundColor: m.color + "30", color: m.color }}
            >
              {m.name}
            </span>
          ))}
        </div>
      )}

      {/* Conflict warning */}
      {conflicts.length > 0 && (
        <div className="mt-3 text-xs text-amber-400 flex items-center gap-1">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4.5c-.77-.833-2.694-.833-3.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
          Conflicts with {conflicts.map((c) => c.name).join(", ")}
        </div>
      )}
    </button>
  );
}
