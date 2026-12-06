// Change this to your GitHub username if you use a different account.
const GITHUB_USERNAME = "Alphamindstem";

document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.getElementById("nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

async function loadRepositories() {
  const grid = document.getElementById("repo-grid");
  const status = document.getElementById("repo-status");
  try {
    const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`);
    if (!response.ok) throw new Error("GitHub API request failed");
    const repos = await response.json();
    if (!repos.length) {
      grid.innerHTML = '<div class="repo-loading">No public repositories found yet.</div>';
      status.textContent = "NO PUBLIC REPOSITORIES FOUND";
      return;
    }
    grid.innerHTML = repos.map(repo => `
      <a class="repo-card" href="${repo.html_url}" target="_blank" rel="noreferrer">
        <div class="repo-name">${escapeHTML(repo.name)} ↗</div>
        <p>${escapeHTML(repo.description || "No description provided.")}</p>
        <div class="repo-meta">
          <span>${repo.language ? escapeHTML(repo.language) : "PROJECT"}</span>
          <span>★ ${repo.stargazers_count}</span>
          <span>⑂ ${repo.forks_count}</span>
        </div>
      </a>`).join("");
    status.textContent = `LIVE CONNECTION // ${repos.length} RECENT PUBLIC REPOSITORIES`;
  } catch (error) {
    grid.innerHTML = '<div class="repo-loading">Could not load repositories right now. Use the GitHub profile link above to browse projects.</div>';
    status.textContent = "GITHUB API UNAVAILABLE";
  }
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}
loadRepositories();


// VERSION 2 — simulated portfolio terminal.
// Commands are handled locally; this does not execute shell commands.
(() => {
  const form = document.getElementById("terminal-form");
  const input = document.getElementById("terminal-input");
  const output = document.getElementById("terminal-output");
  const screen = document.getElementById("terminal-screen");
  if (!form || !input || !output || !screen) return;

  const username = "Alphamindstem";
  const commands = {
    help: () => `<strong>AVAILABLE COMMANDS</strong><br>
      about       — who is behind this portfolio<br>
      domains     — areas of cybersecurity interest<br>
      skills      — technologies and areas being explored<br>
      projects    — selected projects<br>
      writeups    — research notes and lab writeups<br>
      github      — open the GitHub profile<br>
      contact     — contact / connect<br>
      whoami      — current visitor context<br>
      clear       — clear terminal output`,
    about: () => `A cybersecurity enthusiast focused on offensive security, practical learning, and improving defensive resilience. Public-facing handle: <strong>${username}</strong>.`,
    domains: () => `<strong>FOCUS AREAS</strong><br>OPSEC / OSINT / penetration testing / red teaming / security research`,
    skills: () => `Exploring: Linux, networking, Python, web security, reconnaissance, vulnerability assessment, and security tooling. This list should reflect skills you can confidently demonstrate.`,
    projects: () => `Selected project: <strong>Circuit Freeks</strong><br><a href="https://github.com/${username}/circuit-freeks" target="_blank" rel="noreferrer">Open repository ↗</a><br>More projects: <a href="https://github.com/${username}?tab=repositories" target="_blank" rel="noreferrer">browse public repositories ↗</a>`,
    writeups: () => `Research notes and lab writeups will be published here. Only share sanitized reports from authorized labs, CTFs, or systems you have permission to test.`,
    github: () => `Opening GitHub profile: <a href="https://github.com/${username}" target="_blank" rel="noreferrer">github.com/${username} ↗</a>`,
    contact: () => `Connect through GitHub: <a href="https://github.com/${username}" target="_blank" rel="noreferrer">github.com/${username} ↗</a>`,
    whoami: () => `visitor<br>session: public portfolio<br>privileges: read-only<br>shell: simulated`,
    clear: () => null
  };

  function appendLine(className, html) {
    const line = document.createElement("div");
    line.className = `terminal-line ${className}`;
    line.innerHTML = html;
    output.appendChild(line);
    screen.scrollTop = screen.scrollHeight;
  }
  function runCommand(raw) {
    const command = raw.trim();
    if (!command) return;
    appendLine("terminal-command", escapeTerminal(command));
    const name = command.toLowerCase().split(/\s+/)[0];
    if (name === "clear") {
      output.innerHTML = "";
      return;
    }
    if (Object.prototype.hasOwnProperty.call(commands, name)) {
      appendLine("terminal-result", commands[name]());
    } else {
      appendLine("terminal-result", `Command not found: <strong>${escapeTerminal(name)}</strong>. Type <strong>help</strong> to see available commands.`);
    }
  }
  function escapeTerminal(value) {
    return value.replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    })[char]);
  }
  form.addEventListener("submit", event => {
    event.preventDefault();
    runCommand(input.value);
    input.value = "";
  });
  document.querySelectorAll(".terminal-hints button").forEach(button => {
    button.addEventListener("click", () => {
      runCommand(button.dataset.command);
      input.focus();
    });
  });
})();
