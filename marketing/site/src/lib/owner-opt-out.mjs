// Arturo's own browsers stay out of PostHog, with the same switch as his other
// sites: `?cmd_ux_analytics=off` once on liner.sh marks this browser,
// `?cmd_ux_analytics=on` clears it. The parameter is removed from the address.
// BaseLayout inlines this function's source, so it must stay self-contained:
// no imports and no references outside its body.
export function ownerOptedOut(win) {
  const OPT_OUT_PARAM = "cmd_ux_analytics";
  const OPT_OUT_KEY = "cmdUxPostHogOwnerOptOut";
  const OFF = ["off", "false", "0"];
  const ON = ["on", "true", "1"];
  const url = new URL(win.location.href);
  const raw = url.searchParams.get(OPT_OUT_PARAM);
  const value = raw === null ? undefined : raw.toLowerCase();
  let blockedOff = false;
  try {
    if (value && OFF.includes(value)) win.localStorage.setItem(OPT_OUT_KEY, "true");
    if (value && ON.includes(value)) win.localStorage.removeItem(OPT_OUT_KEY);
  } catch {
    // Storage blocked: the parameter still counts for this page.
    if (value && OFF.includes(value)) blockedOff = true;
  }
  if (value !== undefined) {
    url.searchParams.delete(OPT_OUT_PARAM);
    win.history.replaceState(win.history.state, "", url.pathname + url.search + url.hash);
  }
  if (blockedOff) return true;
  try {
    return win.localStorage.getItem(OPT_OUT_KEY) === "true";
  } catch {
    return false;
  }
}
