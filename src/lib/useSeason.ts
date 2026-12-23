import { useSyncExternalStore } from "react";
import { getSeason, seasons, type Season } from "../data/seasons";

// The page is pre-rendered at build time, so the season has to be worked out
// in the visitor's browser, not on the build machine. On the server it's null.
//
// Want to preview a season on another day? Add ?season=christmas to the URL.

function readSeason(): Season | null {
  const preview = new URLSearchParams(window.location.search).get("season");
  if (preview === "none") return null;
  if (seasons.some((s) => s.id === preview)) return preview as Season;
  return getSeason(new Date());
}

const subscribe = () => () => {};

export function useSeason(): Season | null {
  return useSyncExternalStore(subscribe, readSeason, () => null);
}
