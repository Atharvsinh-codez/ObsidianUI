const RELOADED_AT = "obsidianui:chunk-reload";
const RELOAD_COOLDOWN = 60_000;

/** True when a script file could not be fetched: a deploy replaced it while the tab was open, or the network dropped. */
export function isMissingChunk(error: unknown) {
  if (!(error instanceof Error)) return false;
  return error.name === "ChunkLoadError" || /failed to load chunk|loading chunk .+ failed|dynamically imported module/i.test(error.message);
}

/** Reloads to pick up the current build. Skips when it just did, so a file that stays missing cannot cause a loop. */
export function reloadForMissingChunk(error: unknown, reload = () => window.location.reload()) {
  if (!isMissingChunk(error)) return false;
  try {
    const last = Number(sessionStorage.getItem(RELOADED_AT));
    if (last && Date.now() - last < RELOAD_COOLDOWN) return false;
    sessionStorage.setItem(RELOADED_AT, String(Date.now()));
  } catch {
    return false;
  }
  reload();
  return true;
}
