// @vitest-environment happy-dom
import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vitest";
const bridge = vi.hoisted(() => ({ start: vi.fn(), invoke: vi.fn() }));
vi.mock("@tauri-apps/api/core", () => ({ invoke: bridge.invoke }));
vi.mock("../lib/downloadModels", () => ({ getAssetsStatus: async () => ({ engine_core_ready: false, engine_core_size_bytes: 2097152 }) }));
vi.mock("../lib/extraJobs", () => ({ useExtraJobs: () => ({ jobs: [], busyKeys: {}, coreBusy: false, progByKey: {}, coreProg: null, msg: "", generation: 0 }), startExtraDownload: bridge.start, startEngineCoreDownload: vi.fn(), cancelExtraDownload: vi.fn(), cancelEngineCoreDownload: vi.fn() }));
vi.mock("./ui", () => ({ Btn: ({ children, onClick, disabled }: { children: import("react").ReactNode; onClick?: () => void; disabled?: boolean }) => createElement("button", { onClick, disabled }, children), Warn: ({ children }: { children: import("react").ReactNode }) => createElement("div", null, children) }));
import { NoticeProvider } from "trm-ui";
import { I18nProvider } from "../i18n";
import { ExtrasPanel } from "./ExtrasDialog";
it("shows optional models and allows downloading before the core is installed", async () => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
  bridge.invoke.mockResolvedValue({ available: true, items: [{ key: "test-separation", label: "Separation model", group: "separate", size_bytes: 1048576, files: ["model.pth"], installed: false }] });
  const host = document.createElement("div");
  const root = createRoot(host);
  try {
    await act(async () => root.render(createElement(I18nProvider, null, createElement(NoticeProvider, null, createElement(ExtrasPanel, { filter: "separate" })))));
    expect(host.textContent).toContain("Separation model");
    expect(host.textContent).toContain("Download size: 2 MB");
    expect(host.textContent).not.toContain("720 MB");
    const download = [...host.querySelectorAll("button")].find(button => button.textContent === "Download");
    expect(download).toBeTruthy();
    expect(download!.disabled).toBe(false);
    await act(async () => download!.click());
    expect(bridge.start).toHaveBeenCalledWith("test-separation", "Separation model");
  } finally { await act(async () => root.unmount()); }
});
it("opens the real-time category when the catalog has real-time models", async () => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
  bridge.invoke.mockResolvedValue({ available: true, items: [
    { key: "test-separation", label: "Separation model", group: "separate", size_bytes: 1048576, files: ["model.pth"], installed: false },
    { key: "voice-isolation", label: "Isolation model", group: "realtime", size_bytes: 1048576, files: ["nearfield_v5.onnx"], installed: false },
  ] });
  const host = document.createElement("div");
  const root = createRoot(host);
  try {
    await act(async () => root.render(createElement(I18nProvider, null, createElement(NoticeProvider, null, createElement(ExtrasPanel, { filter: "realtime" })))));
    expect(host.textContent).toContain("Real-time");
    expect(host.textContent).not.toContain("Separation model");
    expect(host.textContent).toContain("My voice only");
  } finally { await act(async () => root.unmount()); }
});
it("places an ungrouped voice isolation model under real-time", async () => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
  bridge.invoke.mockResolvedValue({ available: true, items: [
    { key: "voice-isolation", label: "Isolation model", size_bytes: 1048576, files: ["nearfield_v5.onnx"], installed: false },
  ] });
  const host = document.createElement("div");
  const root = createRoot(host);
  try {
    await act(async () => root.render(createElement(I18nProvider, null, createElement(NoticeProvider, null, createElement(ExtrasPanel, { filter: "realtime" })))));
    expect(host.textContent).toContain("My voice only");
  } finally { await act(async () => root.unmount()); }
});
it("explains an empty real-time category", async () => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
  bridge.invoke.mockResolvedValue({ available: true, items: [] });
  const host = document.createElement("div");
  const root = createRoot(host);
  try {
    await act(async () => root.render(createElement(I18nProvider, null, createElement(NoticeProvider, null, createElement(ExtrasPanel, { filter: "realtime" })))));
    expect(host.textContent).toContain("No real-time processing models available right now.");
  } finally { await act(async () => root.unmount()); }
});
