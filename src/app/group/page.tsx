"use client";

import { useState, useMemo } from "react";
import { useStore, memberColors } from "@/lib/store";
import { lineup, hasTimeConflict, getArtistById } from "@/lib/lineup";
import { ArtistCard } from "@/components/artist-card";
import { Artist, Day, Member } from "@/lib/types";

export default function GroupPage() {
  const { state, dispatch } = useStore();
  const [groupName, setGroupName] = useState("");
  const [newMemberName, setNewMemberName] = useState("");
  const [activeDay, setActiveDay] = useState<Day>("friday");
  const [editingMember, setEditingMember] = useState<string | null>(null);

  const group = state.group;

  // Compute overlaps: artists that 2+ members want to see
  const overlaps = useMemo(() => {
    if (!group || group.members.length < 2) return [];
    const allArtistIds = new Set(group.members.flatMap((m) => m.selectedArtists));
    return Array.from(allArtistIds)
      .map((id) => {
        const artist = getArtistById(id);
        if (!artist) return null;
        const interestedMembers = group.members.filter((m) =>
          m.selectedArtists.includes(id)
        );
        return { artist, members: interestedMembers };
      })
      .filter(
        (item): item is { artist: Artist; members: Member[] } =>
          item !== null && item.members.length >= 2
      )
      .sort((a, b) => b.members.length - a.members.length);
  }, [group]);

  // Compute conflicts between members
  const conflicts = useMemo(() => {
    if (!group) return [];
    const result: {
      member: Member;
      artistA: NonNullable<ReturnType<typeof getArtistById>>;
      artistB: NonNullable<ReturnType<typeof getArtistById>>;
    }[] = [];
    for (const member of group.members) {
      const artists = member.selectedArtists
        .map(getArtistById)
        .filter((a): a is NonNullable<typeof a> => a !== undefined);
      for (let i = 0; i < artists.length; i++) {
        for (let j = i + 1; j < artists.length; j++) {
          if (hasTimeConflict(artists[i], artists[j])) {
            result.push({ member, artistA: artists[i], artistB: artists[j] });
          }
        }
      }
    }
    return result;
  }, [group]);

  if (!group) {
    return (
      <div className="py-8 max-w-lg mx-auto">
        <h1 className="text-3xl font-bold mb-2">Group Planning</h1>
        <p className="text-foreground/50 mb-8">
          Create a group to coordinate with your friends. Everyone picks their
          artists and you can see where your schedules overlap.
        </p>

        <div className="bg-card border border-border rounded-xl p-6">
          <label className="block text-sm font-medium text-foreground/70 mb-2">
            Your name
          </label>
          <input
            type="text"
            value={state.myName}
            onChange={(e) => dispatch({ type: "SET_NAME", name: e.target.value })}
            placeholder="Enter your name"
            className="w-full bg-background border border-border rounded-lg px-4 py-2 text-sm mb-4 focus:outline-none focus:border-accent placeholder:text-foreground/30"
          />

          <label className="block text-sm font-medium text-foreground/70 mb-2">
            Group name
          </label>
          <input
            type="text"
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
            placeholder="e.g., Coachella Crew 2026"
            className="w-full bg-background border border-border rounded-lg px-4 py-2 text-sm mb-6 focus:outline-none focus:border-accent placeholder:text-foreground/30"
          />

          <button
            onClick={() => {
              if (groupName.trim()) {
                dispatch({ type: "CREATE_GROUP", name: groupName.trim() });
              }
            }}
            disabled={!groupName.trim()}
            className="w-full bg-accent text-black font-semibold py-3 rounded-lg hover:bg-accent-dim transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Create Group
          </button>
        </div>

        {state.selectedArtists.length > 0 && (
          <p className="text-sm text-foreground/40 mt-4 text-center">
            Your {state.selectedArtists.length} artist picks will be included in the group.
          </p>
        )}
      </div>
    );
  }

  const days: { key: Day; label: string }[] = [
    { key: "friday", label: "Friday" },
    { key: "saturday", label: "Saturday" },
    { key: "sunday", label: "Sunday" },
  ];

  // Artists for the active day that at least one member has selected
  const dayArtists = lineup.filter(
    (a) =>
      a.day === activeDay &&
      group.members.some((m) => m.selectedArtists.includes(a.id))
  );

  return (
    <div className="py-8">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">{group.name}</h1>
          <p className="text-foreground/50 text-sm mt-1">
            {group.members.length} member{group.members.length !== 1 && "s"}
          </p>
        </div>
      </div>

      {/* Members */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold mb-3">Members</h2>
        <div className="flex flex-wrap gap-3 mb-4">
          {group.members.map((member) => (
            <button
              key={member.id}
              onClick={() =>
                setEditingMember(editingMember === member.id ? null : member.id)
              }
              className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
                editingMember === member.id
                  ? "border-accent bg-accent/10"
                  : "border-border bg-card hover:bg-card-hover"
              }`}
            >
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: member.color }}
              />
              <span className="text-sm font-medium">{member.name}</span>
              <span className="text-xs text-foreground/40">
                {member.selectedArtists.length} picks
              </span>
            </button>
          ))}
        </div>

        {/* Add member form */}
        <div className="flex gap-2">
          <input
            type="text"
            value={newMemberName}
            onChange={(e) => setNewMemberName(e.target.value)}
            placeholder="Add a friend..."
            className="flex-1 bg-card border border-border rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-accent placeholder:text-foreground/30"
            onKeyDown={(e) => {
              if (e.key === "Enter" && newMemberName.trim()) {
                dispatch({
                  type: "ADD_MEMBER",
                  member: {
                    id: crypto.randomUUID(),
                    name: newMemberName.trim(),
                    color:
                      memberColors[group.members.length % memberColors.length],
                    selectedArtists: [],
                  },
                });
                setNewMemberName("");
              }
            }}
          />
          <button
            onClick={() => {
              if (newMemberName.trim()) {
                dispatch({
                  type: "ADD_MEMBER",
                  member: {
                    id: crypto.randomUUID(),
                    name: newMemberName.trim(),
                    color:
                      memberColors[group.members.length % memberColors.length],
                    selectedArtists: [],
                  },
                });
                setNewMemberName("");
              }
            }}
            disabled={!newMemberName.trim()}
            className="px-4 py-2 bg-accent text-black font-medium rounded-lg text-sm hover:bg-accent-dim transition-colors disabled:opacity-40"
          >
            Add
          </button>
        </div>
      </div>

      {/* Editing a member's picks */}
      {editingMember && editingMember !== state.myId && (
        <div className="mb-8 bg-card border border-accent/30 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">
              Editing picks for{" "}
              {group.members.find((m) => m.id === editingMember)?.name}
            </h2>
            <div className="flex gap-2">
              {editingMember !== state.myId && (
                <button
                  onClick={() => {
                    dispatch({ type: "REMOVE_MEMBER", memberId: editingMember });
                    setEditingMember(null);
                  }}
                  className="px-3 py-1.5 text-xs text-red-400 border border-red-400/30 rounded-lg hover:bg-red-400/10 transition-colors"
                >
                  Remove
                </button>
              )}
              <button
                onClick={() => setEditingMember(null)}
                className="px-3 py-1.5 text-xs border border-border rounded-lg hover:bg-card-hover transition-colors"
              >
                Done
              </button>
            </div>
          </div>

          {/* Day tabs for editing */}
          <div className="flex gap-2 mb-4">
            {days.map((d) => (
              <button
                key={d.key}
                onClick={() => setActiveDay(d.key)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeDay === d.key
                    ? "bg-accent text-black"
                    : "bg-background border border-border text-foreground/70"
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {lineup
              .filter((a) => a.day === activeDay)
              .sort((a, b) => a.startTime.localeCompare(b.startTime))
              .map((artist) => {
                const member = group.members.find(
                  (m) => m.id === editingMember
                );
                const isSelected = member?.selectedArtists.includes(artist.id);
                return (
                  <button
                    key={artist.id}
                    onClick={() =>
                      dispatch({
                        type: "TOGGLE_MEMBER_ARTIST",
                        memberId: editingMember,
                        artistId: artist.id,
                      })
                    }
                    className={`text-left p-3 rounded-lg border text-sm transition-all ${
                      isSelected
                        ? "border-accent bg-accent/10"
                        : "border-border bg-background hover:bg-card"
                    }`}
                  >
                    <div className="font-medium">{artist.name}</div>
                    <div className="text-xs text-foreground/40 mt-0.5">
                      {artist.startTime} – {artist.endTime} &middot;{" "}
                      {artist.stage}
                    </div>
                  </button>
                );
              })}
          </div>
        </div>
      )}

      {/* Overlaps Section */}
      {overlaps.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-3">
            Overlaps
            <span className="text-sm font-normal text-foreground/50 ml-2">
              Artists 2+ people want to see
            </span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {overlaps.map(({ artist, members }) => (
              <ArtistCard
                key={artist.id}
                artist={artist}
                memberIndicators={members.map((m) => ({
                  name: m.name,
                  color: m.color,
                }))}
              />
            ))}
          </div>
        </div>
      )}

      {/* Conflicts Section */}
      {conflicts.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-3 text-amber-400">
            Schedule Conflicts
          </h2>
          <div className="space-y-2">
            {conflicts.map((c, i) => (
              <div
                key={i}
                className="bg-card border border-amber-400/20 rounded-lg p-4 text-sm"
              >
                <span
                  className="font-medium"
                  style={{ color: c.member.color }}
                >
                  {c.member.name}
                </span>{" "}
                has a conflict:{" "}
                <span className="font-medium">{c.artistA.name}</span> (
                {c.artistA.startTime}–{c.artistA.endTime}) overlaps with{" "}
                <span className="font-medium">{c.artistB.name}</span> (
                {c.artistB.startTime}–{c.artistB.endTime})
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Day Schedule */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold mb-3">Group Schedule</h2>
        <div className="flex gap-2 mb-4">
          {days.map((d) => (
            <button
              key={d.key}
              onClick={() => setActiveDay(d.key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeDay === d.key
                  ? "bg-accent text-black"
                  : "bg-card border border-border text-foreground/70"
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>

        {dayArtists.length === 0 ? (
          <div className="text-center py-12 text-foreground/40">
            No one has picked artists for this day yet
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {dayArtists
              .sort((a, b) => a.startTime.localeCompare(b.startTime))
              .map((artist) => {
                const interestedMembers = group.members.filter((m) =>
                  m.selectedArtists.includes(artist.id)
                );
                return (
                  <ArtistCard
                    key={artist.id}
                    artist={artist}
                    memberIndicators={interestedMembers.map((m) => ({
                      name: m.name,
                      color: m.color,
                    }))}
                  />
                );
              })}
          </div>
        )}
      </div>
    </div>
  );
}
