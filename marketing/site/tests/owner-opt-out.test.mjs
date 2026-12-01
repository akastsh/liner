import assert from "node:assert/strict";
import test from "node:test";

import { ownerOptedOut } from "../src/lib/owner-opt-out.mjs";

const KEY = "cmdUxPostHogOwnerOptOut";

const fakeWindow = (href, { blocked = false, stored = {} } = {}) => {
  const store = new Map(Object.entries(stored));
  const calls = [];
  const fail = () => {
    throw new Error("storage blocked");
  };
  return {
    store,
    calls,
    location: { href },
    history: {
      state: { kept: true },
      replaceState: (state, _title, url) => calls.push({ state, url }),
    },
    localStorage: blocked
      ? { getItem: fail, setItem: fail, removeItem: fail }
      : {
          getItem: (key) => (store.has(key) ? store.get(key) : null),
          setItem: (key, value) => store.set(key, String(value)),
          removeItem: (key) => store.delete(key),
        },
  };
};

test("off, false and 0 opt this browser out; other parameters and the hash stay", () => {
  for (const value of ["off", "OFF", "false", "0"]) {
    const win = fakeWindow(`https://www.liner.sh/changelog/?utm_source=akast&cmd_ux_analytics=${value}&x=1#top`);
    assert.equal(ownerOptedOut(win), true);
    assert.equal(win.store.get(KEY), "true");
    assert.deepEqual(win.calls, [{ state: { kept: true }, url: "/changelog/?utm_source=akast&x=1#top" }]);
  }
});

test("on, true and 1 clear the opt-out", () => {
  for (const value of ["on", "True", "1"]) {
    const win = fakeWindow(`https://www.liner.sh/?cmd_ux_analytics=${value}`, { stored: { [KEY]: "true" } });
    assert.equal(ownerOptedOut(win), false);
    assert.equal(win.store.has(KEY), false);
    assert.deepEqual(win.calls, [{ state: { kept: true }, url: "/" }]);
  }
});

test("a stored opt-out holds on later pages, and normal visits touch nothing", () => {
  const optedOut = fakeWindow("https://www.liner.sh/", { stored: { [KEY]: "true" } });
  assert.equal(ownerOptedOut(optedOut), true);
  assert.deepEqual(optedOut.calls, []);

  const visitor = fakeWindow("https://www.liner.sh/?utm_source=akast");
  assert.equal(ownerOptedOut(visitor), false);
  assert.deepEqual(visitor.calls, []);
  assert.equal(visitor.store.size, 0);
});

test("with storage blocked, off still applies to this page and the parameter is removed", () => {
  const off = fakeWindow("https://www.liner.sh/?cmd_ux_analytics=off&a=b", { blocked: true });
  assert.equal(ownerOptedOut(off), true);
  assert.deepEqual(off.calls, [{ state: { kept: true }, url: "/?a=b" }]);

  assert.equal(ownerOptedOut(fakeWindow("https://www.liner.sh/", { blocked: true })), false);
  assert.equal(ownerOptedOut(fakeWindow("https://www.liner.sh/?cmd_ux_analytics=on", { blocked: true })), false);
});

test("an unknown value changes nothing but is still removed", () => {
  const win = fakeWindow("https://www.liner.sh/?cmd_ux_analytics=maybe", { stored: { [KEY]: "true" } });
  assert.equal(ownerOptedOut(win), true);
  assert.deepEqual(win.calls, [{ state: { kept: true }, url: "/" }]);
});

test("the function works when inlined from its source, as BaseLayout does", () => {
  const inlined = new Function(`return (${ownerOptedOut.toString()});`)();
  const win = fakeWindow("https://www.liner.sh/?cmd_ux_analytics=off");
  assert.equal(inlined(win), true);
  assert.equal(win.store.get(KEY), "true");
});
