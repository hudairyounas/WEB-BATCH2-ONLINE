const message = document.getElementById("message");
const btn = document.getElementById("btn");
const versions = document.getElementById("versions");
let clicks = 0;
btn.addEventListener("click", () => {
  clicks += 1;
  message.textContent = `You clicked ${clicks} time(s). Great job!`;
});
versions.textContent = `Electron ${window.appInfo.electron} | Chromium ${window.appInfo.chrome} | Node ${window.appInfo.node}`;
