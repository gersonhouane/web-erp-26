(function () {
  "use strict";

  var cfg = window.WEBSALES || {};
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  // Ligações ao portal
  if (cfg.portal) {
    $$("[data-portal]").forEach(function (a) {
      var url = cfg.portal[a.getAttribute("data-portal")];
      if (url) a.href = url;
    });
  }

  // Ano no rodapé
  var y = $("#year");
  if (y) y.textContent = new Date().getFullYear();

  // Menu móvel
  var menuBtn = $(".menu-btn");
  var menu = $("#menu");
  function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  }
  menuBtn.addEventListener("click", function () {
    setMenu(!document.body.classList.contains("menu-open"));
  });
  $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  // Sombra na barra ao fazer scroll
  var topbar = $(".topbar");
  function onScroll() { topbar.classList.toggle("is-scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Formatação de meticais
  function mt(n) {
    return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
  }

  // Planos
  var plansEl = $("#plans");
  var period = "month";
  function renderPlans() {
    if (!plansEl || !cfg.plans) return;
    var months = cfg.annualMonthsCharged || 10;
    plansEl.innerHTML = "";
    cfg.plans.forEach(function (p) {
      var yearly = period === "year";
      var price = yearly ? p.price * months : p.price;
      var card = document.createElement("article");
      card.className = "plan" + (p.highlight ? " plan--hot" : "");

      var html = "";
      if (p.highlight) html += '<span class="plan__badge">Mais escolhido</span>';
      html += "<h3></h3><p class=\"plan__tag\"></p>";
      html += '<p class="plan__price"><b>' + mt(price) + "</b> <span>MT/" + (yearly ? "ano" : "mês") + "</span></p>";
      html += '<p class="plan__sub">' + (yearly
        ? "equivale a " + mt(price / 12) + " MT/mês"
        : "ou " + mt(p.price * months) + " MT/ano") + "</p>";
      html += "<ul></ul>";
      html += '<a class="btn ' + (p.highlight ? "" : "btn--ghost") + '" href="#">Começar grátis</a>';
      card.innerHTML = html;

      $("h3", card).textContent = p.name;
      $(".plan__tag", card).textContent = p.tagline || "";
      var ul = $("ul", card);
      (p.features || []).forEach(function (f) {
        var li = document.createElement("li");
        li.textContent = f;
        ul.appendChild(li);
      });
      var a = $("a", card);
      var base = (cfg.portal && cfg.portal.signup) || "https://portal.websales-mz.com/";
      try {
        var u = new URL(base);
        u.searchParams.set("plano", p.name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase());
        u.searchParams.set("periodo", yearly ? "anual" : "mensal");
        a.href = u.toString();
      } catch (e) { a.href = base; }
      plansEl.appendChild(card);
    });
  }
  $$(".toggle button").forEach(function (b) {
    b.addEventListener("click", function () {
      period = b.getAttribute("data-period");
      $$(".toggle button").forEach(function (x) {
        var on = x === b;
        x.classList.toggle("is-on", on);
        x.setAttribute("aria-pressed", String(on));
      });
      renderPlans();
    });
  });
  renderPlans();

  // Animações ao entrar no ecrã
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var reveals = $$(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  // Contadores do painel do hero
  $$("[data-count]").forEach(function (el) {
    var target = +el.getAttribute("data-count");
    if (reduce) { el.textContent = mt(target); return; }
    var start = null, dur = 1400;
    function step(t) {
      if (start === null) start = t;
      var k = Math.min(1, (t - start) / dur);
      el.textContent = mt(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });

  // Formulário de contacto
  var form = $("#contact-form");
  if (form) {
    var msg = $(".form__msg", form);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      msg.className = "form__msg";
      var data = {};
      $$("input, textarea", form).forEach(function (i) { data[i.name] = i.value.trim(); });
      $$("input", form).forEach(function (i) { i.removeAttribute("aria-invalid"); });

      var bad = null;
      if (!data.nome) bad = form.nome;
      else if (!/^[+\d][\d\s-]{7,}$/.test(data.telefone)) bad = form.telefone;
      else if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) bad = form.email;
      if (bad) {
        bad.setAttribute("aria-invalid", "true");
        bad.focus();
        msg.textContent = bad === form.nome ? "Indique o seu nome."
          : bad === form.telefone ? "Indique um número de telefone válido." : "O e-mail não parece válido.";
        msg.classList.add("is-err");
        return;
      }

      var c = cfg.contact || {};
      var text = "Pedido de demonstração WebSales\n" +
        "Nome: " + data.nome + "\n" +
        (data.empresa ? "Empresa: " + data.empresa + "\n" : "") +
        "Telefone: " + data.telefone + "\n" +
        (data.email ? "E-mail: " + data.email + "\n" : "") +
        (data.mensagem ? "Mensagem: " + data.mensagem : "");

      function done() {
        form.reset();
        msg.textContent = "Obrigado! Entraremos em contacto em breve.";
        msg.classList.add("is-ok");
      }

      if (c.endpoint) {
        var btn = $("button[type=submit]", form);
        btn.disabled = true;
        data.origem = "website";
        fetch(c.endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data)
        }).then(function (r) {
          if (!r.ok) throw new Error(r.status);
          done();
        }).catch(function () {
          msg.textContent = "Não foi possível enviar. Tente novamente ou contacte-nos por WhatsApp.";
          msg.classList.add("is-err");
        }).then(function () { btn.disabled = false; });
      } else if (c.whatsapp) {
        window.open("https://wa.me/" + c.whatsapp + "?text=" + encodeURIComponent(text), "_blank", "noopener");
        done();
      } else if (c.email) {
        window.location.href = "mailto:" + c.email + "?subject=" +
          encodeURIComponent("Pedido de demonstração WebSales") + "&body=" + encodeURIComponent(text);
        done();
      } else {
        msg.textContent = "Formulário ainda não configurado (js/config.js).";
        msg.classList.add("is-err");
      }
    });
  }
})();
