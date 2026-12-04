// Single source of truth for the whole site. Edit here, every section updates.

export const BASE_PATH = "/Ravikiran_Portfolio";
export const asset = (p: string) => `${BASE_PATH}${p}`;

export type Project = {
    slug: string;
    index: string;
    name: string;
    kind: string;
    headline: string;
    summary: string;
    highlights: string[];
    stack: string[];
    flow: string[];
    github?: string;
    extra?: { label: string; href: string };
    accent?: string;
    featured?: boolean;
};

export const content = {
    personal: {
        name: "Ravikiran Edaboina",
        handle: "ravikiran.dev",
        firstName: "Ravikiran",
        role: "Forward Deployed Engineer · AI Builder",
        location: "Hyderabad, Telangana, India",
        email: "ravikiran.workmail@gmail.com",
        phone: "+91 9652668815",
        phoneHref: "tel:+919652668815",
        photo: asset("/ravi-hd.webp"),
        photoFallback: asset("/ravi-hd.jpg"),
        resume: asset("/resume.pdf"),
        status: "Open to AI / FDE roles",
        heroLines: ["I SHIP AI", "THAT WORKS IN", "THE REAL WORLD."],
        heroSub:
            "Forward Deployed Engineer and CSE undergrad. I take AI products from idea to deployment: Python model backends, vision-language models, and the interfaces people actually use.",
        aboutLead:
            "I'm Ravikiran, a Computer Science (Cyber Security) student from Hyderabad who builds AI products end to end.",
        aboutBody: [
            "I built Dr.Care, an AI medical assistant that reads X-rays with vision-language models, and I currently deploy software for clients at Jobflex, an Australian startup.",
            "I care about AI that holds up in messy, real-world conditions, not just in demos. That means talking to the people who use it, fixing what breaks on live deployments, and feeding what I learn back into the product.",
        ],
        facts: [
            { value: "CSE", label: "Cyber Security" },
            { value: "FDE", label: "@ Jobflex (AU)" },
            { value: "AI", label: "Builder" },
            { value: "HYD", label: "India" },
            { value: "2004", label: "Born" },
            { value: "MOVIES · CODE", label: "Hobbies" },
        ],
    },

    experience: [
        {
            role: "Forward Deployed Engineer",
            company: "Jobflex Pty Ltd",
            place: "Australia · Remote",
            dates: "Oct 2026 — Present",
            current: true,
            points: [
                "Work directly with clients to understand their requirements, then deploy and configure the product for their workflows.",
                "Build, debug, and ship fixes and integrations on live client deployments.",
                "Pass product feedback from the field back to the core engineering team.",
            ],
        },
        {
            role: "Community Manager Intern",
            company: "Student Tribe",
            place: "Hyderabad",
            dates: "Aug 2024 — Nov 2025",
            current: false,
            points: [
                "Managed the student community's events, queries, and communication channels.",
                "Worked with cross-functional teams to run campus events, improving participation and keeping events running smoothly.",
            ],
        },
    ],

    projects: [
        {
            slug: "dr-care",
            index: "01",
            name: "DR.CARE",
            kind: "AI MEDICAL ASSISTANT",
            headline: "Vision-language AI that reads X-rays and talks you through symptoms",
            summary:
                "An AI medical assistant: upload an X-ray or scan, click where it hurts on a 3D body, talk to it by voice, and walk away with a PDF consultation report.",
            highlights: [
                "FastAPI backend sends uploaded X-rays to Llama 4 Scout (vision) with Base64 encoding and Pydantic validation",
                "Llama 3.3 70B handles symptom diagnosis with per-patient session context",
                "Three.js 3D body map converts a click into an anatomical region",
                "Voice in / voice out (Web Speech API) and auto-generated PDF reports (jsPDF)",
            ],
            stack: ["Python", "FastAPI", "Groq API", "Llama 4 Vision", "React", "Vite", "Three.js", "Tailwind CSS"],
            flow: ["Upload / Voice", "FastAPI + Pydantic", "Llama 4 Scout", "Llama 3.3 70B", "PDF Report"],
            github: "https://github.com/Bit-logger/dr-care",
            accent: "#ff4d17",
            featured: true,
        },
        {
            slug: "campusbuzz",
            index: "02",
            name: "CAMPUSBUZZ",
            kind: "CAMPUS SUPER-APP",
            headline: "One app for campus life: marketplace, gigs, feed, and team-ups",
            summary:
                "A mobile-first hub where students buy and sell, find gig work, find hackathon partners, swap skills, share moments, and report campus issues.",
            highlights: [
                "Marketplace, Gig Works, DevMatch partner finder, and Skill Swap",
                "Campus feed with images, likes, and nested comments",
                "Academic calendar and categorized issue reporting",
                "Email-based authentication with Supabase Auth",
            ],
            stack: ["React", "JavaScript", "Supabase", "Supabase Auth"],
            flow: ["Student", "React App", "Supabase Auth", "Postgres", "Live Feed"],
            github: "https://github.com/Bit-logger/campusbuzz",
            extra: { label: "Landing page", href: "https://github.com/Bit-logger/campusbuzzpage" },
            accent: "#f5b400",
            featured: true,
        },
        {
            slug: "lucy-ai",
            index: "03",
            name: "LUCY AI",
            kind: "AI MENTOR APP",
            headline: "A 6-month AI mentor for aspiring engineers, in your pocket",
            summary:
                "An Android app that guides engineers through a personalized roadmap across Python, DSA, and ML with daily topics, exams, and an AI chatbot mentor.",
            highlights: [
                "Daily topic assignments and exams along a 6-month roadmap",
                "AI mentor chat powered by Groq-hosted Llama models and Gemini",
                "Android builds automated with a GitHub Actions workflow",
            ],
            stack: ["React Native", "Expo", "TypeScript", "Groq SDK", "Gemini API", "GitHub Actions"],
            flow: ["Learner", "Expo App", "Roadmap Engine", "LLM Mentor", "Daily Exam"],
            github: "https://github.com/Bit-logger/lucy-ai-app",
            accent: "#9b5cff",
        },
        {
            slug: "monsoon-alert",
            index: "04",
            name: "MONSOON ALERT",
            kind: "SMART-CITY FLOOD MONITOR",
            headline: "Citizen-reported waterlogging, mapped in real time",
            summary:
                "Maps citizen-reported waterlogging, clogged drains, and high-risk zones on Google Maps so commuters and city authorities can respond early.",
            highlights: [
                "Geotagged reports collected, stored, and served in real time",
                "High-risk zones visualised on Google Maps",
                "Backend on Node.js / Express with a Supabase database",
            ],
            stack: ["JavaScript", "React", "Node.js", "Express", "Supabase", "Google Maps API"],
            flow: ["Citizen Report", "Express API", "Supabase", "Realtime", "Google Maps"],
            github: "https://github.com/Bit-logger/monsoon-prototype",
            accent: "#00a3a3",
        },
        {
            slug: "ashta-chemma",
            index: "05",
            name: "ASHTA CHEMMA",
            kind: "MOBILE GAME",
            headline: "The traditional Indian board game, rebuilt for mobile",
            summary:
                "A digital take on the classic Telugu board game with a custom board, bangle and pebble pieces, dice rolls, and sound effects.",
            highlights: [
                "Custom board and piece components",
                "Dice and move sound effects with haptic tabs",
                "Built with Expo and TypeScript, packaged with EAS",
            ],
            stack: ["React Native", "Expo", "TypeScript", "EAS"],
            flow: ["Roll Dice", "Game Rules", "Move Piece", "Capture", "Win"],
            github: "https://github.com/Bit-logger/Ashta_chemma",
            accent: "#d43f8d",
        },
    ] as Project[],

    // The interactive architecture walk-through (Dr.Care)
    architecture: {
        title: "HOW AN X-RAY BECOMES A DIAGNOSIS.",
        intro: "The request path inside Dr.Care. Click any step to see what runs there and what the data looks like.",
        nodes: [
            {
                id: "01",
                name: "USER INPUT",
                tech: "React · Three.js · Web Speech",
                body: "The user uploads an X-ray, clicks a body region on the 3D model, or speaks their symptoms. The click's 3D coordinates are mapped to an anatomical region.",
                payload: `{\n  "region": "chest",\n  "symptoms": "sharp pain when breathing",\n  "image": "data:image/png;base64,iVBOR..."\n}`,
                techs: ["React", "Three.js", "Web Speech API"],
            },
            {
                id: "02",
                name: "API LAYER",
                tech: "FastAPI · Pydantic",
                body: "FastAPI receives the request and Pydantic validates every field before anything reaches a model, so bad input fails fast with a clear error.",
                payload: `class Consult(BaseModel):\n    session_id: str\n    region: str | None\n    symptoms: str\n    image_b64: str | None`,
                techs: ["Python", "FastAPI", "Pydantic"],
            },
            {
                id: "03",
                name: "VISION ANALYSIS",
                tech: "Llama 4 Scout · Groq",
                body: "If an image is attached, the Base64 scan is sent to the Llama 4 Scout vision-language model to describe findings and abnormalities.",
                payload: `{\n  "model": "llama-4-scout",\n  "findings": ["possible opacity, lower right lobe"]\n}`,
                techs: ["Groq API", "Llama 4 Vision"],
            },
            {
                id: "04",
                name: "DIAGNOSIS + CONTEXT",
                tech: "Llama 3.3 70B · Session memory",
                body: "Llama 3.3 70B reasons over the symptoms, the vision findings, and the patient's earlier messages in this session so follow-up answers stay consistent.",
                payload: `session["p_42"].history += [\n  {"role": "user", "content": "..."},\n  {"role": "assistant", "content": "..."}\n]`,
                techs: ["Llama 3.3 70B", "Session context"],
            },
            {
                id: "05",
                name: "RESPONSE",
                tech: "Text · Voice · PDF",
                body: "The answer is shown in chat, read aloud with speech synthesis, and can be exported as a structured PDF consultation report to share with a doctor.",
                payload: `jsPDF().text("Consultation Report", 10, 10)\n  .save("dr-care-report.pdf")`,
                techs: ["jsPDF", "Speech Synthesis", "Vercel"],
            },
        ],
    },

    journey: [
        {
            n: "01",
            stage: "FOUNDATION",
            short: "School",
            year: "2021",
            title: "SSC · 10.0 GPA",
            place: "TMRS Chandrayangutta Boys-1",
            body: "Finished school with a perfect 10.0 GPA, and got curious about how computers actually work.",
            skills: ["Maths", "Logic", "Curiosity"],
            unlocked: [],
        },
        {
            n: "02",
            stage: "SCIENCE",
            short: "Intermediate",
            year: "2021 — 2023",
            title: "Intermediate (MPC) · 76.9%",
            place: "TSMS Junior College",
            body: "Maths, Physics, Chemistry. Built the problem-solving base that programming sits on.",
            skills: ["Maths", "Physics", "Problem solving"],
            unlocked: [],
        },
        {
            n: "03",
            stage: "CODE",
            short: "B.Tech",
            year: "2023 — 2027",
            title: "B.Tech CSE (Cyber Security) · 7.3 CGPA",
            place: "Sree Dattha Group of Institutions",
            body: "Started with C, Java, and Python, then moved to the web and databases. Built my first full-stack apps.",
            skills: ["C", "Java", "Python", "JavaScript", "MySQL"],
            unlocked: ["First full-stack web apps"],
        },
        {
            n: "04",
            stage: "LEAD",
            short: "Community",
            year: "2024 — 2025",
            title: "Community, clubs & hackathons",
            place: "Student Tribe · College",
            body: "Ran a student community at Student Tribe, led college clubs, and organised a 600+ participant hackathon while competing in national-level ones.",
            skills: ["Leadership", "Events", "Communication"],
            unlocked: ["Monsoon Alert", "CampusBuzz"],
        },
        {
            n: "05",
            stage: "INTELLIGENCE",
            short: "AI",
            year: "2025 — 2026",
            title: "AI systems: vision, LLMs, RAG",
            place: "Self-driven projects",
            body: "Went deep on AI: vision-language models, LLM apps with session memory, voice interfaces, and AI-powered mobile apps.",
            skills: ["TensorFlow", "PyTorch", "FastAPI", "LLM APIs", "Three.js", "React Native"],
            unlocked: ["Dr.Care", "Lucy AI", "Ashta Chemma"],
        },
        {
            n: "06",
            stage: "DEPLOYMENT",
            short: "FDE",
            year: "Oct 2026 — Now",
            title: "Forward Deployed Engineer",
            place: "Jobflex Pty Ltd, Australia (Remote)",
            body: "Now shipping software for real clients: scoping their needs, deploying and configuring the product, and fixing live issues.",
            skills: ["Client delivery", "Integrations", "Debugging in production"],
            unlocked: ["Live client deployments"],
            active: true,
        },
    ],

    skills: {
        LANGUAGES: ["Python", "JavaScript", "TypeScript", "Java", "C"],
        "AI / ML": ["PyTorch", "TensorFlow", "scikit-learn", "NumPy", "Pandas", "Matplotlib", "LLM APIs", "Vision-Language Models"],
        FRAMEWORKS: ["FastAPI", "Node.js", "Express", "React", "Next.js", "Vite", "React Native", "Expo", "Three.js", "Tailwind CSS"],
        "DATA & CLOUD": ["Supabase", "Firebase", "MySQL", "Vercel", "Google Cloud"],
        TOOLS: ["Git", "GitHub", "GitHub Actions", "Botpress", "Google Maps API", "Figma", "Jupyter"],
    } as Record<string, string[]>,

    certifications: [
        { title: "Python Programming", issuer: "SkillLearn", date: "2024" },
        { title: "Prompt Engineering", issuer: "Deloitte", date: "2025" },
        { title: "AI & Machine Learning", issuer: "Edunet Foundation", date: "2025" },
        { title: "Innovation Council Certification", issuer: "Institution's Innovation Council (IIC)", date: "2025" },
    ],

    achievements: [
        { value: "600+", title: "Hackathon organiser", body: "Ran a college-level hackathon with 600+ participants." },
        { value: "3", title: "Hackathons competed", body: "2 national-level and 1 inter-college hackathon." },
        { value: "EX-PRES", title: "College clubs", body: "Led student initiatives and club activities." },
        { value: "AMBASSADOR", title: "Student Tribe", body: "Represented and grew the student community." },
        { value: "OUTREACH", title: "Community work", body: "Drug awareness programs and cybersecurity workshops." },
    ],

    socials: {
        github: "https://github.com/Bit-logger",
        linkedin: "https://www.linkedin.com/in/ravikiran-edaboina/",
        twitter: "https://x.com/sos_ethan",
        instagram: "https://www.instagram.com/iyk_kiran",
    },
};
