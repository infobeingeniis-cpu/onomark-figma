"use strict";
/// <reference types="@figma/plugin-typings" />
// ONOMARK Brand Check — Figma plugin main thread.
// Runs in Figma's sandbox: owns the UI window, reads the current selection,
// exports the selected node as PNG, and stores the user's ONOMARK API key
// in figma.clientStorage (it never leaves the user's machine except as the
// x-api-key header of their own ONOMARK API calls).
figma.showUI(__html__, { width: 400, height: 680, themeColors: true });
const KEY_STORAGE = "onomark_api_key";
function selectionSummary() {
    const sel = figma.currentPage.selection;
    let textName = "";
    for (const node of sel) {
        if (node.type === "TEXT" && node.characters.trim()) {
            textName = node.characters.trim().split("\n")[0];
            break;
        }
    }
    return {
        count: sel.length,
        textName,
        firstNodeName: sel.length ? sel[0].name : "",
        firstNodeType: sel.length ? sel[0].type : "",
    };
}
function pushSelection() {
    figma.ui.postMessage({ type: "selection", selection: selectionSummary() });
}
figma.on("selectionchange", pushSelection);
figma.ui.onmessage = async (msg) => {
    if (!msg || typeof msg.type !== "string")
        return;
    switch (msg.type) {
        case "ready":
            pushSelection();
            break;
        case "load-key": {
            const key = (await figma.clientStorage.getAsync(KEY_STORAGE)) || "";
            figma.ui.postMessage({ type: "api-key", key });
            break;
        }
        case "save-key":
            await figma.clientStorage.setAsync(KEY_STORAGE, String(msg.key || ""));
            figma.notify("ONOMARK API key saved on this device.");
            break;
        case "clear-key":
            await figma.clientStorage.setAsync(KEY_STORAGE, "");
            figma.ui.postMessage({ type: "api-key", key: "" });
            figma.notify("ONOMARK API key removed from this device.");
            break;
        case "get-selection":
            pushSelection();
            break;
        case "export-selection": {
            const node = figma.currentPage.selection[0];
            if (!node || !("exportAsync" in node)) {
                figma.ui.postMessage({
                    type: "export-error",
                    message: "Select a frame, group or layer first, then export it.",
                });
                break;
            }
            try {
                const bytes = await node.exportAsync({
                    format: "PNG",
                    constraint: { type: "SCALE", value: 2 },
                });
                figma.ui.postMessage({
                    type: "selection-image",
                    name: node.name,
                    bytes,
                });
            }
            catch (e) {
                figma.ui.postMessage({
                    type: "export-error",
                    message: "That selection could not be exported as PNG.",
                });
            }
            break;
        }
        case "open-url":
            if (typeof msg.url === "string" && msg.url.startsWith("https://")) {
                figma.openExternal(msg.url);
            }
            break;
        case "notify":
            if (typeof msg.message === "string")
                figma.notify(msg.message);
            break;
        case "close":
            figma.closePlugin();
            break;
    }
};
