import { invoke } from "@tauri-apps/api/core";

let greetInputEl: HTMLInputElement | null;
let greetMsgEl: HTMLElement | null;
let osNameEl: HTMLElement | null;

async function greet() {
  if (greetMsgEl && greetInputEl) {
    try {
      const name = greetInputEl.value.trim() || "Developer";
      const result = await invoke<string>("greet", { name });
      greetMsgEl.textContent = result;
      greetMsgEl.classList.remove("placeholder");
    } catch (error) {
      greetMsgEl.textContent = `Error: ${error}`;
      greetMsgEl.classList.remove("placeholder");
    }
  }
}

function detectOS() {
  if (!osNameEl) return;
  const ua = navigator.userAgent;
  let os = "Unknown OS";
  if (ua.includes("Win")) os = "Windows";
  else if (ua.includes("Mac")) os = "macOS";
  else if (ua.includes("Linux")) os = "Linux";
  osNameEl.textContent = os;
}

window.addEventListener("DOMContentLoaded", () => {
  greetInputEl = document.querySelector("#greet-input");
  greetMsgEl = document.querySelector("#greet-msg");
  osNameEl = document.querySelector("#os-name");

  detectOS();

  document.querySelector("#greet-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    greet();
  });
});

