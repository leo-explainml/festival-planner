export interface Artist {
  id: string;
  name: string;
  genre: string;
  day: "friday" | "saturday" | "sunday";
  stage: string;
  startTime: string; // "HH:MM" in 24h format
  endTime: string;
  imageUrl?: string;
}

export interface Group {
  id: string;
  name: string;
  members: Member[];
}

export interface Member {
  id: string;
  name: string;
  color: string;
  selectedArtists: string[]; // artist IDs
}

export type Day = "friday" | "saturday" | "sunday";
