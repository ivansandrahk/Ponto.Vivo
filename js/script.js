const PONTOVIVO_V2_CONFIG = {
  whatsappNumero: "5584987065678",
  mensagemPadrao: "Olá! Vi o novo site da PontoVivo, testei os apps ao vivo e quero uma prévia para o meu negócio."
};

document.addEventListener("DOMContentLoaded", () => {
  const anoEl = document.getElementById("ano-atual");
  if (anoEl) anoEl.textContent = new Date().getFullYear();

  const buildWa = (msg) =>
    `https://wa.me/${PONTOVIVO_V2_CONFIG.whatsappNumero}?text=${encodeURIComponent(msg)}`;

  document.querySelectorAll("[data-whatsapp-link]").forEach((el) => {
    el.setAttribute("href", buildWa(PONTOVIVO_V2_CONFIG.mensagemPadrao));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  // Barra de progresso
  const progress = document.getElementById("scrollProgress");
  window.addEventListener("scroll", () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (progress && h > 0) progress.style.width = `${Math.min(100, (window.scrollY / h) * 100)}%`;
  }, { passive: true });

  // Scroll Reveal (seguro para saltos por âncora e mobile)
  const reveals = document.querySelectorAll(".reveal");
  const revealVisible = () => {
    reveals.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 120) el.classList.add("is-visible");
    });
  };
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.01, rootMargin: "0px 0px 80px 0px" });
    reveals.forEach((el) => io.observe(el));
    window.addEventListener("hashchange", () => setTimeout(revealVisible, 120));
    window.addEventListener("scroll", revealVisible, { passive: true });
    revealVisible();
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // Menu mobile
  const menuBtn = document.querySelector(".menu-toggle");
  const menuMobile = document.getElementById("menu-mobile");
  if (menuBtn && menuMobile) {
    menuBtn.addEventListener("click", () => {
      const open = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!open));
      menuMobile.hidden = open;
    });
    menuMobile.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        menuBtn.setAttribute("aria-expanded", "false");
        menuMobile.hidden = true;
      });
    });
  }

  // Bento Grid Interativo + iPhone Ao Vivo (estilo PULSE)
  const bentoCards = document.querySelectorAll(".bento-card");
  const liveFrame = document.getElementById("livePhoneFrame");
  const liveName = document.getElementById("livePhoneName");
  const liveExt = document.getElementById("livePhoneExternal");

  const selectBentoCard = (card) => {
    bentoCards.forEach((c) => c.classList.remove("active"));
    card.classList.add("active");
    const url = card.dataset.url;
    const name = card.dataset.name;
    if (liveFrame && url) liveFrame.src = url;
    if (liveName && name) liveName.textContent = name;
    if (liveExt && url) liveExt.href = url;
  };

  bentoCards.forEach((card) => {
    card.addEventListener("click", () => selectBentoCard(card));
  });

  // Filtros da barra de ícones PULSE
  const navBtns = document.querySelectorAll(".pulse-nav-btn");
  navBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      navBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      let firstVisible = null;
      bentoCards.forEach((card) => {
        const show = filter === "todos" || card.dataset.cat === filter;
        card.classList.toggle("hidden", !show);
        if (show && !firstVisible) firstVisible = card;
      });
      if (firstVisible) selectBentoCard(firstVisible);
    });
  });

  // 3D Tilt suave em desktop
  if (window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg)`;
      });
      card.addEventListener("mouseleave", () => { card.style.transform = ""; });
    });
  }

  // Pré-seleção de plano + Formulário WhatsApp
  const solucaoEl = document.getElementById("solucao");
  document.querySelectorAll("[data-solucao]").forEach((el) => {
    el.addEventListener("click", () => {
      if (solucaoEl && el.dataset.solucao) solucaoEl.value = el.dataset.solucao;
    });
  });

  const form = document.getElementById("form-contato");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nome = document.getElementById("nome").value.trim();
      const empresa = document.getElementById("empresa").value.trim();
      const segmento = document.getElementById("segmento").value.trim();
      const solucao = document.getElementById("solucao").value;
      const msg = [
        `Olá, PontoVivo! Sou *${nome}*.`,
        `Empresa: *${empresa}* (${segmento})`,
        `Interesse: *${solucao}*`,
        `Quero uma prévia personalizada para o meu negócio!`
      ].join("\n");
      window.open(buildWa(msg), "_blank", "noopener,noreferrer");
    });
  }
});
