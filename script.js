/* ===== EDIT YOUR DETAILS HERE ===== */
const CONFIG = {
  github: "https://github.com/aatif-tech",
  linkedin: "https://www.linkedin.com/in/aatif-salmani-a7785b43b/",
  email: "salmaniaatif2008.1@gmail.com",
  web3formsKey: "d6dac5fb-2ac4-4c14-b1ca-7aa13fd2384e",
};
const PROJECTS = [
  {
    name: "AUREVIX",
    description:
      " AUREVIX — Wear the Code. Live the Street. Aurevix is a modern streetwear e-commerce website designed to bring bold fashion, oversized fits, and urban culture together. Inspired by street fashion and built with a clean, modern shopping experience.",
    tech: ["HTML", "CSS"],
    image: "Aurevix.png ",
    features: [
      "Modern, responsive streetwear e-commerce design.",
      "Interactive product pages with pricing, discounts, and shopping cart.",
      "Stylish UI with smooth navigation and promotional sections.",
    ],

    demo: "https://aatif-tech.github.io/PROJECT-AUREVIX/ ",
    repo: "https://github.com/aatif-tech/PROJECT-AUREVIX",
  },
  {
    name: "PIZZARO.",
    description:
      "PIZAARO is a modern pizza ordering website designed to deliver a smooth and enjoyable online food ordering experience. It features an attractive interface, delicious pizza collections, and a user-friendly shopping experience.",

    tech: ["HTML", "CSS", "JavaScript", "Supa DB"],

    features: [
      "Modern and responsive pizza ordering interface.",
      "Interactive pizza menu with product details and pricing.",
      "Dynamic food ordering experience with Supabase database integration.",
    ],

    image: "Pizaa.png",
    demo: "https://aatif-tech.github.io/Project-Pizaaro./",
    repo: "https://github.com/aatif-tech/PROJECT-AUREVIX",
  },
  {
    name: "Too-Do-App.",
    description:
      "A simple and user-friendly To-Do List application built using HTML, CSS, and JavaScript. It helps users organize their daily tasks and manage their work efficiently.This project was created to practice frontend web development skills and understand JavaScript DOM manipulation, event handling, and interactive website functionality.",

    tech: ["HTML", "CSS", "JavaScript"],

    features: [
      "Add new tasks easily.",
      "Mark tasks as completed.",
      "Delete tasks when no longer needed.",
      "Simple and clean user interface.",
      "Easy task management.",
    ],

    image: "too-do.png",
    demo: "https://aatif-tech.github.io/Too--Do-App/",
    repo: "https://github.com/aatif-tech/Too--Do-App",
  },
];
/* ================================== */

const $ = (s) => document.querySelector(s);
const cards = (list) =>
  list
    .map(
      ([name, short, color]) =>
        `<div class="glass tech"><span class="badge" style="background:${color}" aria-hidden="true">${short}</span>${name}</div>`,
    )
    .join("");
$("#know").innerHTML = cards([
  ["HTML5", "H5", "#ff8a65"],
  ["CSS3", "C3", "#64b5f6"],
  ["JavaScript", "JS", "#ffe066"],
  ["Git", "Git", "#ff8f7a"],
  ["GitHub", "GH", "#e6e8f0"],
]);
$("#learn").innerHTML = cards([
  ["Tailwind CSS", "TW", "#4fe3e8"],
  ["React.js", "Re", "#7fdcff"],
  ["Node.js", "No", "#8fd97f"],
  ["Express.js", "Ex", "#c9ccda"],
  ["SQL", "SQL", "#b99aff"],
]);

const action = (url, label, soon, cls = "") =>
  url
    ? `<a class="btn ${cls}" href="${url}" target="_blank" rel="noopener">${label}</a>`
    : `<span class="btn" aria-disabled="true">${soon}</span>`;
$("#list").innerHTML = PROJECTS.map(
  (p) => `
<article class="glass project">
  <div class="shot">${p.image ? `<img src="${p.image}" alt="Screenshot of ${p.name}" loading="lazy">` : "Screenshot coming soon"}</div>
  <div>
    <h3>${p.name}</h3><p class="mute">${p.description}</p>
    <div class="tags">${p.tech.map((t) => `<span>${t}</span>`).join("")}</div>
    <ul>${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>
    <div class="row">${action(p.demo, "Live Demo", "Live demo coming soon", "primary")}${action(p.repo, "GitHub Repository", "Repository coming soon")}</div>
  </div>
</article>`,
).join("");

const social = [
  ["GitHub", CONFIG.github],
  ["LinkedIn", CONFIG.linkedin],
  ["Email", CONFIG.email && "mailto:" + CONFIG.email],
]
  .filter((x) => x[1])
  .map(
    ([n, u]) =>
      `<a class="btn" href="${u}" target="_blank" rel="noopener">${n}</a>`,
  )
  .join("");
document.querySelectorAll(".social").forEach((e) => (e.innerHTML = social));
$("#year").textContent = new Date().getFullYear();

const menu = $("#menu"),
  links = $("#links");
const toggle = (open) => {
  links.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
};
menu.onclick = () => toggle(!links.classList.contains("open"));
links.onclick = (e) => {
  if (e.target.tagName === "A") toggle(false);
};

$("#form").onsubmit = async (e) => {
  e.preventDefault();
  const f = e.target,
    status = $("#status"),
    button = f.querySelector("button");
  const say = (text, ok) => {
    status.textContent = text;
    status.style.color = ok ? "var(--c)" : "#ff8a9c";
  };
  const rules = {
    name: (v) => v.length > 1,
    email: (v) => /^\S+@\S+\.\S+$/.test(v),
    message: (v) => v.length >= 10,
  };
  const bad = Object.keys(rules).filter((k) => {
    const ok = rules[k](f.elements[k].value.trim());
    f.elements[k].setAttribute("aria-invalid", !ok);
    return !ok;
  });
  if (bad.length) {
    f.elements[bad[0]].focus();
    return say(
      "Enter your name, a valid email and a message of at least 10 characters.",
    );
  }
  const data = Object.fromEntries(new FormData(f));
  if (CONFIG.web3formsKey) {
    button.disabled = true;
    say("Sending…", true);
    try {
      const r = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ ...data, access_key: CONFIG.web3formsKey }),
      });
      if (!(await r.json()).success) throw 0;
      f.reset();
      say("Message sent. Thank you!", true);
    } catch {
      say("Your message wasn’t sent. Check your connection and try again.");
    }
    button.disabled = false;
  } else if (CONFIG.email) {
    location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Portfolio message from " + data.name)}&body=${encodeURIComponent(data.message + "\n\n" + data.email)}`;
    say("Opening your email app. Press send there to finish.", true);
  } else say("The form isn’t connected yet. Please reach me on GitHub.");
};
