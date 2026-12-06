const USER = "S1aX0r";
document.querySelector(".nav-toggle").addEventListener("click", () => {
  const nav = document.getElementById("nav-links");
  const button = document.querySelector(".nav-toggle");
  const open = nav.classList.toggle("open");
  button.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll("#nav-links a").forEach(a => a.addEventListener("click", () => {
  document.getElementById("nav-links").classList.remove("open");
  document.querySelector(".nav-toggle").setAttribute("aria-expanded", "false");
}));

// Local simulated portfolio terminal. No shell commands or remote actions are executed.
(() => {
  const form = document.getElementById("term-form");
  const input = document.getElementById("term-command");
  const output = document.getElementById("term-output");
  const body = document.getElementById("term-body");
  if (!form || !input || !output || !body) return;

  const commands = {
    help: () => `<strong>AVAILABLE COMMANDS</strong><br>
      whoami       — operator profile<br>
      about        — background and focus<br>
      mission      — current workstreams<br>
      domains      — areas of interest<br>
      arsenal      — project/tool overview<br>
      projects     — featured repositories<br>
      github       — open GitHub profile<br>
      contact      — connection point<br>
      clear        — clear console`,
    whoami: () => `S1aX0r — Red Teamer<br>focus: Offensive Security / OSINT / OPSEC<br>interests: Bug Hunting / FOSS / Tool Development<br>node: public portfolio | access: read-only`,
    about: () => `I build tools, ethically test systems, and investigate digital footprints. Finding weaknesses. Exploiting intelligently. Staying mindful of operational security.`,
    mission: () => `<strong>CURRENT MISSION</strong><br>+ Developing OSINT &amp; anonymity workflows<br>+ Building Cloak &amp; Dagger<br>+ Researching evasion &amp; stealth techniques<br>+ Mapping attack surfaces<br>+ Learning advanced exploitation, Python, C++, OSINT &amp; OPSEC frameworks`,
    domains: () => `OSINT / OPSEC / Penetration Testing / Red Teaming / Bug Hunting / Tool Development`,
    arsenal: () => `Public projects include Cloak &amp; Dagger, Basher, The Pentester Bible, Ansxiety, GridFlow, and Hounder. Use <strong>projects</strong> to open selected repositories.`,
    projects: () => `FEATURED REPOSITORIES<br><a href="https://github.com/S1aX0r/Cloak-Dagger" target="_blank" rel="noreferrer">Cloak &amp; Dagger ↗</a><br><a href="https://github.com/S1aX0r/Basher" target="_blank" rel="noreferrer">Basher ↗</a><br><a href="https://github.com/S1aX0r/The-Pentester-Bible-V1" target="_blank" rel="noreferrer">The Pentester Bible ↗</a><br><a href="https://github.com/S1aX0r/Ansxiety" target="_blank" rel="noreferrer">Ansxiety ↗</a><br><a href="https://github.com/S1aX0r/GridFlow" target="_blank" rel="noreferrer">GridFlow ↗</a><br><a href="https://github.com/S1aX0r/Hounder" target="_blank" rel="noreferrer">Hounder ↗</a>`,
    github: () => `GitHub: <a href="https://github.com/S1aX0r" target="_blank" rel="noreferrer">github.com/S1aX0r ↗</a>`,
    contact: () => `Public contact point: <a href="https://github.com/S1aX0r" target="_blank" rel="noreferrer">GitHub profile ↗</a>`,
    clear: () => null
  };
  function safe(s) {
    return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]));
  }
  function line(cls, html) {
    const el = document.createElement("div");
    el.className = "term-line " + cls;
    el.innerHTML = html;
    output.appendChild(el);
    body.scrollTop = body.scrollHeight;
  }
  function run(raw) {
    const cmd = raw.trim();
    if (!cmd) return;
    line("term-command", safe(cmd));
    const key = cmd.toLowerCase().split(/\s+/)[0];
    if (key === "clear") { output.innerHTML = ""; return; }
    if (Object.prototype.hasOwnProperty.call(commands, key)) line("term-result", commands[key]());
    else line("term-result", `Unknown command: <strong>${safe(key)}</strong>. Type <strong>help</strong> for commands.`);
  }
  form.addEventListener("submit", e => { e.preventDefault(); run(input.value); input.value = ""; });
  document.querySelectorAll("[data-cmd]").forEach(button => button.addEventListener("click", () => { run(button.dataset.cmd); input.focus(); }));
})();