import test from "node:test";
import assert from "node:assert/strict";
import { pageTheme } from "../src/lib/theme.js";
import {
  defaultData,
  readData,
  saveData,
  STORAGE_KEY,
} from "../src/lib/model.js";

test("welcome and login always use the original home palette", () => {
  for (const theme of ["home", "drive", "space", "christmas"]) {
    assert.equal(pageTheme(theme, "/"), "home");
    assert.equal(pageTheme(theme, "/login"), "home");
    for (const path of ["/dashboard", "/learning", "/themes"]) {
      assert.equal(pageTheme(theme, path), theme);
    }
  }
});

test("returning through welcome preserves the saved event theme and records", () => {
  const values = {};
  const storage = {
    getItem: (key) => values[key] ?? null,
    setItem: (key, value) => {
      values[key] = value;
    },
  };
  const data = { ...defaultData(), name: "세은", theme: "christmas" };
  saveData(storage, data);
  const before = values[STORAGE_KEY];
  const loaded = readData(storage).data;
  assert.equal(pageTheme(loaded.theme, "/"), "home");
  assert.equal(pageTheme(loaded.theme, "/login"), "home");
  assert.equal(pageTheme(loaded.theme, "/dashboard"), "christmas");
  assert.deepEqual(loaded, data);
  assert.equal(values[STORAGE_KEY], before);
});
