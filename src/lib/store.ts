import { SUBJECTS, Subject } from "./data";

export const STATE_KEY = "mit_tracker_state";
export const NOTIFS_KEY = "mit_tracker_notifs";

export const getInitialState = (): Record<string, Subject> => {
  if (typeof window === "undefined") return SUBJECTS;
  try {
    const item = window.localStorage.getItem(STATE_KEY);
    return item ? JSON.parse(item) : SUBJECTS;
  } catch (error) {
    return SUBJECTS;
  }
};

export const saveState = (state: Record<string, Subject>) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STATE_KEY, JSON.stringify(state));
};

export const getNotifsPreference = (): boolean => {
  if (typeof window === "undefined") return false;
  try {
    const item = window.localStorage.getItem(NOTIFS_KEY);
    return item ? JSON.parse(item) : false;
  } catch (error) {
    return false;
  }
};

export const saveNotifsPreference = (enabled: boolean) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(NOTIFS_KEY, JSON.stringify(enabled));
};
