const { contextBridge } = require("electron");
// Share only simple, safe values with the page
contextBridge.exposeInMainWorld("appInfo", {
  electron: process.versions.electron,
  chrome: process.versions.chrome,
  node: process.versions.node,
});
