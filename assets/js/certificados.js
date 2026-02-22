/**
 * Certificados - Modal/Lightbox para visualização ampliada
 * Suporta imagem (abre no modal) e PDF (abre no modal via iframe).
 */

(function () {
  const modal = document.getElementById("certificado-modal");
  const modalImg = document.getElementById("certificado-modal-img");
  const modalIframe = document.getElementById("certificado-modal-iframe");
  const modalTitle = document.getElementById("modal-title");
  const closeBtn = modal?.querySelector(".certificado-modal-close");
  const backdrop = modal?.querySelector(".certificado-modal-backdrop");

  if (!modal || !modalImg) return;

  /**
   * Abre o modal com imagem ou PDF
   * @param {string} src - URL do recurso (imagem ou PDF)
   * @param {string} title - Título do certificado
   * @param {boolean} isPdf - Se true, exibe via iframe
   */
  function openModal(src, title, isPdf) {
    if (isPdf) {
      modalImg.style.display = "none";
      modalImg.removeAttribute("src");
      if (modalIframe) {
        modalIframe.src = src.split("/").map(encodeURIComponent).join("/");
        modalIframe.style.display = "block";
      }
    } else {
      if (modalIframe) {
        modalIframe.src = "";
        modalIframe.style.display = "none";
      }
      modalImg.src = src;
      modalImg.alt = title || "Certificado";
      modalImg.style.display = "block";
    }
    modalTitle.textContent = title || "";
    modal.setAttribute("aria-hidden", "false");
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    closeBtn?.focus();
  }

  /**
   * Fecha o modal e limpa o iframe
   */
  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (modalIframe) {
      modalIframe.src = "";
    }
  }

  /**
   * Configura os listeners dos cards de certificado (image e pdf)
   */
  function initCertificates() {
    const cards = document.querySelectorAll(".certificado-card[data-certificate-type]");

    cards.forEach((card) => {
      const expandBtn = card.querySelector(".certificado-expand");
      const src = card.getAttribute("data-certificate-src");
      const type = card.getAttribute("data-certificate-type");
      const title = card.querySelector(".certificado-info h3")?.textContent || "";

      if (!expandBtn || !src) return;

      expandBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        openModal(src, title, type === "pdf");
      });
    });

    // Fechar modal: botão X
    closeBtn?.addEventListener("click", closeModal);

    // Fechar modal: clique no backdrop
    backdrop?.addEventListener("click", closeModal);

    // Fechar modal: tecla Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
      }
    });
  }

  initCertificates();
})();
