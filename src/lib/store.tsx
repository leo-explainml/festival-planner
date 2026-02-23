"use client";

import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  ReactNode,
} from "react";
import { Group, Member } from "./types";

interface State {
  myName: string;
  myId: string;
  selectedArtists: string[];
  group: Group | null;
  loaded: boolean;
}

type Action =
  | { type: "LOAD"; state: Omit<State, "loaded"> }
  | { type: "SET_NAME"; name: string }
  | { type: "TOGGLE_ARTIST"; artistId: string }
  | { type: "CREATE_GROUP"; name: string }
  | { type: "ADD_MEMBER"; member: Member }
  | { type: "REMOVE_MEMBER"; memberId: string }
  | { type: "TOGGLE_MEMBER_ARTIST"; memberId: string; artistId: string };

const initialState: State = {
  myName: "",
  myId: "me",
  selectedArtists: [],
  group: null,
  loaded: false,
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "LOAD":
      return { ...action.state, loaded: true };
    case "SET_NAME":
      return { ...state, myName: action.name };
    case "TOGGLE_ARTIST": {
      const has = state.selectedArtists.includes(action.artistId);
      const selectedArtists = has
        ? state.selectedArtists.filter((id) => id !== action.artistId)
        : [...state.selectedArtists, action.artistId];
      // Also update in group if exists
      let group = state.group;
      if (group) {
        group = {
          ...group,
          members: group.members.map((m) =>
            m.id === state.myId ? { ...m, selectedArtists } : m
          ),
        };
      }
      return { ...state, selectedArtists, group };
    }
    case "CREATE_GROUP": {
      const me: Member = {
        id: state.myId,
        name: state.myName || "Me",
        color: memberColors[0],
        selectedArtists: state.selectedArtists,
      };
      return {
        ...state,
        group: { id: crypto.randomUUID(), name: action.name, members: [me] },
      };
    }
    case "ADD_MEMBER": {
      if (!state.group) return state;
      return {
        ...state,
        group: {
          ...state.group,
          members: [...state.group.members, action.member],
        },
      };
    }
    case "REMOVE_MEMBER": {
      if (!state.group) return state;
      return {
        ...state,
        group: {
          ...state.group,
          members: state.group.members.filter((m) => m.id !== action.memberId),
        },
      };
    }
    case "TOGGLE_MEMBER_ARTIST": {
      if (!state.group) return state;
      return {
        ...state,
        group: {
          ...state.group,
          members: state.group.members.map((m) => {
            if (m.id !== action.memberId) return m;
            const has = m.selectedArtists.includes(action.artistId);
            return {
              ...m,
              selectedArtists: has
                ? m.selectedArtists.filter((id) => id !== action.artistId)
                : [...m.selectedArtists, action.artistId],
            };
          }),
        },
      };
    }
    default:
      return state;
  }
}

export const memberColors = [
  "#F97316", // orange
  "#8B5CF6", // violet
  "#06B6D4", // cyan
  "#EC4899", // pink
  "#10B981", // emerald
  "#F59E0B", // amber
  "#6366F1", // indigo
  "#EF4444", // red
];

const StoreContext = createContext<{
  state: State;
  dispatch: React.Dispatch<Action>;
}>({ state: initialState, dispatch: () => {} });

const STORAGE_KEY = "festival-planner-state";

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        dispatch({ type: "LOAD", state: JSON.parse(saved) });
      } else {
        dispatch({ type: "LOAD", state: initialState });
      }
    } catch {
      dispatch({ type: "LOAD", state: initialState });
    }
  }, []);

  // Persist to localStorage on change
  useEffect(() => {
    if (!state.loaded) return;
    const { loaded: _, ...rest } = state;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rest));
  }, [state]);

  return (
    <StoreContext.Provider value={{ state, dispatch }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}
