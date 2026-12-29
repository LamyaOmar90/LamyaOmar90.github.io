const categories = [
    { key: "ios", label: "iOS", icon: "📱" },
    { key: "ai", label: "AI + Data", icon: "🧠" },
    { key: "design", label: "Design", icon: "🎨" }
];

let currentCategory = "ios";

const projects = [
    
    {
        name: "Clarity",
        categories: ["ios", "design"],
        about: "An iOS journal that helps you name and understand your emotions, one word at a time.",
        tech: ["iOS", "AI analysis", "Journal"],
        image: "images/clarity-banner.png",
        link: "https://github.com/LamyaOmar90"
    },
    {
        name: "Planto",
        categories: ["ios"],
        about: "A plant-care app with watering reminders, plant details, and progress tracking.",
        tech: ["SwiftUI", "MVVM", "iOS"],
        image: "images/planto-banner-2.png",
        link: "https://github.com/LamyaOmar90/Plant"
    },
    {
    name: "Sales Dashboard",
    categories: ["ai"],
    about: "A Power BI dashboard that analyzes sales, cost, and profit by customer, product price, and state.",
    tech: ["Power BI", "DAX", "Data visualization"],
    image: "images/sales-dashboard.png",
    pdf: "files/sales-dashboard.pdf"
},
{
    name: "Cookie Orders Dashboard",
    categories: ["ai"],
    about: "A Power BI dashboard that tracks cookie shipments over time and orders and revenue by state and customer.",
    tech: ["Power BI", "Data modeling", "Time analysis"],
    image: "images/cookie-orders-dashboard.png",
    pdf: "files/cookie-orders-dashboard.pdf"
},
{
    name: "Planty",
    about: "A plant-shop app design: browsing, product details, checkout and order confirmation.",
    tech: ["Figma", "UI/UX", "Mobile"],
    image: "images/planty-banner.png",
    link: "https://github.com/LamyaOmar90/Planty-Design",
    categories: ["design"]
},
{
    name: "Plant Disease Classifier",
    about: "Classifies plant leaf diseases across 38 classes with MobileNetV2 transfer learning, reaching 97.51% test accuracy. Runs in the browser.",
    tech: ["Python", "TensorFlow", "Computer Vision"],
    image: "images/plant-disease-banner.png",
    link: "https://github.com/LamyaOmar90/plant-disease-classifier",
    demo: "https://huggingface.co/spaces/LamyaOmar90/plant-disease-classifier",
    categories: ["ai"]
},
];

const experience = [
    {
        title: "iOS Developer Trainee",
        place: "Apple Developer Academy · Tuwaiq Academy",
        period: "Jul 2026 – Present",
        summary: "9-month program built around Challenge-Based Learning, building about 6 iOS projects.",
        points: [
            "Selected for the program after completing the 100-hour Apple Foundation Program",
            "Planto: built a 5-screen plant-care app in SwiftUI with MVVM, 4 care settings per plant, progress tracking and local notifications",
            "Clarity: co-developed a SwiftUI journal app with AI-suggested emotions and weekly / monthly mood charts",
            "Eleven: co-developed an app that reduces screen time for children aged 5–10 with a 4-stage system, designed in Figma and refined through user research and usability testing",
            "Current project: co-developing an iPad speech-practice game for Arabic-speaking children with hearing loss, responsible for 1 of its 3 letter worlds"
        ],
        tags: ["Swift", "SwiftUI", "MVVM", "Figma"]
    },
    {
        title: "Data & BI Intern",
        place: "Jazan Chamber Academy",
        period: "Jun – Aug 2025",
        summary: "Built Power BI dashboards and reports for sales analysis.",
        points: [
            "Built a 4-page Power BI dashboard covering sales and KPIs, used across a 50+ employee company",
            "Cleaned and prepared raw datasets to produce interactive reports and KPI trackers for sales analysis",
            "Analyzed website usability and translated findings into improvement recommendations"
        ],
        tags: ["Power BI", "Data cleaning", "KPI reporting"]
    },
    {
        title: "ScoutPlay | National AI League",
        place: "Finalist · AI & Computer Vision",
        period: "2025",
        summary: "AI football analysis platform that reached the final stage among 1,000+ participants.",
        points: [
            "Reached the final stage of the national AI League (organized by SKAI) among 1,000+ participants",
            "Developed 3 ML models in a 4-person team: player position, shot quality and ball touch (~70% accuracy)"
        ],
        tags: ["Computer Vision", "Deep Learning", "Sports analytics"]
    }
];
const certificates = [
    {
        title: "Apple Foundation Program (AI)",
        issuer: "Tuwaiq Academy | Apple Developer Academy",
        date: "Jul - Aug 2026 · 100 training hours",
        icon: "🍎",
        image: "images/apple-foundation-ai.png",
        link: ""
    },
    {
        title: "Microsoft Certified: Azure AI Fundamentals",
        issuer: "Microsoft",
        date: "Nov 2025",
        icon: "☁️",
        image: "images/azure-ai-fundamentals.png",
        link: ""
    },
    {
    title: "Mathematics for Machine Learning & Data Science",
    issuer: "DeepLearning.AI · Coursera",
    date: "Nov - Dec 2025",
    image: "images/coursera-math-ml.png",
    links: [
        { label: "Linear Algebra", url: "https://coursera.org/verify/X60WEL8DT5UL" },
        { label: "Calculus", url: "https://coursera.org/verify/38LBTV121TOP" },
        { label: "Probability & Statistics", url: "https://coursera.org/verify/RBSGR9SYHJM6" }
    ]
},
];

const interests = ["App Development", "AI & Machine Learning", "Data Analysis", "Design"];
const skillGroups = [
    {
        title: "iOS Development",
        icon: "📱",
        items: ["Swift", "SwiftUI", "MVVM", "Xcode", "Core ML", "Create ML", "Natural Language", "Foundation Models"]
    },
    {
        title: "Design",
        icon: "🎨",
        items: ["Figma", "Sketch", "UI Design", "UX Design", "User Research", "Design Systems", "Visual Design", "Apple HIG"]
    },
    {
        title: "Data",
        icon: "📊",
        items: ["Data cleaning", "Data analysis", "Data visualization", "Power BI", "Excel", "SQL", "Python"]
    },
    {
        title: "AI",
        icon: "🤖",
        items: ["Machine Learning", "Deep Learning", "Computer Vision", "NLP", "AI analysis"]
    }
];

const files = {
    contact: `let email = "lamyaomar.sa@gmail.com"
let github = "github.com/LamyaOmar90"
let linkedin = "linkedin.com/in/lamya-omar-5b836825a"`
};

const items = document.querySelectorAll(".sidebar li");
const code = document.getElementById("code");
const codeView = document.getElementById("code-view");
const projectsView = document.getElementById("projects-view");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const statusBar = document.getElementById("status");

function highlight(text) {
    const safe = text.replace(/&/g, "&amp;").replace(/</g, "&lt;");

    return safe.replace(
        /(\/\/.*)|("[^"]*")|\b(struct|let|var|View|String)\b/g,
        function (match, comment, string, keyword) {
            if (comment) return '<span class="comment">' + comment + '</span>';
            if (string) return '<span class="string">' + string + '</span>';
            return '<span class="keyword">' + keyword + '</span>';
        }
    );
}

function linkify(html) {
    return html.replace(
        /([\w.+-]+@[\w-]+\.[\w.]+)|((?:github\.com|linkedin\.com)\/[\w\/.-]+)/g,
        function (match, email, url) {
            const href = email ? "mailto:" + email : "https://" + url;
            return '<a href="' + href + '" target="_blank" rel="noopener">' + match + '</a>';
        }
    );
}

function fadeIn(el) {
    el.classList.remove("fade");
    void el.offsetWidth;
    el.classList.add("fade");
}

function showAbout() {
    codeView.style.display = "none";
    projectsView.style.display = "grid";

    const pills = interests.map(function (i) {
        return '<span class="pill">' + i + '</span>';
    }).join("");

    const skillCount = skillGroups.reduce(function (n, g) { return n + g.items.length; }, 0);
    const mail = (files.contact.match(/[\w.+-]+@[\w-]+\.[\w.]+/) || [""])[0];
    const gh = (files.contact.match(/github\.com\/[\w.-]+/) || [""])[0];
    const li = (files.contact.match(/linkedin\.com\/in\/[\w-]+/) || [""])[0];

    projectsView.innerHTML = `
    <div class="about">
        <section class="hero">
            <div class="avatar">
                <img src="images/avatar.png" alt="Lamya" onerror="this.style.display='none'">
            </div>
            <div class="hero-text">
                <h2>Hi, I'm Lamya! 👋</h2>
                <h3>iOS Developer · AI & Data</h3>
                <p>Turning ideas into iOS apps, data into stories, and pixels into predictions.</p>

                <div class="socials">
                    <a href="https://${gh}" target="_blank" rel="noopener" aria-label="GitHub"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg></a>
                    <a href="https://${li}" target="_blank" rel="noopener" aria-label="LinkedIn"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg></a>
                    <a href="mailto:${mail}" aria-label="Email"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg></a>
                </div>

                <div class="hero-actions">
                    <a class="cv-btn ghost" href="#" data-go="contact">Get in touch</a>
                    <div class="cv-wrap">
                        <button class="cv-btn" type="button" aria-haspopup="true" aria-expanded="false">Download CV ↓</button>
                        <div class="cv-menu">
                            <a href="files/Lamya-Omar-iOS-CV.pdf" target="_blank" rel="noopener"><b>iOS Developer</b><span>Swift · SwiftUI · Design</span></a>
                            <a href="files/Lamya-Omar-AI-CV.pdf" target="_blank" rel="noopener"><b>AI &amp; Data</b><span>Python · Power BI · ML</span></a>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="interests">
            <h4>My Interests</h4>
            <div class="marquee">
                <div class="track">${pills}${pills}${pills}${pills}</div>
            </div>
        </section>

        <section class="info">
            <div class="info-card">
                <span class="info-icon">🎓</span>
                <div>
                    <h4>Education</h4>
                    <p>Computer Science</p>
                    <p class="sub">AI Track</p>
                </div>
            </div>
            <div class="info-card">
                <span class="info-icon">💼</span>
                <div>
                    <h4>Experience</h4>
                    <p>iOS Developer Trainee</p>
                    <p class="sub">Apple Developer Academy</p>
                </div>
            </div>
        </section>

        <section class="stats">
            <div class="stat"><b>${projects.length}</b><span>Projects</span></div>
            <div class="stat"><b>${certificates.length}</b><span>Certificates</span></div>
            <div class="stat"><b>${skillCount}</b><span>Skills</span></div>
            <div class="stat"><b>${experience.length}</b><span>Experiences</span></div>
        </section>

        <section class="focus">
            <h4>What I do</h4>
            <div class="focus-grid">
                <div class="focus-card">
                    <span class="focus-icon">📱</span>
                    <h5>iOS Development</h5>
                    <p>SwiftUI apps built with MVVM and Apple's AI frameworks.</p>
                </div>
                <div class="focus-card">
                    <span class="focus-icon">📊</span>
                    <h5>Data &amp; BI</h5>
                    <p>Power BI dashboards that turn raw data into clear stories.</p>
                </div>
                <div class="focus-card">
                    <span class="focus-icon">🤖</span>
                    <h5>AI &amp; ML</h5>
                    <p>Computer vision and deep learning, from training to a live demo.</p>
                </div>
            </div>
        </section>
    </div>`;
}

function renderProjects() {
    const tabs = categories.map(function (c) {
        const active = c.key === currentCategory ? " active" : "";

        return '<button class="tab' + active + '" data-cat="' + c.key + '">'
            + c.icon + " " + c.label + '</button>';
    }).join("");

    const list = projects.filter(function (p) {
        return p.categories.includes(currentCategory);
    });

    const cards = list.map(function (p) {
        const img = p.image
            ? `<img src="${p.image}" alt="${p.name} screenshot" loading="lazy" onerror="this.remove()">`
            : "";
        const link = p.link
            ? `<a href="${p.link}" target="_blank" rel="noopener">View on GitHub ↗</a>`
            : "";
        const pdf = p.pdf
            ? `<a href="${p.pdf}" target="_blank" rel="noopener">View report (PDF) ↗</a>`
            : "";
    const demo = p.demo
        ? `<a href="${p.demo}" target="_blank" rel="noopener">Live demo ↗</a>`
        : "";

        return `
        <article class="project">
            ${img}
            <h3>${p.name}</h3>
            <p>${p.about}</p>
            <p class="tech">${p.tech.join(" · ")}</p>
            <div class="links">${demo}${link}${pdf}</div>
        
        </article>`;
    }).join("");

    const empty = list.length
        ? ""
        : '<p class="empty">Nothing here yet.</p>';

    return '<div class="tabs">' + tabs + '</div>'
        + '<div class="cards">' + cards + empty + '</div>';
}

function renderExperience() {
    const items = experience.map(function (e, i) {
        const hasMore = (e.points && e.points.length) || (e.tags && e.tags.length);
        const points = e.points
            ? "<ul>" + e.points.map(function (p) {
                return "<li>" + p + "</li>";
            }).join("") + "</ul>"
            : "";
        const tags = e.tags
            ? '<p class="xp-tags">' + e.tags.join(" · ") + "</p>"
            : "";
        const now = /now|present/i.test(e.period) ? " now" : "";

        return `
        <article class="xp-item${now}">
            <p class="xp-period">${e.period}</p>
            <div class="xp-top"${hasMore ? ' role="button" tabindex="0" aria-expanded="false"' : ""}>
                <h3>${e.title.trim()}</h3>
                ${hasMore ? '<span class="xp-chev">+</span>' : ""}
            </div>
            <p class="xp-place">${e.place}</p>
            <p class="xp-summary">${e.summary}</p>
            ${hasMore ? '<div class="xp-more">' + points + tags + "</div>" : ""}
        </article>`;
    }).join("");

    return `<section class="xp">
            <header class="xp-head">
                <span class="xp-icon">💼</span>
                <div>
                    <h2>Experience</h2>
                    <p>My journey so far.</p>
                </div>
            </header>
            <div class="xp-list">${items}</div>
        </section>`;
}

function renderSkills() {
    const cards = skillGroups.map(function (g, i) {
        const pills = g.items.map(function (item) {
            return '<span class="skill-pill">' + item + '</span>';
        }).join("");

        return `
        <article class="skill-card c${(i % 4) + 1}">
            <div class="skill-head">
                <span class="skill-icon">${g.icon}</span>
                <div>
                    <h4>${g.title}</h4>
                    <span class="count">${g.items.length} skills</span>
                </div>
            </div>
            <div class="skill-pills">${pills}</div>
        </article>`;
    }).join("");

    return '<div class="skills-grid">' + cards + '</div>';
}

function renderCertificates() {
    const cards = certificates.map(function (c) {
        const img = c.image
            ? `<img src="${c.image}" alt="${c.title} certificate" loading="lazy" onerror="this.remove()">`
            : `<div class="cert-icon">${c.icon || "🏅"}</div>`;

        const list = c.links
            ? c.links.filter(function (l) { return l.url; })
            : (c.link ? [{ label: "View credential", url: c.link }] : []);
        const links = list.length
            ? '<div class="links">' + list.map(function (l) {
                return `<a href="${l.url}" target="_blank" rel="noopener">${l.label} ↗</a>`;
            }).join("") + '</div>'
            : "";

        return `
        <article class="project cert">
            ${img}
            <h3>${c.title}</h3>
            <p>${c.issuer}</p>
            <p class="tech">${c.date}</p>
            ${links}
        </article>`;
    }).join("");

    return '<div class="cards">' + cards + '</div>';
}

function showCards(html) {
    codeView.style.display = "none";
    projectsView.style.display = "grid";
    projectsView.innerHTML = html;
}

function equalizeExp() {
    const heads = projectsView.querySelectorAll(".exp-head");
    let max = 0;

    heads.forEach(function (h) {
        h.style.minHeight = "";
    });

    heads.forEach(function (h) {
        max = Math.max(max, h.offsetHeight);
    });

    heads.forEach(function (h) {
        h.style.minHeight = max + "px";
    });
}

let pageTimer;

// Fade the current page out, swap the content, then fade the new one in
function switchPage(render) {
    clearTimeout(pageTimer);

    // Nothing visible to fade out (first load, or coming from Contact)
    if (projectsView.style.display !== "grid") {
        render();
        fadeIn(projectsView);
        return;
    }

    projectsView.classList.remove("fade");
    void projectsView.offsetWidth;
    projectsView.classList.add("leaving");

    pageTimer = setTimeout(function () {
        render();
        projectsView.classList.remove("leaving");
        fadeIn(projectsView);
    }, 180);
}

function showFile(name) {
    statusBar.textContent = "Build succeeded  ·  " + name[0].toUpperCase() + name.slice(1) + ".swift";
    
    window.scrollTo({ top: 0, behavior: "smooth" });   // ← جديد
    statusBar.textContent = "Build succeeded  ·  " + name[0].toUpperCase() + name.slice(1) + ".swift";
    if (name === "about") {
        switchPage(showAbout);
        return;
    }

    if (name === "projects") {
        switchPage(function () {
            showCards(renderProjects());
        });
        return;
    }

    if (name === "experience") {
        switchPage(function () {
            showCards(renderExperience());
            equalizeExp();
        });
        return;
    }

    if (name === "certificates") {
        switchPage(function () {
            showCards(renderCertificates());
        });
        return;
    }

    if (name === "skills") {
        switchPage(function () {
            showCards(renderSkills());
        });
        return;
    }

    // Contact (code view)
    clearTimeout(pageTimer);
    projectsView.classList.remove("leaving");
    projectsView.style.display = "none";
    codeView.style.display = "block";

    const lines = linkify(highlight(files[name])).split("\n");
    code.innerHTML = lines.map(function (line, i) {
        return '<span class="num">' + (i + 1) + '</span>' + line;
    }).join("\n");

    fadeIn(codeView);
}

items.forEach(function (item) {
    item.addEventListener("click", function () {
        items.forEach(function (i) {
            i.classList.remove("active");
        });
        item.classList.add("active");
        showFile(item.dataset.file);
    });
});

projectsView.addEventListener("click", function (e) {
    const tab = e.target.closest(".tab");
    if (tab) {
        currentCategory = tab.dataset.cat;
        projectsView.innerHTML = renderProjects();
        return;
    }

    if (e.target.tagName === "IMG") {
        lightboxImg.src = e.target.src;
        lightboxImg.alt = e.target.alt;
        lightbox.classList.add("open");
        return;
    }

    const card = e.target.closest(".exp");
    if (card) {
        card.classList.toggle("open");
    }
});

lightbox.addEventListener("click", function () {
    lightbox.classList.remove("open");
});

document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
        lightbox.classList.remove("open");
    }
});

window.addEventListener("resize", function () {
    if (projectsView.querySelector(".exp-head")) {
        equalizeExp();
    }
});

document.fonts.ready.then(function () {
    if (projectsView.querySelector(".exp-head")) {
        equalizeExp();
    }
});

showFile("about");

// ===== Extra touches: breadcrumb, chips, problem/solution, copy email, keyboard access =====
(function () {
    const editor = document.querySelector(".editor");
    const view = document.getElementById("projects-view");
    const status = document.getElementById("status");
    if (!editor || !view || !status) return;

    // copy button (Contact only)
    const copy = document.createElement("button");
    copy.className = "copy-btn";
    copy.type = "button";
    copy.textContent = "Copy email";
    copy.style.display = "none";
    editor.appendChild(copy);
    copy.addEventListener("click", function () {
        const done = function () {
            copy.textContent = "Copied ✓";
            setTimeout(function () { copy.textContent = "Copy email"; }, 1500);
        };
        const found = (document.getElementById("code").textContent.match(/[\w.+-]+@[\w-]+\.[\w.]+/) || [])[0];
        if (found && navigator.clipboard) {
            navigator.clipboard.writeText(found).then(done);
        }
    });

    function updateCrumb() {
        const m = status.textContent.match(/·\s*(\w+)\.swift/);
        const file = m ? m[1] : "About";
        copy.style.display = file === "Contact" ? "" : "none";
    }

    // chips on project cards
    function addChips() {
        view.querySelectorAll(".project:not(.exp):not(.cert)").forEach(function (card) {
            if (card.querySelector(".chip")) return;
            const links = Array.from(card.querySelectorAll(".links a"))
                .map(function (a) { return a.textContent; }).join(" ");
            let cls = "built", text = "Build succeeded";
            if (/Live demo/i.test(links)) { cls = "live"; text = "Live demo"; }
            else if (/PDF/i.test(links)) { cls = "report"; text = "Report"; }
            const chip = document.createElement("span");
            chip.className = "chip " + cls;
            chip.textContent = text;
            const h3 = card.querySelector("h3");
            if (h3) card.insertBefore(chip, h3);
        });
    }


    // ---- Problem / Solution / Role (edit the text here) ----
    const details = {
        "Clarity": {
            problem: "People often struggle to put a name to what they feel.",
            solution: "A journal that guides users to name emotions one word at a time, with AI-based insight.",
            role: ""   // <- write your role, e.g. "SwiftUI · UI"
        },
        "Planto": {
            problem: "It is easy to forget when each plant needs water.",
            solution: "Watering reminders, plant details and progress tracking in one place.",
            role: "SwiftUI · MVVM"
        },
        "Sales Dashboard": {
            problem: "Sales, cost and profit data is hard to read in raw tables.",
            solution: "An interactive view by customer, product price and state.",
            role: "Data analysis · Power BI"
        },
        "Cookie Orders Dashboard": {
            problem: "Shipment and order trends are hard to spot across states and customers.",
            solution: "A dashboard tracking shipments over time and revenue by state and customer.",
            role: "Data analysis · Power BI"
        },
        "Planty": {
            problem: "Online plant shopping can feel cluttered and confusing.",
            solution: "A clean flow from browsing to product details, checkout and confirmation.",
            role: "UI/UX design · Figma"
        },
        "Plant Disease Classifier": {
            problem: "Plant diseases are hard to identify early by eye.",
            solution: "A model that classifies leaf photos across 38 classes with 97.51% test accuracy.",
            role: "ML · Python · TensorFlow"
        }
    };

    function addDetails() {
        view.querySelectorAll(".project:not(.exp):not(.cert)").forEach(function (card) {
            if (card.querySelector(".psr")) return;
            const h3 = card.querySelector("h3");
            const d = h3 && details[h3.textContent.trim()];
            if (!d) return;
            const row = function (label, text) {
                return text ? '<div><b>' + label + '</b><span>' + text + '</span></div>' : "";
            };
            const box = document.createElement("div");
            box.className = "psr";
            box.innerHTML = row("Problem", d.problem) + row("Solution", d.solution) + row("My role", d.role);
            const tech = card.querySelector(".tech");
            const about = h3.nextElementSibling;
            const more = document.createElement("div");
            more.className = "more";
            if (about && about !== tech) more.appendChild(about);
            more.appendChild(box);
            if (tech) card.insertBefore(more, tech);

            // click the title to show / hide the details (like Experience)
            h3.classList.add("toggle");
            h3.setAttribute("role", "button");
            h3.setAttribute("aria-expanded", "false");
            h3.tabIndex = 0;
            const flip = function () {
                const open = card.classList.toggle("open");
                h3.setAttribute("aria-expanded", open ? "true" : "false");
            };
            h3.addEventListener("click", flip);
            h3.addEventListener("keydown", function (e) {
                if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); }
            });
        });
    }

    // ---- keyboard access for the menu and experience cards ----
    document.querySelectorAll(".sidebar li").forEach(function (li) {
        li.setAttribute("role", "button");
        li.tabIndex = 0;
        li.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); li.click(); }
        });
    });

    function addKeyboardToExp() {
        view.querySelectorAll(".exp-head").forEach(function (h) {
            if (h.dataset.kb) return;
            h.dataset.kb = "1";
            h.setAttribute("role", "button");
            h.tabIndex = 0;
            h.addEventListener("keydown", function (e) {
                if (e.key === "Enter" || e.key === " ") { e.preventDefault(); h.click(); }
            });
        });
    }

    new MutationObserver(updateCrumb).observe(status, { childList: true, characterData: true, subtree: true });
    new MutationObserver(function () { addChips(); addDetails(); addKeyboardToExp(); }).observe(view, { childList: true });
    updateCrumb();
    addChips();
    addDetails();
})();

// ===== Experience timeline: click a title to show / hide details =====
(function () {
    const view = document.getElementById("projects-view");

    function flip(top) {
        const item = top.closest(".xp-item");
        const open = item.classList.toggle("open");
        top.setAttribute("aria-expanded", open ? "true" : "false");
    }

    view.addEventListener("click", function (e) {
        const top = e.target.closest(".xp-top[role='button']");
        if (top) flip(top);
    });

    view.addEventListener("keydown", function (e) {
        const top = e.target.closest(".xp-top[role='button']");
        if (top && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); flip(top); }
    });
})();

// ===== "Get in touch" button opens the Contact page =====
document.getElementById("projects-view").addEventListener("click", function (e) {
    const go = e.target.closest("[data-go]");
    if (!go) return;
    e.preventDefault();
    const target = document.querySelector('.sidebar li[data-file="' + go.dataset.go + '"]');
    if (target) target.click();
});

// ===== CV menu: choose between the iOS CV and the AI & Data CV =====
(function () {
    function closeAll() {
        document.querySelectorAll(".cv-wrap.open").forEach(function (w) {
            w.classList.remove("open");
            w.querySelector(".cv-btn").setAttribute("aria-expanded", "false");
        });
    }
    document.addEventListener("click", function (e) {
        const btn = e.target.closest(".cv-wrap > .cv-btn");
        if (btn) {
            const wrap = btn.parentElement;
            const wasOpen = wrap.classList.contains("open");
            closeAll();
            if (!wasOpen) {
                wrap.classList.add("open");
                btn.setAttribute("aria-expanded", "true");
            }
            return;
        }
        if (!e.target.closest(".cv-menu")) closeAll();
    });
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeAll();
    });
})();
