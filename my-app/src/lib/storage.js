export const LS_KEY = "alternate_v3";

export const LS_DONE = "alternate_challenges_done";

export const LS_PTS = "alternate_points_v1";

export const loadHistory = () => {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY)) || [];
  } catch {
    return [];
  }
};

export const saveHistory = (l) => {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(l.slice(0, 40)));
  } catch {
    /* ignore */
  }
};

export const loadDone = () => {
  try {
    return JSON.parse(localStorage.getItem(LS_DONE)) || [];
  } catch {
    return [];
  }
};

export const saveDone = (d) => {
  try {
    localStorage.setItem(LS_DONE, JSON.stringify(d));
  } catch {
    /* ignore */
  }
};

export const loadPoints = () => {
  try {
    return JSON.parse(localStorage.getItem(LS_PTS)) || { total: 0, badges: [] };
  } catch {
    return { total: 0, badges: [] };
  }
};

export const savePoints = (p) => {
  try {
    localStorage.setItem(LS_PTS, JSON.stringify(p));
  } catch {
    /* ignore */
  }
};
