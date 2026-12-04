const { app, BrowserWindow } = require("electron");
const path = require("node:path");


function createWindow() {
  const win = new BrowserWindow({
    width: 900,
    height: 620,
    minWidth: 500,
    minHeight: 400,
    title: "My First Electron App",
    backgroundColor: "#111318",
    // resizable: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
  });
  win.loadFile(path.join(__dirname, "src", "index.html"));
  return win;
}

function createWindow() {
  const win = new BrowserWindow({
    width: 900,
    height: 620,
    minWidth: 500,
    minHeight: 400,
    title: "My First Electron App",
    backgroundColor: "#111318",
    // resizable: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
  });
  win.loadFile(path.join(__dirname, "src", "index.html"));
  return win;
}


app.whenReady().then(() => {
  createWindow();
  // macOS: clicking the dock icon should open a window if none exist
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});
// Windows and Linux: quit when the last window closes
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
