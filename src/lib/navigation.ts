const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// swaps only the URL, so the shown playlist changes without remounting the
// page (a normal route change would jump back up to the hero)
export function showPlaylist(path: string) {
  const url = `${BASE_PATH}${path}`;
  if (window.location.pathname + window.location.search !== url) {
    window.history.pushState(null, "", url);
  }
}

export function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ block: "start" });
}

export function goHome() {
  showPlaylist("/");
  window.scrollTo({ top: 0 });
}
