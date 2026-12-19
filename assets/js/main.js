(function () {
  "use strict";

  var WHATSAPP = "5511988043085";

  document.getElementById("ano").textContent = new Date().getFullYear();

  /* Números da trena, a cada 100px */
  var fita = document.querySelector(".trena__fita");
  function numerarTrena() {
    if (!fita) return;
    fita.querySelectorAll(".trena__num").forEach(function (n) { n.remove(); });
    var largura = fita.offsetWidth;
    for (var x = 100, n = 1; x < largura; x += 100, n++) {
      var s = document.createElement("span");
      s.className = "trena__num";
      s.style.left = x + "px";
      s.textContent = n * 10;
      fita.appendChild(s);
    }
  }
  numerarTrena();
  var t;
  window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(numerarTrena, 150); });

  /* Galeria de obras */
  var obras = Array.isArray(window.OBRAS) ? window.OBRAS : [];
  var secao = document.getElementById("obras");
  var link = document.querySelector("[data-obras-link]");
  if (!obras.length) {
    if (link) link.remove();
  } else {
    secao.hidden = false;
    var lista = secao.querySelector(".obras");
    var filtros = secao.querySelector(".obras__filtros");
    var lightbox = document.getElementById("lightbox");
    var lbImg = lightbox.querySelector("img");
    var lbLegenda = lightbox.querySelector(".lightbox__legenda");

    var temInstagram = false;
    obras.forEach(function (o) {
      var li = document.createElement("li");
      if (o.instagram) {
        /* Post do Instagram: usa a incorporação oficial (o post precisa ser público) */
        temInstagram = true;
        li.className = "obras__insta";
        li.dataset.servico = o.servico || "";
        var url = o.instagram.split("?")[0];
        var ehReel = /\/reel\//.test(url);
        var moldura = document.createElement("div");
        moldura.className = "obras__moldura";
        var bq = document.createElement("blockquote");
        bq.className = "instagram-media";
        bq.setAttribute("data-instgrm-permalink", url);
        bq.setAttribute("data-instgrm-version", "14");
        var a = document.createElement("a");
        a.href = o.instagram;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = o.titulo || "Ver no Instagram";
        bq.appendChild(a);
        moldura.appendChild(bq);
        li.appendChild(moldura);

        var rodape = document.createElement("div");
        rodape.className = "obras__rodape";
        var tipo = document.createElement("span");
        tipo.textContent = o.servico || (ehReel ? "Vídeo da obra" : "Fotos da obra");
        var ver = document.createElement("a");
        ver.href = url;
        ver.target = "_blank";
        ver.rel = "noopener";
        ver.textContent = ehReel ? "Assistir no Instagram" : "Ver no Instagram";
        rodape.appendChild(tipo);
        rodape.appendChild(ver);
        li.appendChild(rodape);
        lista.appendChild(li);
        return;
      }
      li.dataset.servico = o.servico || "";
      var legenda = (o.titulo || "") + (o.local ? " (" + o.local + ")" : "");
      li.innerHTML =
        '<button type="button"><figure><img loading="lazy" alt=""><figcaption></figcaption></figure></button>';
      var img = li.querySelector("img");
      img.src = o.foto;
      img.alt = legenda;
      var cap = li.querySelector("figcaption");
      cap.textContent = o.titulo || "";
      if (o.local) {
        var sp = document.createElement("span");
        sp.textContent = o.local;
        cap.appendChild(sp);
      }
      li.querySelector("button").addEventListener("click", function () {
        lbImg.src = o.foto;
        lbImg.alt = legenda;
        lbLegenda.textContent = legenda;
        lightbox.showModal();
      });
      lista.appendChild(li);
    });

    if (temInstagram) {
      lista.classList.add("obras--insta");
      var sc = document.createElement("script");
      sc.async = true;
      sc.src = "https://www.instagram.com/embed.js";
      document.body.appendChild(sc);
    }

    var servicos = [];
    obras.forEach(function (o) { if (o.servico && servicos.indexOf(o.servico) < 0) servicos.push(o.servico); });
    if (servicos.length > 1) {
      ["Todas"].concat(servicos).forEach(function (s, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.textContent = s;
        b.setAttribute("aria-pressed", i === 0 ? "true" : "false");
        b.addEventListener("click", function () {
          filtros.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
          b.setAttribute("aria-pressed", "true");
          lista.querySelectorAll("li").forEach(function (li) {
            li.hidden = i !== 0 && li.dataset.servico !== s;
          });
        });
        filtros.appendChild(b);
      });
    } else {
      filtros.remove();
    }

    lightbox.querySelector(".lightbox__fechar").addEventListener("click", function () { lightbox.close(); });
    lightbox.addEventListener("click", function (e) { if (e.target === lightbox) lightbox.close(); });
  }

  /* Formulário: monta a mensagem e abre o WhatsApp */
  var form = document.getElementById("form-orcamento");
  var erro = document.getElementById("form-erro");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var nome = form.nome.value.trim();
    if (!nome) {
      erro.textContent = "Escreva seu nome para o Rogério saber com quem está falando.";
      erro.hidden = false;
      form.nome.setAttribute("aria-invalid", "true");
      form.nome.focus();
      return;
    }
    erro.hidden = true;
    form.nome.removeAttribute("aria-invalid");

    var servicos = Array.prototype.map.call(
      form.querySelectorAll('input[name="servico"]:checked'),
      function (c) { return c.value; }
    );
    var linhas = ["Olá Rogério, vim pelo site e quero um orçamento.", "", "Nome: " + nome];
    var bairro = form.bairro.value.trim();
    if (bairro) linhas.push("Local: " + bairro);
    if (servicos.length) linhas.push("Serviços: " + servicos.join(", "));
    var msg = form.mensagem.value.trim();
    if (msg) linhas.push("", msg);

    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(linhas.join("\n")), "_blank", "noopener");
  });
})();
