// I18n module: translation map and language toggle.
const translations = {
  "pt-BR": {
    "meta.title": "Portfólio | Klaymon Araujo",
    brand: "Klaymon Araujo",
    "nav.projects": "Projetos",
    "nav.certificates": "Certificados",
    "nav.about": "Sobre",
    "nav.contact": "Contato",
    "buttons.theme": "Tema",
    "hero.eyebrow": "Desenvolvedor Full Stack",
    "hero.title":
      "Crio soluções digitais modernas que unem design, performance e estratégia.",
    "hero.subtitle":
      "Transformo ideias em produtos escaláveis, responsivos e otimizados para gerar impacto real.",
    "hero.cta": "Ver projetos",
    "hero.ctaSecondary": "Fale comigo",
    "hero.highlight1.title": "+1 ano",
    "hero.highlight1.text": "Criando produtos digitais",
    "hero.highlight2.title": "1 projeto",
    "hero.highlight2.text": "Entregues com impacto",
    "hero.cardTitle": "Stack principal",
    "projects.eyebrow": "Projetos",
    "projects.title": "Cases recentes",
    "projects.subtitle":
      "Cards interativos com foco em impacto, métricas e tecnologia.",
    "projects.card1.title": "Plataforma Financeira",
    "projects.card1.text":
      "Dashboard minimalista com insights em tempo real e experiência mobile-first.",
    "projects.card2.title": "Agência Criativa",
    "projects.card2.text":
      "Site institucional com identidade forte, animações suaves e alta performance.",
    "projects.card3.title": "App de Produtividade",
    "projects.card3.text":
      "Interface clean com foco em organização, microinterações e clareza visual.",
    "certificates.eyebrow": "Certificados",
    "certificates.title": "Meus Certificados",
    "certificates.subtitle":
      "Certificações e cursos que comprovam minha evolução e dedicação na área de tecnologia.",
    "certificates.institution": "Instituição:",
    "certificates.hours": "Carga Horária:",
    "certificates.date": "Conclusão:",
    "certificates.view": "Ver Certificado",
    "certificates.validate": "Validar",
    "skills.eyebrow": "Habilidades",
    "skills.title": "Stack Tecnológica",
    "skills.subtitle":
      "Tecnologias e ferramentas que utilizo no desenvolvimento de produtos digitais.",
    "skills.frontend.title": "Frontend",
    "skills.frontend.text": "HTML, CSS, JavaScript, UI/UX",
    "skills.backend.title": "Backend",
    "skills.backend.text": "Python, Flask",
    "skills.tools.title": "Ferramentas",
    "skills.tools.text": "Git, GitHub, Figma",
    "about.eyebrow": "Sobre",
    "about.title": "Perfil profissional",
    "about.text1":
      "Desenvolvedor Full Stack focado em interfaces modernas, performance otimizada e experiências centradas no usuário. Transformo ideias em soluções digitais funcionais e escaláveis.",
    "about.text2":
      "Experiência com HTML, CSS, JavaScript e Python, criando aplicações prontas para produção e integração com backend. Código limpo, organização e foco em qualidade fazem parte do meu processo.",
    "about.stat1": "Layout responsivo",
    "about.stat2": "Compromisso com qualidade",
    "about.stat3": "Experiências centradas",
    "contact.eyebrow": "Contato",
    "contact.title": "Vamos conversar",
    "contact.text":
      "Aberto a projetos, freelas ou oportunidades remotas. Envie uma mensagem e retorno rapidamente.",
    "contact.form.name": "Nome",
    "contact.form.email": "Email",
    "contact.form.message": "Mensagem",
    "contact.form.namePlaceholder": "Seu nome",
    "contact.form.emailPlaceholder": "Seu email",
    "contact.form.messagePlaceholder": "Conte sobre seu projeto",
    "contact.form.cta": "Enviar mensagem",
    "footer.text": "© 2026 Klaymon Araujo. Todos os direitos reservados.",
    "footer.note": "Feito com HTML, CSS e JS.",
  },
  "en-US": {
    "meta.title": "Portfolio | Klaymon Araujo",
    brand: "Klaymon Araujo",
    "nav.projects": "Projects",
    "nav.certificates": "Certificates",
    "nav.about": "About",
    "nav.contact": "Contact",
    "buttons.theme": "Theme",
    "hero.eyebrow": "Full Stack Developer",
    "hero.title":
      "I craft modern digital solutions that connect design, performance, and strategy.",
    "hero.subtitle":
      "I turn ideas into scalable, responsive products optimized to drive real impact.",
    "hero.cta": "View projects",
    "hero.ctaSecondary": "Contact me",
    "hero.highlight1.title": "1+ years",
    "hero.highlight1.text": "Building digital products",
    "hero.highlight2.title": "1 project",
    "hero.highlight2.text": "Delivered with impact",
    "hero.cardTitle": "Main stack",
    "projects.eyebrow": "Projects",
    "projects.title": "Recent work",
    "projects.subtitle":
      "Interactive cards focused on impact, metrics, and technology.",
    "projects.card1.title": "Finance Platform",
    "projects.card1.text":
      "Minimal dashboard with real-time insights and a mobile-first experience.",
    "projects.card2.title": "Creative Agency",
    "projects.card2.text":
      "Brand-focused website with smooth animations and high performance.",
    "projects.card3.title": "Productivity App",
    "projects.card3.text":
      "Clean interface with organization, micro-interactions, and visual clarity.",
    "certificates.eyebrow": "Certificates",
    "certificates.title": "My Certificates",
    "certificates.subtitle":
      "Certifications and courses that demonstrate my evolution and dedication in technology.",
    "certificates.institution": "Institution:",
    "certificates.hours": "Duration:",
    "certificates.date": "Completed:",
    "certificates.view": "View Certificate",
    "certificates.validate": "Validate",
    "skills.eyebrow": "Skills",
    "skills.title": "Tech Stack",
    "skills.subtitle":
      "Technologies and tools I use to build digital products.",
    "skills.frontend.title": "Frontend",
    "skills.frontend.text": "HTML, CSS, JavaScript, UI/UX",
    "skills.backend.title": "Backend",
    "skills.backend.text": "Python, Flask",
    "skills.tools.title": "Tools",
    "skills.tools.text": "Git, GitHub, Figma",
    "about.eyebrow": "About",
    "about.title": "Professional profile",
    "about.text1":
      "Full Stack developer focused on modern interfaces, optimized performance, and user-centered experiences. I turn ideas into functional, scalable digital solutions.",
    "about.text2":
      "Experience with HTML, CSS, JavaScript, and Python, building production-ready apps with backend integration. Clean code, organization, and quality are part of my process.",
    "about.stat1": "Responsive layout",
    "about.stat2": "Quality-driven",
    "about.stat3": "Human-centered UX",
    "contact.eyebrow": "Contact",
    "contact.title": "Let's talk",
    "contact.text":
      "Open to projects, freelance work, or remote opportunities. Send a message and I will reply quickly.",
    "contact.form.name": "Name",
    "contact.form.email": "Email",
    "contact.form.message": "Message",
    "contact.form.namePlaceholder": "Your name",
    "contact.form.emailPlaceholder": "Your email",
    "contact.form.messagePlaceholder": "Tell me about your project",
    "contact.form.cta": "Send message",
    "footer.text": "© 2026 Klaymon Araujo. All rights reserved.",
    "footer.note": "Built with HTML, CSS, and JS.",
  },
};

const langToggle = document.getElementById("langToggle");
const html = document.documentElement;
const storedLang = localStorage.getItem("lang") || "pt-BR";

function normalizeLang(lang) {
  return lang === "en-US" ? "en" : "pt-BR";
}

function setLanguage(lang) {
  const dict = translations[lang];
  if (!dict) {
    return;
  }

  html.setAttribute("lang", normalizeLang(lang));
  localStorage.setItem("lang", lang);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const attr = el.getAttribute("data-i18n-attr");
    const value = dict[key];

    if (value === undefined) {
      console.warn(`Missing translation key: ${key}`);
      return;
    }

    if (attr) {
      el.setAttribute(attr, value);
      return;
    }

    el.textContent = value;
  });

  if (langToggle) {
    langToggle.textContent = lang === "pt-BR" ? "EN" : "PT";
  }
}

setLanguage(storedLang);

if (langToggle) {
  langToggle.addEventListener("click", () => {
    const nextLang = html.getAttribute("lang") === "pt-BR" ? "en-US" : "pt-BR";
    setLanguage(nextLang);
  });
}
