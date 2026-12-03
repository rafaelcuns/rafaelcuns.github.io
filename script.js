const translations = {
    pt: {
        nfcPill: "EMERGÊNCIA",
        eyebrow: "// PORTFÓLIO & LINKS",
        role: "Engenheiro de IA Full-Stack e de Sistemas Agenticos",
        bio: "Focado em aplicações web modernas e Progressive Web Apps (PWA), integrando fluxos com agentes de IA para construir software rápido e funcional. Graduando em Ciência da Computação (UFF) e Técnico em Informática (IFRJ).",
        projectsTitle: "02 // PROJETOS",
        viewAll: "ver todos →",
        proj1Title: "Totem de Acessibilidade em Libras",
        proj1Desc: "Totem interativo de acessibilidade e informação em Língua Brasileira de Sinais desenvolvido como Trabalho de Conclusão de Curso.",
        proj2Title: "pykey — Keylogger em Python",
        proj2Desc: "Ferramenta de estudo em Python com captura de eventos e envio automatizado via serviço de e-mail.",
        proj3Title: "Campus Car (iOS)",
        proj3Desc: "Aplicativo de carona interno para campus universitário desenvolvido no projeto Novos Negócios em TIC.",
        bgTitle: "01 // FORMAÇÃO & ATUAÇÃO",
        edu1Title: "Ciência da Computação — UFF",
        edu1Desc: "Graduação em andamento · Universidade Federal Fluminense",
        edu2Title: "Técnico em Informática — IFRJ",
        edu2Desc: "Instituto Federal do Rio de Janeiro",
        edu3Title: "Projetos Maker com Arduino",
        edu3Desc: "Ajudante técnico no desenvolvimento de protótipos e hardware",
        linksTitle: "03 // LINKS",
        ytMeta: "4 canais",
        otherLinksLabel: "Outros links",
        scratchLink: "↳ Meu primeiro jogo Scratch",
        nfcModalTitle: "FICHA DE EMERGÊNCIA // NFC",
        medNameLabel: "NOME COMPLETO",
        medBloodLabel: "TIPO SANGUÍNEO",
        medAllergyLabel: "ALERGIAS",
        medAllergyValue: "Corticoide",
        medCondLabel: "CONDIÇÃO MÉDICA",
        medCondValue: "Glaucoma",
        medInsLabel: "PLANO DE SAÚDE"
    },
    en: {
        nfcPill: "EMERGENCY",
        eyebrow: "// PORTFOLIO & LINKS",
        role: "Full-Stack AI & Agentic Systems Engineer",
        bio: "Focused on modern web applications and Progressive Web Apps (PWA), leveraging AI agent workflows to build fast and functional software. Computer Science undergraduate (UFF) and IT Technician (IFRJ).",
        projectsTitle: "02 // PROJECTS",
        viewAll: "view all →",
        proj1Title: "Libras Accessibility Totem",
        proj1Desc: "Interactive accessibility and information kiosk in Brazilian Sign Language (Libras), developed as a technical final project.",
        proj2Title: "pykey — Python Keylogger",
        proj2Desc: "Educational Python tool featuring event capture and automated email reporting.",
        proj3Title: "Campus Car (iOS)",
        proj3Desc: "Internal university carpooling iOS app developed for the Novos Negócios em TIC program.",
        bgTitle: "01 // EDUCATION & BACKGROUND",
        edu1Title: "Computer Science — UFF",
        edu1Desc: "B.Sc. in progress · Fluminense Federal University",
        edu2Title: "IT Technician — IFRJ",
        edu2Desc: "Federal Institute of Rio de Janeiro",
        edu3Title: "Arduino Maker Projects",
        edu3Desc: "Technical assistant in hardware prototyping and electronics",
        linksTitle: "03 // LINKS",
        ytMeta: "4 channels",
        otherLinksLabel: "Other links",
        scratchLink: "↳ My first Scratch game",
        nfcModalTitle: "EMERGENCY MEDICAL ID // NFC",
        medNameLabel: "FULL NAME",
        medBloodLabel: "BLOOD TYPE",
        medAllergyLabel: "ALLERGIES",
        medAllergyValue: "Corticosteroids",
        medCondLabel: "MEDICAL CONDITION",
        medCondValue: "Glaucoma",
        medInsLabel: "HEALTH INSURANCE"
    }
};

const BRAZIL_TIMEZONES = new Set([
    "America/Sao_Paulo",
    "America/Fortaleza",
    "America/Recife",
    "America/Bahia",
    "America/Belem",
    "America/Manaus",
    "America/Cuiaba",
    "America/Porto_Velho",
    "America/Rio_Branco",
    "America/Maceio",
    "America/Araguaina",
    "America/Santarem",
    "America/Boa_Vista",
    "America/Campo_Grande",
    "America/Noronha"
]);

function detectInitialLang() {
    const lang = (navigator.language || "").toLowerCase();
    if (lang.startsWith("pt")) return "pt";

    try {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
        if (BRAZIL_TIMEZONES.has(tz)) return "pt";
    } catch (_) {
        // Ignore Intl errors
    }
    return "en";
}

function applyLanguage(lang) {
    const dict = translations[lang] || translations.en;
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (!dict[key]) return;

        if (key === "ytMeta") {
            const btn = el.closest(".accordion-btn");
            const expanded = btn && btn.getAttribute("aria-expanded") === "true";
            el.textContent = `${dict[key]} [${expanded ? "-" : "+"}]`;
        } else {
            el.textContent = dict[key];
        }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });
}

function initAccordions(getCurrentLang) {
    document.querySelectorAll(".accordion-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const targetId = btn.getAttribute("data-target");
            const panel = document.getElementById(targetId);
            if (!panel) return;

            const isExpanded = btn.getAttribute("aria-expanded") === "true";
            const nextState = !isExpanded;
            btn.setAttribute("aria-expanded", String(nextState));
            panel.hidden = !nextState;

            const meta = btn.querySelector(".link-meta");
            if (meta) {
                const i18nKey = meta.getAttribute("data-i18n");
                if (i18nKey && translations[getCurrentLang()][i18nKey]) {
                    meta.textContent = `${translations[getCurrentLang()][i18nKey]} [${nextState ? "-" : "+"}]`;
                } else {
                    meta.textContent = `[${nextState ? "-" : "+"}]`;
                }
            }
        });
    });
}

function syncUrlModes() {
    const params = new URLSearchParams(window.location.search);
    const hash = window.location.hash.toLowerCase();

    const isNfc = params.get("nfc") === "1" || params.get("mode") === "nfc" || hash === "#nfc" || hash === "#emergency";
    const trigger = document.getElementById("nfc-trigger");
    if (trigger) {
        trigger.classList.toggle("hidden", !isNfc);
    }

    const isOutros = params.get("outros") === "1" || hash === "#outros";
    const extraLinks = document.getElementById("extra-links-accordion");
    if (extraLinks) {
        extraLinks.classList.toggle("hidden", !isOutros);
    }
}

function initNfcEmergency() {
    const trigger = document.getElementById("nfc-trigger");
    const modal = document.getElementById("nfc-modal");
    const closeBtn = document.getElementById("nfc-close");

    if (!trigger || !modal || !closeBtn) return;

    const openModal = () => {
        modal.classList.remove("hidden");
        closeBtn.focus();
    };

    const closeModal = () => {
        modal.classList.add("hidden");
        trigger.focus();
    };

    trigger.addEventListener("click", openModal);
    closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !modal.classList.contains("hidden")) {
            closeModal();
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    let currentLang = detectInitialLang();
    applyLanguage(currentLang);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            currentLang = btn.getAttribute("data-lang");
            applyLanguage(currentLang);
        });
    });

    initAccordions(() => currentLang);
    initNfcEmergency();
    syncUrlModes();
    window.addEventListener("hashchange", syncUrlModes);
});
