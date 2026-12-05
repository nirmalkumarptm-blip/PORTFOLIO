
// =================================
// NIRMAL PORTFOLIO - JAVASCRIPT
// =================================


// SMOOTH SCROLLING

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener('click', function(e) {

        const target = document.querySelector(
            this.getAttribute('href')
        );

        if (target) {

            e.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

        }

    });

});


// =================================
// SCROLL REVEAL ANIMATION
// =================================

const sections = document.querySelectorAll(
    '.about, .skills, .projects, .education, .languages, .career, .contact'
);

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add('show');

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

sections.forEach(section => {

    observer.observe(section);

});


// =================================
// TYPING TEXT ANIMATION
// =================================

const typingText = document.getElementById("typing-text");

const words = [
    "Developer",
    "Web Designer",
    "Programmer",
    "Software Enthusiast",
    "Creative Thinker"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typingText) return;

    const currentWord = words[wordIndex];

    if (deleting) {

        charIndex--;

    } else {

        charIndex++;

    }

    typingText.textContent =
        currentWord.substring(0, charIndex);

    let speed = deleting ? 60 : 110;

    if (!deleting && charIndex === currentWord.length) {

        deleting = true;
        speed = 1500;

    }

    else if (deleting && charIndex === 0) {

        deleting = false;

        wordIndex = (wordIndex + 1) % words.length;

        speed = 400;

    }

    setTimeout(typeEffect, speed);

}

if (typingText) {

    typeEffect();

}



// =================================
// SKILL PROGRESS + COUNTER ANIMATION
// =================================

const skillSection = document.querySelector("#skills");

const skillObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            document.querySelectorAll(".skill-progress").forEach(bar => {

                const width = bar.getAttribute("data-width");

                if (width) {
                    bar.style.setProperty("--skill-width", width);
                    bar.classList.add("animate");
                }

            });

            document.querySelectorAll(".skill-percent").forEach(counter => {

                const target = Number(counter.dataset.percent);
                const duration = 1500;
                const startTime = performance.now();

                function updateCounter(currentTime) {

                    const progress = Math.min(
                        (currentTime - startTime) / duration,
                        1
                    );

                    const currentValue = Math.floor(target * progress);

                    counter.textContent = currentValue + "%";

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    }

                }

                requestAnimationFrame(updateCounter);

            });

            skillObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.3
});

if (skillSection) {
    skillObserver.observe(skillSection);
}


// =================================
// CONSOLE WELCOME MESSAGE
// =================================

console.log(
    "Welcome to Nirmal Portfolio!"
);

console.log(
    "Designed and Developed by Nirmal."
);


const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "Light Mode";
    } else {
        themeToggle.textContent = "Dark Mode";
    }
});



/* NIRMAL CINEMATIC INTRO */

window.addEventListener("load", function () {

    const pageLoader = document.getElementById("page-loader");

    if (pageLoader) {

        setTimeout(function () {
            pageLoader.classList.add("loader-hidden");
        }, 3200);

    }

});

/* =================================
   NIRMAL AI - CHAT FUNCTIONALITY
================================= */

(function () {

    const aiToggle = document.getElementById("ai-toggle");
    const aiChat = document.getElementById("ai-chat");
    const aiClose = document.getElementById("ai-close");
    const aiSend = document.getElementById("ai-send");
    const aiInput = document.getElementById("ai-user-input");
    const aiMessages = document.getElementById("ai-messages");

    if (!aiToggle || !aiChat) return;

 // =================================
// NIRMAL AI - MALE VOICE ENGINE
// =================================

const aiVoiceToggle = document.getElementById("ai-voice-toggle");

let aiVoiceEnabled = true;

function speakAI(message) {

    if (!aiVoiceEnabled || !("speechSynthesis" in window)) {
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(message);

    speech.lang = "en-IN";
    speech.rate = 0.90;
    speech.pitch = 0.75;
    speech.volume = 1;

    const voices = window.speechSynthesis.getVoices();

    const maleVoice = voices.find(voice =>
        voice.lang.toLowerCase().includes("en-in") &&
        /male|david|mark|ravi/i.test(voice.name)
    );

    if (maleVoice) {
        speech.voice = maleVoice;
    }

    window.speechSynthesis.speak(speech);
}   

// =================================
// NIRMAL AI - VOICE TOGGLE
// =================================

aiVoiceToggle.addEventListener("click", function () {

    aiVoiceEnabled = !aiVoiceEnabled;

    if (aiVoiceEnabled) {

        aiVoiceToggle.textContent = "VOICE ON";

    } else {

        aiVoiceToggle.textContent = "VOICE OFF";

        window.speechSynthesis.cancel();

    }

});    

    // =================================
// NIRMAL AI - 5 EXPRESSIONS
// =================================

function setAIExpression(expression) {

    aiToggle.classList.remove(
        "idle",
        "curious",
        "thinking",
        "happy",
        "concerned"
    );

    aiToggle.classList.add(expression);
}

// Default expression
setAIExpression("idle");

    aiToggle.addEventListener("click", function () {

    aiChat.classList.toggle("active");

    if (aiChat.classList.contains("active")) {
        setAIExpression("curious");
    } else {
        setAIExpression("idle");
    }

});

aiClose.addEventListener("click", function () {

    aiChat.classList.remove("active");
    setAIExpression("idle");

});

    // =================================
// AI TYPING EXPRESSION
// =================================

aiInput.addEventListener("input", function () {

    if (aiInput.value.trim() !== "") {
        setAIExpression("curious");
    } else if (!aiChat.classList.contains("active")) {
        setAIExpression("idle");
    }

});

    // ===============================
// AI MARKDOWN MESSAGE FORMATTER
// ===============================

function formatAIMessage(parent, message) {

    const formattedMessage = message
    .replace(/\s+(?=#{1,3}\s)/g, "\n")
    .replace(/\s+(?=\d+[\.)]\s)/g, "\n")
    .replace(/\s+(?=\*\*Step\s+\d+[:.)]?\*\*)/gi, "\n");

const lines = formattedMessage.split("\n");

    function addInlineText(element, text) {

        const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g);

        parts.forEach(part => {

            if (part.startsWith("**") && part.endsWith("**")) {

                const strong = document.createElement("strong");
                strong.textContent = part.slice(2, -2);
                element.appendChild(strong);

            } else if (part.startsWith("`") && part.endsWith("`")) {

                const code = document.createElement("code");
                code.textContent = part.slice(1, -1);
                element.appendChild(code);

            } else {

                element.appendChild(document.createTextNode(part));

            }

        });
    }

    let currentList = null;

    lines.forEach(line => {

        const trimmed = line.trim();

        if (!trimmed) {
            currentList = null;
            return;
        }

        let element;

        // HEADINGS
        if (/^#{1,3}\s/.test(trimmed)) {

            currentList = null;

            const level = Math.min(trimmed.match(/^#+/)[0].length + 2, 6);
            element = document.createElement("h" + level);

            addInlineText(element, trimmed.replace(/^#{1,3}\s/, ""));

            parent.appendChild(element);
            return;
        }

        // BULLET POINTS
        if (/^[-*]\s/.test(trimmed)) {

            if (!currentList || currentList.tagName !== "UL") {
                currentList = document.createElement("ul");
                parent.appendChild(currentList);
            }

            element = document.createElement("li");
            addInlineText(element, trimmed.replace(/^[-*]\s/, ""));
            currentList.appendChild(element);
            return;
        }

        // NUMBERED LIST
        if (/^\d+[\.)]\s/.test(trimmed)) {

            if (!currentList || currentList.tagName !== "OL") {
                currentList = document.createElement("ol");
                parent.appendChild(currentList);
            }

            element = document.createElement("li");
            addInlineText(element, trimmed.replace(/^\d+[\.)]\s/, ""));
            currentList.appendChild(element);
            return;
        }

        // NORMAL PARAGRAPH
        currentList = null;

        element = document.createElement("p");
        addInlineText(element, trimmed);
        parent.appendChild(element);

    });
}


// ===============================
// ADD AI MESSAGE
// ===============================

function addMessage(message, sender) {

    const div = document.createElement("div");

    div.className = "ai-message " + sender;

    formatAIMessage(div, message);

    aiMessages.appendChild(div);

    aiMessages.scrollTop = aiMessages.scrollHeight;
}

    function getAIResponse(question) {

        const q = question.toLowerCase();

        if (q.includes("name") || q.includes("who are you")) {
            return "I'm NIRMAL AI, the personal portfolio assistant of Nirmal.";
        }

        if (q.includes("education") || q.includes("college") || q.includes("degree")) {
            return "Nirmal completed BCA at SKSS Arts College in 2025 with 72%.";
        }

        if (q.includes("skill") || q.includes("technology")) {
            return "Nirmal works with Java, Python, HTML, CSS, JavaScript and Web Development.";
        }

        if (q.includes("project")) {
            return "Nirmal has three featured projects: Ancient Tamizhagam Map, JARVIS Personal Assistant and PRIYAM Recipe Website.";
        }

        if (q.includes("jarvis")) {
            return "JARVIS is Nirmal's personal AI assistant project, designed for voice interaction and smart commands. It is in development.";
        }

        if (q.includes("priyam")) {
            return "PRIYAM is a regional South Indian recipe website. You can visit it from the Projects section.";
        }

        if (q.includes("experience") || q.includes("job")) {
            return "Nirmal is working as a Data Entry Operator in the manufacturing industry and is also undergoing HR Department Training.";
        }

        if (q.includes("language")) {
            return "Nirmal knows Tamil and is learning Hindi and Kannada. English is also one of his languages.";
        }

        if (q.includes("contact") || q.includes("email")) {
            return "You can contact Nirmal at nirmalkumarptm@gmail.com.";
        }

        return "Thanks for your question! Please explore Nirmal's portfolio sections to learn more about his education, skills and projects.";
    }

    async function sendMessage() {

    const question = aiInput.value.trim();

    if (!question) return;

    addMessage(question, "user");
    aiInput.value = "";

    setAIExpression("thinking");    

    aiSend.disabled = true;
    aiSend.textContent = "Wait...";

    try {

        const response = await fetch(
            "https://nirmal-portfolio-ai.nirmalkumarptm.workers.dev/",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    message: question
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
    console.error("NIRMAL AI Error:", data);

    throw new Error(
        data.details?.error?.message ||
        data.error ||
        "HTTP " + response.status
    );
}

        addMessage(
            data.reply || "Sorry, no response received.",
            "bot"
        );

        setAIExpression("happy");

        speakAI(data.reply || "Sorry, no response received.");

    } catch (error) {

        console.error(error);

       addMessage(
    "AI Error: " + error.message,
    "bot"
);

     setAIExpression("concerned");   

    } finally {

        aiSend.disabled = false;
        aiSend.textContent = "Send";

    }
}

    aiSend.addEventListener("click", sendMessage);

    aiInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            sendMessage();
        }
    });

})();

// =================================
// PROJECT DETAILS POPUP
// =================================

const projectData = {

    tamizhagam: {
        category: "WEB DEVELOPMENT",
        title: "Ancient Tamizhagam Map",
        description: "An interactive historical map project exploring the ancient geography, kingdoms, rivers, important places and cultural heritage of ancient Tamizhagam.",
        tech: ["HTML", "CSS", "JavaScript"],
        status: "In Development"
    },

    jarvis: {
        category: "AI DEVELOPMENT",
        title: "JARVIS Personal Assistant",
        description: "A personal AI assistant designed for voice interaction, multilingual communication, online and offline commands, and smart assistant features.",
        tech: ["JavaScript", "Python", "Android"],
        status: "In Development"
    },

    priyam: {
        category: "WEBSITE DEVELOPMENT",
        title: "PRIYAM Recipe Website",
        description: "A regional recipe platform celebrating South Indian food, traditional recipes, cooking culture and the heritage of Tamil cuisine.",
        tech: ["HTML", "CSS", "JavaScript"],
        status: "Live Website"
    }

};

const projectModal = document.getElementById("project-modal");
const modalClose = document.getElementById("project-modal-close");

document.querySelectorAll(".project-details-btn").forEach(button => {

    button.addEventListener("click", () => {

        const project = projectData[button.dataset.project];

        if (!project || !projectModal) return;

        document.getElementById("modal-category").textContent = project.category;

        document.getElementById("modal-title").textContent = project.title;

        document.getElementById("modal-description").textContent = project.description;

        document.getElementById("modal-status").textContent = project.status;

        const techContainer = document.getElementById("modal-tech");

        techContainer.innerHTML = "";

        project.tech.forEach(technology => {

            const tag = document.createElement("span");

            tag.textContent = technology;

            techContainer.appendChild(tag);

        });

        projectModal.classList.add("active");

    });

});

function closeProjectModal() {

    projectModal.classList.remove("active");

}

if (modalClose) {
    modalClose.addEventListener("click", closeProjectModal);
}

if (projectModal) {

    projectModal.addEventListener("click", event => {

        if (event.target === projectModal) {
            closeProjectModal();
        }

    });

}

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeProjectModal();
    }

});

// ===============================
// GAMING MODAL FUNCTION
// ===============================

const gamingViewBtn = document.getElementById("gaming-view-btn");
const gamingModal = document.getElementById("gaming-modal");
const gamingCloseBtn = document.getElementById("gaming-close");

if (gamingViewBtn && gamingModal && gamingCloseBtn) {

    gamingViewBtn.addEventListener("click", function () {
        gamingModal.classList.add("active");
    });

    gamingCloseBtn.addEventListener("click", function () {
        gamingModal.classList.remove("active");
    });

    gamingModal.addEventListener("click", function (event) {
        if (event.target === gamingModal) {
            gamingModal.classList.remove("active");
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            gamingModal.classList.remove("active");
        }
    });

}

// ===============================
// MUSIC MODAL FUNCTION
// ===============================

const musicViewBtn = document.getElementById("music-view-btn");
const musicModal = document.getElementById("music-modal");
const musicCloseBtn = document.getElementById("music-close");

if (musicViewBtn && musicModal && musicCloseBtn) {

    musicViewBtn.addEventListener("click", function () {
        musicModal.classList.add("active");
    });

    musicCloseBtn.addEventListener("click", function () {
        musicModal.classList.remove("active");
    });

    musicModal.addEventListener("click", function (event) {
        if (event.target === musicModal) {
            musicModal.classList.remove("active");
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            musicModal.classList.remove("active");
        }
    });

}

// ===============================
// MOVIES MODAL FUNCTION
// ===============================

const moviesViewBtn = document.getElementById("movies-view-btn");
const moviesModal = document.getElementById("movies-modal");
const moviesCloseBtn = document.getElementById("movies-close");

if (moviesViewBtn && moviesModal && moviesCloseBtn) {

    moviesViewBtn.addEventListener("click", function () {
        moviesModal.classList.add("active");
    });

    moviesCloseBtn.addEventListener("click", function () {
        moviesModal.classList.remove("active");
    });

    moviesModal.addEventListener("click", function (event) {
        if (event.target === moviesModal) {
            moviesModal.classList.remove("active");
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            moviesModal.classList.remove("active");
        }
    });

}


/* VIRTUAL NIRMAL ROOM NAVIGATION */

document.querySelectorAll("[data-room]").forEach(button => {

    button.addEventListener("click", function () {

        const roomType = this.dataset.room;

        const roomTargets = {
            projects: "#projects",
            certificates: "#education",
            skills: "#skills",
            gaming: "#hobbies",
            music: "#hobbies"
        };

        const target = document.querySelector(roomTargets[roomType]);

        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

    });

});
