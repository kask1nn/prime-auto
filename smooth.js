(function () {
    const style = document.createElement("style");
    style.textContent = `
      :root {
        --brand-blue: #1e40af;
        --brand-sky: #2563eb;
        --brand-gold: #d97706;
        --brand-tint: #eff6ff;
      }
  
      body {
        opacity: 0;
        transform: translateY(6px);
        transition: opacity 0.28s ease, transform 0.28s ease;
        background: linear-gradient(180deg, #f8faff 0%, #ffffff 320px);
      }
      body.page-ready { opacity: 1; transform: translateY(0); }
      body.page-leave { opacity: 0; transform: translateY(-6px); transition: opacity 0.18s ease, transform 0.18s ease; }
  
      header {
        background: rgba(255, 255, 255, 0.92) !important;
        backdrop-filter: blur(12px);
        border-bottom: 1px solid #dbeafe !important;
      }
      .logo span { color: var(--brand-sky) !important; }
      .nav-links a.active {
        color: var(--brand-blue) !important;
        border-bottom-color: var(--brand-sky) !important;
      }
  
      .eyebrow {
        background: var(--brand-tint);
        color: var(--brand-blue) !important;
        padding: 6px 12px;
        border-radius: 99px;
        display: inline-block !important;
        border: 1px solid #bfdbfe;
      }
  
      .btn-dark {
        background: linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%) !important;
        color: #ffffff !important;
        box-shadow: 0 6px 18px rgba(37, 99, 235, 0.24);
      }
      .btn-dark:hover {
        background: linear-gradient(135deg, #172554 0%, #1d4ed8 100%) !important;
        transform: translateY(-1px);
        box-shadow: 0 10px 22px rgba(37, 99, 235, 0.32);
      }
  
      .hero {
        background: radial-gradient(circle at 85% 20%, rgba(37, 99, 235, 0.08), transparent 50%),
                    radial-gradient(circle at 10% 80%, rgba(217, 119, 6, 0.06), transparent 45%);
      }
      .hero-photo {
        box-shadow: 0 20px 44px rgba(15, 23, 42, 0.14);
        border: 1px solid #bfdbfe !important;
      }
  
      .metric strong {
        display: inline-block !important;
        background: linear-gradient(180deg, #0f172a 0%, #2563eb 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }
      .monthly {
        display: block !important;
        width: fit-content;
        background: linear-gradient(180deg, #0f172a 0%, #2563eb 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }
      .metric span {
        display: block !important;
        margin-top: 4px;
      }
  
      .car-card, .card, .step-card, .bank-item, .calc-wrap, .hero-grid {
        animation: fadeUp 0.35s ease both;
      }
      .car-card, .card, .step-card, .bank-item {
        border-color: #e2e8f0 !important;
        transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease !important;
      }
      .car-card:hover, .card:hover, .step-card:hover, .bank-item:hover {
        transform: translateY(-4px);
        border-color: #93c5fd !important;
        box-shadow: 0 16px 32px rgba(30, 64, 175, 0.10) !important;
      }
  
      .car-badge, .step-num {
        background: #fef3c7 !important;
        color: #b45309 !important;
        border: 1px solid #fde68a;
      }
  
      .filter-btn.active, .pill.active {
        background: var(--brand-blue) !important;
        border-color: var(--brand-blue) !important;
        color: #ffffff !important;
      }
  
      input[type="range"]::-webkit-slider-thumb { background: var(--brand-sky) !important; }
      input[type="range"]::-moz-range-thumb { background: var(--brand-sky) !important; }
  
      @keyframes fadeUp {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }
  
      .modal-bg {
        display: flex !important;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.24s ease;
      }
      .modal-bg.open { opacity: 1; pointer-events: auto; }
      .modal {
        transform: translateY(14px) scale(0.97);
        transition: transform 0.24s ease;
        border-top: 4px solid var(--brand-sky);
      }
      .modal-bg.open .modal { transform: translateY(0) scale(1); }
    `;
    document.head.appendChild(style);
  
    requestAnimationFrame(() => document.body.classList.add("page-ready"));
  
    document.addEventListener("click", (e) => {
      const link = e.target.closest("a[href]");
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("http") || link.target === "_blank") return;
      e.preventDefault();
      document.body.classList.remove("page-ready");
      document.body.classList.add("page-leave");
      setTimeout(() => { window.location.href = href; }, 170);
    });
  })();
  