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
        title: "Apple Developer Academy | Tuwaiq",
        place: "intern",
        period: "Jul 2026 - now",
        summary: "Learning to design and build iOS apps through hands-on challenges and team projects.",
        points: [
            "Built Planto, a plant-care reminder app, with SwiftUI and MVVM",
            "Part of the teams behind Eleven and Clarity",
            "Turned Figma designs into working screens"
        ],
        tags: ["Swift", "SwiftUI", "MVVM", "Figma"]
    },
    {
        title: "Data Analyst Intern",
        place: "Jazan Chamber",
        period: "Jun - Aug 2025",
        summary: "Supported data analysis work during a summer internship.",
        points: [
            "Cleaned and prepared data for analysis"
        ],
        tags: ["Data cleaning", "Data analysis", "Power BI"]
    },
    {
        title: "Freelancer",
        place: "E-Learning Providers Platform",
        period: "Aug 2024 - Aug 2025",
        summary: "Freelance work with an e-learning platform."
    },
    {
        title: " Sky League Hackathon | Tuwaiq",
        place: "Participant",
        period: "2024",
        summary: "Joined Tuwaiq Academy's Sky League hackathon with a team.",
        points: [
            "Built an AI project that analyzes players and shots"
        ],
        tags: ["AI", "Sports analytics"]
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
        items: ["Swift", "SwiftUI", "MVVM", "Xcode"]
    },
    {
        title: "Design",
        icon: "🎨",
        items: ["Figma", "Sketch"]
    },
    {
        title: "Data",
        icon: "📊",
        items: ["Data cleaning", "Data analysis", "Data visualization", "Power BI", "Excel", "SQL", "Python"]
    },
    {
        title: "AI",
        icon: "🤖",
        items: ["Machine Learning", "Deep Learning", "Computer Vision", "NLP", "AI analysis", "Sports analytics"]
    }
];

const files = {
    contact: `// Contact.swift
let email = "lamyaomar.sa@gmail.com"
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

    projectsView.innerHTML = `
    <p class="file-comment">// About.swift</p>
    <div class="about">
        <section class="hero">
            <div class="avatar">
                <img src="images/avatar.png" alt="Lamya" onerror="this.style.display='none'">
            </div>
            <div class="hero-text">
                <h2>Hi, I'm Lamya! 👋</h2>
                <h3>iOS Developer · AI & Data</h3>
                <p>I enjoy turning ideas into useful and meaningful applications.</p>
                <a class="cv-btn" href="files/Lamya-Omar-CV.pdf" target="_blank" rel="noopener">Download CV ↓</a>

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
                    <p>iOS Developer Intern</p>
                    <p class="sub">Apple Developer Academy</p>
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
    const cards = experience.map(function (e) {
        const points = e.points
            ? "<ul>" + e.points.map(function (p) {
                return "<li>" + p + "</li>";
            }).join("") + "</ul>"
            : "";
        const tags = e.tags
            ? `<p class="tech">${e.tags.join(" · ")}</p>`
            : "";

        return `
        <article class="project exp">
            <div class="exp-head">
                <div>
                    <h3>${e.title}</h3>
                    <p>${e.place}</p>
                    <p class="tech">${e.period}</p>
                </div>
                <span class="chev">+</span>
            </div>
            <div class="details">
                <p>${e.summary}</p>
                ${points}
                ${tags}
            </div>
        </article>`;
    });

    const cols = window.matchMedia("(max-width: 700px)").matches ? 1 : 3;
    const columns = [];

    for (let i = 0; i < cols; i++) {
        columns.push("");
    }

    cards.forEach(function (card, i) {
        columns[i % cols] += card;
    });

    return '<p class="file-comment">// Experience.swift</p>'
        + '<div class="exp-grid">'
        + columns.map(function (c) {
            return '<div class="col">' + c + '</div>';
        }).join("")
        + '</div>';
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

    return '<p class="file-comment">// Skills.swift</p>'
        + '<div class="skills-grid">' + cards + '</div>';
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

    return '<p class="file-comment">// Certificates.swift</p>'
        + '<div class="cards">' + cards + '</div>';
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