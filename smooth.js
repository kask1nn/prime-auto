(function () {
    const style = document.createElement("style");
    style.textContent = `
      :root { color-scheme: light only !important; --brand-blue: #1e40af; --brand-sky: #2563eb; --brand-gold: #d97706; --brand-tint: #eff6ff; }
      html, body { color-scheme: light only !important; }
      body { opacity: 0; transform: translateY(6px); transition: opacity 0.28s ease, transform 0.28s ease; background: linear-gradient(180deg, #f8faff 0%, #ffffff 320px); }
      body.page-ready { opacity: 1; transform: none; }
      body.page-leave { opacity: 0; transform: translateY(-6px); transition: opacity 0.18s ease, transform 0.18s ease; }
  
      header { background: rgba(255, 255, 255, 0.92) !important; backdrop-filter: blur(12px); border-bottom: 1px solid #dbeafe !important; }
      .logo span { color: var(--brand-sky) !important; }
      .nav-links a.active { color: var(--brand-blue) !important; border-bottom-color: var(--brand-sky) !important; }
      .eyebrow { background: var(--brand-tint); color: var(--brand-blue) !important; padding: 6px 12px; border-radius: 99px; display: inline-block !important; border: 1px solid #bfdbfe; }
  
      .btn-dark { background: linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%) !important; color: #ffffff !important; box-shadow: 0 6px 18px rgba(37, 99, 235, 0.24); }
      .btn-dark:hover { background: linear-gradient(135deg, #172554 0%, #1d4ed8 100%) !important; transform: translateY(-1px); box-shadow: 0 10px 22px rgba(37, 99, 235, 0.32); }
  
      .hero { background: radial-gradient(circle at 85% 20%, rgba(37, 99, 235, 0.08), transparent 50%), radial-gradient(circle at 10% 80%, rgba(217, 119, 6, 0.06), transparent 45%); }
      .hero-photo { box-shadow: 0 20px 44px rgba(15, 23, 42, 0.14); border: 1px solid #bfdbfe !important; }
  
      .metric strong { display: inline-block !important; background: linear-gradient(180deg, #0f172a 0%, #2563eb 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
      .monthly { display: block !important; width: fit-content; background: linear-gradient(180deg, #0f172a 0%, #2563eb 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
      .metric span { display: block !important; margin-top: 4px; }
  
      .car-card, .card, .step-card, .bank-item, .calc-wrap, .hero-grid { animation: fadeUp 0.35s ease both; }
      .car-card, .card, .step-card, .bank-item { border-color: #e2e8f0 !important; transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease !important; }
      .car-card:hover, .card:hover, .step-card:hover, .bank-item:hover { transform: translateY(-4px); border-color: #93c5fd !important; box-shadow: 0 16px 32px rgba(30, 64, 175, 0.10) !important; }
  
      .car-badge, .step-num { background: #fef3c7 !important; color: #b45309 !important; border: 1px solid #fde68a; }
      .filter-btn.active, .pill.active { background: var(--brand-blue) !important; border-color: var(--brand-blue) !important; color: #ffffff !important; }
      input[type="range"]::-webkit-slider-thumb { background: var(--brand-sky) !important; }
      input[type="range"]::-moz-range-thumb { background: var(--brand-sky) !important; }
  
      @keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
      @keyframes paMsgIn { from { opacity: 0; transform: translateY(8px) scale(0.96); } to { opacity: 1; transform: translateY(0) scale(1); } }
      @keyframes paPulse { 0%, 100% { opacity: 0.65; } 50% { opacity: 1; } }
  
      .modal-bg { display: flex !important; opacity: 0; pointer-events: none; transition: opacity 0.24s ease; }
      .modal-bg.open { opacity: 1; pointer-events: auto; }
      .modal { transform: translateY(14px) scale(0.97); transition: transform 0.24s ease; border-top: 4px solid var(--brand-sky); }
      .modal-bg.open .modal { transform: translateY(0) scale(1); }
  
      .pa-chat-btn { position: fixed; right: 22px; bottom: 22px; z-index: 90; width: 58px; height: 58px; border-radius: 50%; background: linear-gradient(135deg, #1e3a8a, #2563eb); color: #fff; border: none; cursor: pointer; box-shadow: 0 12px 28px rgba(37, 99, 235, 0.38); display: flex; align-items: center; justify-content: center; font-size: 24px; transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s ease; }
      .pa-chat-btn:hover { transform: scale(1.08); box-shadow: 0 16px 34px rgba(37, 99, 235, 0.45); }
      .pa-chat-btn:active { transform: scale(0.95); }
      .pa-chat-dot { position: absolute; top: 3px; right: 3px; width: 13px; height: 13px; border-radius: 50%; background: #22c55e; border: 2px solid #fff; }
      .pa-chat-box { position: fixed; right: 22px; bottom: 92px; z-index: 95; width: 340px; max-width: calc(100vw - 32px); background: #ffffff; border: 1px solid #dbeafe; border-radius: 18px; box-shadow: 0 24px 54px rgba(15, 23, 42, 0.22); overflow: hidden; opacity: 0; transform-origin: bottom right; transform: translateY(20px) scale(0.92); pointer-events: none; transition: opacity 0.36s cubic-bezier(0.16, 1, 0.3, 1), transform 0.38s cubic-bezier(0.16, 1, 0.3, 1); will-change: transform, opacity; }
      .pa-chat-box.open { opacity: 1; transform: translateY(0) scale(1); pointer-events: auto; }
      .pa-chat-head { background: linear-gradient(135deg, #1e3a8a, #2563eb); color: #fff; padding: 14px 16px; display: flex; justify-content: space-between; align-items: center; }
      .pa-chat-head strong { display: block; font-size: 14px; }
      .pa-chat-head span { font-size: 11px; opacity: 0.85; transition: opacity 0.25s ease; }
      .pa-chat-close { background: none; border: none; color: #fff; font-size: 20px; cursor: pointer; line-height: 1; transition: transform 0.2s ease, opacity 0.2s ease; }
      .pa-chat-close:hover { transform: scale(1.15); opacity: 0.85; }
      .pa-chat-log { padding: 14px; height: 230px; overflow-y: auto; scroll-behavior: smooth; background: #f8faff; display: flex; flex-direction: column; gap: 8px; font-size: 13px; }
      .pa-msg { max-width: 85%; padding: 9px 12px; border-radius: 12px; line-height: 1.4; animation: paMsgIn 0.32s cubic-bezier(0.16, 1, 0.3, 1) both; }
      .pa-msg.bot { background: #ffffff; border: 1px solid #e2e8f0; color: #111315; align-self: flex-start; border-bottom-left-radius: 4px; }
      .pa-msg.user { background: #2563eb; color: #ffffff; align-self: flex-end; border-bottom-right-radius: 4px; }
      .pa-sys { align-self: center; font-size: 11px; color: #64748b; background: #e2e8f0; padding: 4px 11px; border-radius: 99px; animation: paMsgIn 0.28s ease both, paPulse 1.4s infinite ease-in-out; }
      .pa-quick { padding: 8px 12px; display: flex; flex-wrap: wrap; gap: 6px; background: #ffffff; border-top: 1px solid #f1f5f9; }
      .pa-quick button { background: #eff6ff; color: #1e40af; border: 1px solid #bfdbfe; border-radius: 99px; padding: 5px 10px; font-size: 11px; font-weight: 600; cursor: pointer; transition: background 0.2s ease, color 0.2s ease, transform 0.15s ease; }
      .pa-quick button:hover { background: #2563eb; color: #fff; transform: translateY(-1px); }
      .pa-chat-form { display: flex; border-top: 1px solid #e2e8f0; background: #fff; }
      .pa-chat-form input { flex: 1; border: none; padding: 11px 12px; font-size: 13px; outline: none; }
      .pa-chat-form button { background: #2563eb; color: #fff; border: none; padding: 0 15px; font-weight: 700; cursor: pointer; transition: background 0.2s ease; }
      .pa-chat-form button:hover { background: #1d4ed8; }
    `;
    document.head.appendChild(style);
    requestAnimationFrame(() => document.body.classList.add("page-ready"));

    document.addEventListener("click", (e) => {
      const link = e.target.closest("a[href]");
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("http") || href.startsWith("tg:") || link.target === "_blank") return;
      e.preventDefault();
      document.body.classList.remove("page-ready");
      document.body.classList.add("page-leave");
      setTimeout(() => { window.location.href = href; }, 170);
    });
  
    const btn = document.createElement("button");
    btn.className = "pa-chat-btn";
    btn.title = "Онлайн-консультант";
    btn.innerHTML = '💬<span class="pa-chat-dot"></span>';
  
    const box = document.createElement("div");
    box.className = "pa-chat-box";
    box.innerHTML = `
      <div class="pa-chat-head">
        <div><strong>Алексей • Прайм Авто</strong><span id="pa-status">Онлайн-консультант • Отвечаем за 1 мин</span></div>
        <button class="pa-chat-close" id="pa-close">×</button>
      </div>
      <div class="pa-chat-log" id="pa-log">
        <div class="pa-msg bot">Здравствуйте! Я виртуальный помощник Прайм Авто. Могу подсказать наличие авто, условия кредита или позвать старшего менеджера.</div>
      </div>
      <div class="pa-quick" id="pa-quick">
        <button type="button" data-q="Какие авто сейчас в наличии?">Авто в наличии</button>
        <button type="button" data-q="Какие условия автокредита и Трейд-ин?">Кредит и Трейд-ин</button>
        <button type="button" data-q="Позовите живого менеджера">Позвать менеджера</button>
      </div>
      <form class="pa-chat-form" id="pa-form">
        <input type="text" id="pa-inp" maxlength="140" placeholder="Напишите ваш вопрос..." required />
        <button type="submit">➤</button>
      </form>
    `;
  
    document.body.appendChild(btn);
    document.body.appendChild(box);
  
    btn.addEventListener("click", () => box.classList.toggle("open"));
    box.querySelector("#pa-close").addEventListener("click", () => box.classList.remove("open"));
  
    const log = box.querySelector("#pa-log");
    const statusEl = box.querySelector("#pa-status");
  
    function reply(text) {
      const u = document.createElement("div");
      u.className = "pa-msg user";
      u.textContent = text;
      log.appendChild(u);
  
      const typing = document.createElement("div");
      typing.className = "pa-sys";
      typing.textContent = "Подключаем старшего менеджера Алексея...";
      log.appendChild(typing);
      log.scrollTop = log.scrollHeight;
      statusEl.textContent = "Менеджер подключается к диалогу...";
  
      setTimeout(() => {
        typing.remove();
        statusEl.textContent = "Алексей (старший менеджер) в чате";
        const b = document.createElement("div");
        b.className = "pa-msg bot";
        const low = text.toLowerCase();
        if (low.includes("налич")) {
          b.innerHTML = 'Менеджер Алексей на связи! Сейчас в шоуруме в САО 6 авто с проверкой: Geely Coolray, Monjaro, Camry, Kia K5, BMW 320d и Mercedes E220d. <a href="catalog.html" style="color:#2563eb;font-weight:700;">Смотреть каталог →</a>';
        } else if (low.includes("кредит") || low.includes("трейд")) {
          b.innerHTML = 'Менеджер Алексей на связи! Ставка от 8.9% годовых по 2 документам, скидка за Трейд-ин до 150 000 ₽. <a href="calculator.html" style="color:#2563eb;font-weight:700;">Рассчитать взнос →</a>';
        } else {
          const tgText = encodeURIComponent("Здравствуйте, Алексей! Вопрос с сайта Прайм Авто Москва:\n" + text);
          b.innerHTML = 'Менеджер Алексей подключился и уже видит ваш вопрос! Чтобы продолжить переписку напрямую без ожидания, откройте диалог: <a href="tg://resolve?domain=qZangetsu&text=' + tgText + '" style="color:#2563eb;font-weight:700;">Перейти в чат с Алексеем →</a>';
        }
        log.appendChild(b);
        log.scrollTop = log.scrollHeight;
      }, 950);
    }
  
    box.querySelector("#pa-quick").addEventListener("click", (e) => {
      const q = e.target.getAttribute("data-q");
      if (q) reply(q);
    });
  
    box.querySelector("#pa-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const inp = box.querySelector("#pa-inp");
      const val = inp.value.trim();
      if (!val) return;
      inp.value = "";
      reply(val);
    });
  })();
    