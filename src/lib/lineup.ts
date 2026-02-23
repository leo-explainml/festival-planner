import { Artist } from "./types";

// Mock Coachella 2026 lineup data
// Stages: Coachella Stage, Outdoor Theatre, Sahara, Mojave, Gobi, Sonora
export const lineup: Artist[] = [
  // === FRIDAY ===
  // Coachella Stage
  { id: "f-cs-1", name: "Kendrick Lamar", genre: "Hip-Hop", day: "friday", stage: "Coachella Stage", startTime: "22:30", endTime: "00:00" },
  { id: "f-cs-2", name: "Tame Impala", genre: "Psychedelic Rock", day: "friday", stage: "Coachella Stage", startTime: "20:00", endTime: "21:30" },
  { id: "f-cs-3", name: "Sabrina Carpenter", genre: "Pop", day: "friday", stage: "Coachella Stage", startTime: "18:00", endTime: "19:15" },
  { id: "f-cs-4", name: "Turnstile", genre: "Hardcore Punk", day: "friday", stage: "Coachella Stage", startTime: "16:15", endTime: "17:15" },
  { id: "f-cs-5", name: "Raye", genre: "R&B/Pop", day: "friday", stage: "Coachella Stage", startTime: "14:30", endTime: "15:30" },

  // Outdoor Theatre
  { id: "f-ot-1", name: "Justice", genre: "Electronic", day: "friday", stage: "Outdoor Theatre", startTime: "21:30", endTime: "23:00" },
  { id: "f-ot-2", name: "Clairo", genre: "Indie Pop", day: "friday", stage: "Outdoor Theatre", startTime: "19:30", endTime: "20:45" },
  { id: "f-ot-3", name: "Fontaines D.C.", genre: "Post-Punk", day: "friday", stage: "Outdoor Theatre", startTime: "17:30", endTime: "18:45" },
  { id: "f-ot-4", name: "Amyl and the Sniffers", genre: "Punk Rock", day: "friday", stage: "Outdoor Theatre", startTime: "15:45", endTime: "16:45" },

  // Sahara
  { id: "f-sa-1", name: "Dom Dolla", genre: "House", day: "friday", stage: "Sahara", startTime: "22:00", endTime: "23:30" },
  { id: "f-sa-2", name: "Knock2", genre: "EDM", day: "friday", stage: "Sahara", startTime: "20:15", endTime: "21:30" },
  { id: "f-sa-3", name: "JPEGMAFIA", genre: "Experimental Hip-Hop", day: "friday", stage: "Sahara", startTime: "18:15", endTime: "19:30" },
  { id: "f-sa-4", name: "Surf Mesa", genre: "Dance/Electronic", day: "friday", stage: "Sahara", startTime: "16:30", endTime: "17:30" },

  // Mojave
  { id: "f-mo-1", name: "Ethel Cain", genre: "Indie/Slowcore", day: "friday", stage: "Mojave", startTime: "21:00", endTime: "22:15" },
  { id: "f-mo-2", name: "Mk.gee", genre: "Indie Rock", day: "friday", stage: "Mojave", startTime: "19:00", endTime: "20:15" },
  { id: "f-mo-3", name: "bar italia", genre: "Indie Rock", day: "friday", stage: "Mojave", startTime: "17:00", endTime: "18:00" },

  // Gobi
  { id: "f-go-1", name: "Ravyn Lenae", genre: "R&B", day: "friday", stage: "Gobi", startTime: "20:30", endTime: "21:45" },
  { id: "f-go-2", name: "Mannequin Pussy", genre: "Punk Rock", day: "friday", stage: "Gobi", startTime: "18:30", endTime: "19:30" },
  { id: "f-go-3", name: "Fcukers", genre: "Punk", day: "friday", stage: "Gobi", startTime: "16:30", endTime: "17:30" },

  // === SATURDAY ===
  // Coachella Stage
  { id: "s-cs-1", name: "Tyler, the Creator", genre: "Hip-Hop/Rap", day: "saturday", stage: "Coachella Stage", startTime: "22:30", endTime: "00:00" },
  { id: "s-cs-2", name: "Charli XCX", genre: "Pop/Electronic", day: "saturday", stage: "Coachella Stage", startTime: "20:15", endTime: "21:30" },
  { id: "s-cs-3", name: "Beabadoobee", genre: "Indie Rock", day: "saturday", stage: "Coachella Stage", startTime: "18:00", endTime: "19:15" },
  { id: "s-cs-4", name: "Wallows", genre: "Indie Pop", day: "saturday", stage: "Coachella Stage", startTime: "16:00", endTime: "17:15" },
  { id: "s-cs-5", name: "The Marías", genre: "Psychedelic Pop", day: "saturday", stage: "Coachella Stage", startTime: "14:15", endTime: "15:15" },

  // Outdoor Theatre
  { id: "s-ot-1", name: "FKA twigs", genre: "Art Pop/Electronic", day: "saturday", stage: "Outdoor Theatre", startTime: "21:30", endTime: "23:00" },
  { id: "s-ot-2", name: "Jamie xx", genre: "Electronic", day: "saturday", stage: "Outdoor Theatre", startTime: "19:30", endTime: "20:45" },
  { id: "s-ot-3", name: "Blonde Redhead", genre: "Art Rock", day: "saturday", stage: "Outdoor Theatre", startTime: "17:30", endTime: "18:30" },
  { id: "s-ot-4", name: "Tinariwen", genre: "Desert Blues", day: "saturday", stage: "Outdoor Theatre", startTime: "15:30", endTime: "16:45" },

  // Sahara
  { id: "s-sa-1", name: "Disclosure", genre: "UK Garage/House", day: "saturday", stage: "Sahara", startTime: "22:00", endTime: "23:30" },
  { id: "s-sa-2", name: "RÜFÜS DU SOL", genre: "Electronic", day: "saturday", stage: "Sahara", startTime: "20:00", endTime: "21:15" },
  { id: "s-sa-3", name: "Arca", genre: "Experimental Electronic", day: "saturday", stage: "Sahara", startTime: "18:00", endTime: "19:15" },
  { id: "s-sa-4", name: "ANNA", genre: "Techno", day: "saturday", stage: "Sahara", startTime: "16:15", endTime: "17:15" },

  // Mojave
  { id: "s-mo-1", name: "Floating Points", genre: "Electronic/Jazz", day: "saturday", stage: "Mojave", startTime: "21:00", endTime: "22:15" },
  { id: "s-mo-2", name: "Waxahatchee", genre: "Indie Folk", day: "saturday", stage: "Mojave", startTime: "19:00", endTime: "20:15" },
  { id: "s-mo-3", name: "Mdou Moctar", genre: "Tuareg Rock", day: "saturday", stage: "Mojave", startTime: "17:00", endTime: "18:00" },

  // Gobi
  { id: "s-go-1", name: "Model/Actriz", genre: "Post-Punk", day: "saturday", stage: "Gobi", startTime: "20:30", endTime: "21:45" },
  { id: "s-go-2", name: "Magdalena Bay", genre: "Synth Pop", day: "saturday", stage: "Gobi", startTime: "18:30", endTime: "19:30" },
  { id: "s-go-3", name: "Chat Pile", genre: "Noise Rock", day: "saturday", stage: "Gobi", startTime: "16:30", endTime: "17:30" },

  // === SUNDAY ===
  // Coachella Stage
  { id: "u-cs-1", name: "Green Day", genre: "Punk Rock", day: "sunday", stage: "Coachella Stage", startTime: "22:00", endTime: "23:45" },
  { id: "u-cs-2", name: "Megan Thee Stallion", genre: "Hip-Hop", day: "sunday", stage: "Coachella Stage", startTime: "20:00", endTime: "21:15" },
  { id: "u-cs-3", name: "Chappell Roan", genre: "Pop", day: "sunday", stage: "Coachella Stage", startTime: "18:00", endTime: "19:15" },
  { id: "u-cs-4", name: "Remi Wolf", genre: "Indie Pop", day: "sunday", stage: "Coachella Stage", startTime: "16:00", endTime: "17:15" },
  { id: "u-cs-5", name: "Jean Dawson", genre: "Alternative", day: "sunday", stage: "Coachella Stage", startTime: "14:15", endTime: "15:15" },

  // Outdoor Theatre
  { id: "u-ot-1", name: "LISA", genre: "K-Pop", day: "sunday", stage: "Outdoor Theatre", startTime: "21:00", endTime: "22:15" },
  { id: "u-ot-2", name: "Caribou", genre: "Electronic/Indie", day: "sunday", stage: "Outdoor Theatre", startTime: "19:00", endTime: "20:15" },
  { id: "u-ot-3", name: "Vince Staples", genre: "Hip-Hop", day: "sunday", stage: "Outdoor Theatre", startTime: "17:15", endTime: "18:15" },
  { id: "u-ot-4", name: "Danny Brown", genre: "Hip-Hop", day: "sunday", stage: "Outdoor Theatre", startTime: "15:30", endTime: "16:30" },

  // Sahara
  { id: "u-sa-1", name: "BUNT.", genre: "Dance/Folk", day: "sunday", stage: "Sahara", startTime: "21:30", endTime: "23:00" },
  { id: "u-sa-2", name: "Kerri Chandler", genre: "House", day: "sunday", stage: "Sahara", startTime: "19:30", endTime: "21:00" },
  { id: "u-sa-3", name: "Fatboy Slim", genre: "Big Beat/House", day: "sunday", stage: "Sahara", startTime: "17:30", endTime: "19:00" },
  { id: "u-sa-4", name: "Barry Can't Swim", genre: "Electronic/Jazz", day: "sunday", stage: "Sahara", startTime: "15:45", endTime: "17:00" },

  // Mojave
  { id: "u-mo-1", name: "The Dare", genre: "Electronic Rock", day: "sunday", stage: "Mojave", startTime: "20:30", endTime: "21:45" },
  { id: "u-mo-2", name: "Horsegirl", genre: "Indie Rock", day: "sunday", stage: "Mojave", startTime: "18:30", endTime: "19:45" },
  { id: "u-mo-3", name: "Wednesday", genre: "Shoegaze/Country", day: "sunday", stage: "Mojave", startTime: "16:30", endTime: "17:30" },

  // Gobi
  { id: "u-go-1", name: "Saya Gray", genre: "Alternative", day: "sunday", stage: "Gobi", startTime: "20:00", endTime: "21:15" },
  { id: "u-go-2", name: "Nilüfer Yanya", genre: "Indie Rock", day: "sunday", stage: "Gobi", startTime: "18:00", endTime: "19:15" },
  { id: "u-go-3", name: "Geese", genre: "Rock", day: "sunday", stage: "Gobi", startTime: "16:00", endTime: "17:00" },
];

export const stages = [
  "Coachella Stage",
  "Outdoor Theatre",
  "Sahara",
  "Mojave",
  "Gobi",
  "Sonora",
] as const;

export const genres = Array.from(new Set(lineup.map((a) => a.genre))).sort();

export function getArtistsByDay(day: string): Artist[] {
  return lineup.filter((a) => a.day === day);
}

export function getArtistById(id: string): Artist | undefined {
  return lineup.find((a) => a.id === id);
}

export function hasTimeConflict(a: Artist, b: Artist): boolean {
  if (a.day !== b.day) return false;
  return a.startTime < b.endTime && b.startTime < a.endTime;
}
