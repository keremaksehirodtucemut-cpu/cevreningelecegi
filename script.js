/* ============================================
   ÇEVRENİN GELECEĞİ — Ortak menü, sayfa altı ve dil geçişi
   Menüye veya sayfa altına bir şey eklemek için yalnızca
   bu dosyayı düzenlemen yeterli; bütün sayfalara yansır.
   ============================================ */

/* Her satır: [adres, Türkçe yazı, İngilizce yazı] */
var ZIRVE = [
  ['/program', 'Program', 'Programme'],
  ['/fuaye-alani', 'Fuaye Alanı', 'Foyer Area'],
  ['/startup-alani', 'Startup Alanı', 'Startup Area'],
  ['/enerji-alani', 'Enerji Alanı', 'Energy Area'],
  ['/surdurulebilirlik-alani', 'Sürdürülebilirlik Alanı', 'Sustainability Area'],
  ['/birinci-zirve', '1. Çevrenin Geleceği Zirvesi', '1st Future of Environment Summit']
];
var IS_BIRLIKLERI = [
  ['/sponsorluk', 'Sponsorluk', 'Sponsorship'],
  ['/destekciler', 'Destekçiler', 'Supporters'],
  ['/ortakliklar', 'Ortaklıklar', 'Partnerships']
];
var YASAL = [
  ['/cerez-politikasi', 'Çerez Politikası', 'Cookie Policy'],
  ['/sartlar-ve-kosullar', 'Şartlar ve Koşullar', 'Terms and Conditions'],
  ['/gizlilik-politikasi', 'Gizlilik Politikası', 'Privacy Policy']
];
var SOSYAL = [
  ['https://instagram.com/odtucemut', 'Instagram'],
  ['https://www.linkedin.com/company/metu-environmental-engineering-society/', 'LinkedIn'],
  ['https://www.tiktok.com/@odtucemut', 'TikTok']
];

/* Dil düğmelerindeki bayraklar */
var BAYRAK_TR = '<svg viewBox="0 0 30 20" aria-hidden="true"><path fill="#e30a17" d="M0 0h30v20H0z"/><circle cx="10" cy="10" r="5" fill="#fff"/><circle cx="11.25" cy="10" r="4" fill="#e30a17"/><path fill="#fff" d="M13.92 10.00L15.65 9.44L15.65 7.62L16.72 9.09L18.44 8.53L17.38 10.00L18.44 11.47L16.72 10.91L15.65 12.38L15.65 10.56Z"/></svg>';
var BAYRAK_EN = '<svg viewBox="0 0 60 40" aria-hidden="true"><clipPath id="bk"><path d="M30 20h30v20zM30 20v20H0zM30 20H0V0zM30 20V0h30z"/></clipPath><path fill="#012169" d="M0 0h60v40H0z"/><path stroke="#fff" stroke-width="8" d="M0 0l60 40M60 0L0 40"/><path clip-path="url(#bk)" stroke="#c8102e" stroke-width="5" d="M0 0l60 40M60 0L0 40"/><path stroke="#fff" stroke-width="13" d="M30 0v40M0 20h60"/><path stroke="#c8102e" stroke-width="8" d="M30 0v40M0 20h60"/></svg>';

(function () {
  /* ── DİL ──
     Seçim tarayıcının yerel belleğinde "dil" adıyla tutulur (çerez değil).
     Adresin sonuna ?lang=en eklenirse sayfa İngilizce açılır. */
  var kok = document.documentElement;
  var baslikTr = document.title;

  function sakla(d) { try { localStorage.setItem('dil', d); } catch (e) {} }
  function oku() { try { return localStorage.getItem('dil'); } catch (e) { return null; } }

  function uygula(d) {
    kok.lang = d;
    document.title = d === 'en' ? (kok.dataset.titleEn || baslikTr) : baslikTr;
    // Görsel açıklamaları gibi yazılar: data-en-alt="..." / data-en-aria-label="..."
    ['alt', 'aria-label'].forEach(function (ad) {
      document.querySelectorAll('[data-en-' + ad + ']').forEach(function (el) {
        var tr = 'data-tr-' + ad;
        if (!el.hasAttribute(tr)) el.setAttribute(tr, el.getAttribute(ad) || '');
        el.setAttribute(ad, el.getAttribute(d === 'en' ? 'data-en-' + ad : tr));
      });
    });
    document.querySelectorAll('.dil button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.value === d ? 'true' : 'false');
    });
  }

  var istenen = new URLSearchParams(location.search).get('lang');
  if (istenen === 'tr' || istenen === 'en') sakla(istenen);
  else istenen = oku() === 'en' ? 'en' : 'tr';
  uygula(istenen);

  /* ── ORTAK PARÇALAR ── */
  function iki(tr, en) { return '<span lang="tr">' + tr + '</span><span lang="en">' + en + '</span>'; }
  var burasi = location.pathname.replace(/\.html$/, '').replace(/(.)\/$/, '$1');
  function bag(s, sinif) {
    var secili = s[0] === burasi;
    return '<a href="' + s[0] + '" class="' + (sinif || '') + (secili && !sinif ? 'secili' : '') + '"' +
      (secili ? ' aria-current="page"' : '') + '>' + iki(s[1], s[2]) + '</a>';
  }
  function liste(l) { return l.map(function (s) { return '<li>' + bag(s) + '</li>'; }).join(''); }
  function iceriyor(l) { return l.some(function (s) { return s[0] === burasi; }); }

  customElements.define('site-menu', class extends HTMLElement {
    connectedCallback() {
      this.innerHTML =
        '<a class="atla" href="#icerik">' + iki('İçeriğe geç', 'Skip to content') + '</a>' +
        '<header class="kap menu-ic">' +
          '<a class="logo" href="/" aria-label="Çevrenin Geleceği, ana sayfa" data-en-aria-label="Future of Environment, home">' +
            '<img src="/gorseller/logo-beyaz.png" alt="" width="200" height="78"></a>' +
          '<ul class="gezinme" id="gezinme">' +
            '<li>' + bag(['/vizyon', 'Vizyon', 'Vision']) + '</li>' +
            '<li class="acilir"><button type="button" aria-expanded="false" class="' + (iceriyor(ZIRVE) ? 'secili' : '') + '">' +
              iki('Zirve ve Program', 'Summit and Programme') + '<i class="ucgen"></i></button>' +
              '<ul class="alt-menu">' + liste(ZIRVE) + '</ul></li>' +
            '<li class="acilir">' + bag(['/is-birliklerimiz', 'İş Birliklerimiz', 'Collaborations']) +
              '<button type="button" class="ok" aria-expanded="false" aria-label="İş birlikleri alt menüsü" data-en-aria-label="Collaborations submenu"><i class="ucgen"></i></button>' +
              '<ul class="alt-menu">' + liste(IS_BIRLIKLERI) + '</ul></li>' +
            '<li>' + bag(['/iletisim', 'İletişim', 'Contact']) + '</li>' +
            '<li>' + bag(['/ortak-olun', 'Ortak Olun', 'Partner with Us'], 'btn') + '</li>' +
          '</ul>' +
          '<div class="dil" role="group" aria-label="Dil seçimi" data-en-aria-label="Language">' +
            '<button type="button" value="tr" aria-label="Türkçe" title="Türkçe">' + BAYRAK_TR + '</button><button type="button" value="en" aria-label="English" title="English">' + BAYRAK_EN + '</button></div>' +
          '<button type="button" class="menu-toggle" id="mobile-menu" aria-controls="gezinme" aria-expanded="false" aria-label="Menü" data-en-aria-label="Menu"><span></span></button>' +
        '</header>';

      var menu = this.querySelector('.gezinme');
      var dugme = this.querySelector('.menu-toggle');
      var acilirlar = this.querySelectorAll('.acilir');
      var genisEkran = matchMedia('(min-width: 1081px) and (hover: hover)');

      function ac(li, acik) {
        li.classList.toggle('acik-menu', acik);
        li.querySelector('button').setAttribute('aria-expanded', acik);
      }
      function hepsiniKapat(haric) { acilirlar.forEach(function (li) { if (li !== haric) ac(li, false); }); }
      function menuyuAc(acik) {
        menu.classList.toggle('active', acik);
        dugme.setAttribute('aria-expanded', acik);
        if (!acik) hepsiniKapat();
      }

      dugme.addEventListener('click', function () { menuyuAc(!menu.classList.contains('active')); });
      acilirlar.forEach(function (li) {
        // Fareyle üstüne gelince açılır; dokunmatikte ve klavyede düğmeye basınca.
        li.addEventListener('mouseenter', function () { if (genisEkran.matches) { hepsiniKapat(li); ac(li, true); } });
        li.addEventListener('mouseleave', function () { if (genisEkran.matches) ac(li, false); });
        li.querySelector('button').addEventListener('click', function (e) {
          var fareyle = genisEkran.matches && e.detail > 0;
          hepsiniKapat(li);
          ac(li, fareyle || !li.classList.contains('acik-menu'));
        });
      });
      var kutu = this;
      document.addEventListener('click', function (e) { if (!kutu.contains(e.target)) menuyuAc(false); });
      document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        var acikLi = kutu.querySelector('.acik-menu');
        if (acikLi) { var d = acikLi.querySelector('button'); hepsiniKapat(); if (acikLi.contains(document.activeElement)) d.focus(); }
        else if (menu.classList.contains('active')) { menuyuAc(false); dugme.focus(); }
      });
      kutu.addEventListener('focusout', function (e) {
        if (genisEkran.matches && e.relatedTarget && !kutu.contains(e.relatedTarget)) hepsiniKapat();
      });
      this.querySelectorAll('.dil button').forEach(function (b) {
        b.addEventListener('click', function () { sakla(b.value); uygula(b.value); });
      });
      uygula(kok.lang);
    }
  });

  customElements.define('site-alt', class extends HTMLElement {
    connectedCallback() {
      this.innerHTML =
        '<footer class="alt"><div class="kap"><div class="alt-ust">' +
          '<div><a href="/" aria-label="Çevrenin Geleceği, ana sayfa" data-en-aria-label="Future of Environment, home"><img class="logo-alt" src="/gorseller/logo-beyaz.png" alt="" width="200" height="78"></a>' +
            '<p>' + iki('Türkiye’nin ilk yapay zekâ destekli sürdürülebilirlik zirvesi.', 'Türkiye’s first AI-supported sustainability summit.') + '</p>' +
            '<p>' + iki('<a href="https://odtucemut.com">ODTÜ Çevre Mühendisliği Topluluğu</a> düzenler.', 'Organised by the <a href="https://odtucemut.com">METU Environmental Engineering Society</a>.') + '</p></div>' +
          '<div><h2>' + iki('Zirve ve Program', 'Summit and Programme') + '</h2><ul>' + liste(ZIRVE) + '</ul></div>' +
          '<div><h2>' + iki('İş Birliklerimiz', 'Collaborations') + '</h2><ul>' + liste(IS_BIRLIKLERI.concat([['/ortak-olun', 'Ortak Olun', 'Partner with Us']])) + '</ul></div>' +
          '<div><h2>' + iki('Bize ulaşın', 'Reach us') + '</h2><ul>' + liste([['/vizyon', 'Vizyon', 'Vision'], ['/iletisim', 'İletişim', 'Contact']]) +
            SOSYAL.map(function (s) { return '<li><a href="' + s[0] + '" target="_blank" rel="noopener">' + s[1] + '</a></li>'; }).join('') + '</ul></div>' +
        '</div><div class="alt-son">' +
          '<p>' + iki('© 2027 Çevrenin Geleceği. Tüm hakları saklıdır.', '© 2027 Çevrenin Geleceği (Future of Environment). All rights reserved.') + '</p>' +
          '<nav aria-label="Yasal metinler" data-en-aria-label="Legal">' + YASAL.map(function (s) { return bag(s); }).join('') + '</nav>' +
        '</div></div></footer>';
      uygula(kok.lang);
    }
  });

  document.addEventListener('DOMContentLoaded', function () {
    uygula(kok.lang);

    // Galeri: fotoğrafa tıklayınca büyük hali açılır.
    var buyuk = document.getElementById('buyuk');
    if (buyuk) {
      document.querySelectorAll('.galeri button').forEach(function (b) {
        b.addEventListener('click', function () {
          var kucuk = b.querySelector('img'), resim = buyuk.querySelector('img');
          resim.src = kucuk.src; resim.alt = kucuk.alt;
          buyuk.showModal();
        });
      });
      buyuk.addEventListener('click', function () { buyuk.close(); });
    }
  });
})();

/* ── OZON (Palmate sohbet penceresi) ──
   Ziyaretçi "Ozon'la konuş" düğmesine basmadan Palmate'ten hiçbir şey yüklenmez.
   Kapatmak için index.html'deki data-ozon düğmesini silmek yeterli. */
var OZON_KODU = '694ae6ac-bad8-433e-8086-735f76d1cf10';
(function () {
  var hazir = false, bekliyor = false, sure;

  function ac() { window.palActions.setMinimize(false); window.palActions.setVisible(true); }
  function bitir(dugme, hata) {
    clearTimeout(sure);
    bekliyor = false;
    dugme.removeAttribute('aria-busy');
    document.querySelector('.ozon-hata').hidden = !hata;
  }

  document.addEventListener('click', function (e) {
    var dugme = e.target.closest('[data-ozon]');
    if (!dugme || bekliyor) return;
    if (hazir) { ac(); return; }
    bekliyor = true;
    dugme.setAttribute('aria-busy', 'true');
    document.querySelector('.ozon-hata').hidden = true;
    sure = setTimeout(function () { bitir(dugme, true); }, 20000);
    if (window._pproject) return; // betik önceki denemede yüklendi, hazır olmasını bekliyoruz

    window._pproject = [['_project_token', OZON_KODU], ['disable_lazy_load', true]];
    window.addEventListener('palmate-chatbot', function (o) {
      if (hazir || !o.detail || o.detail.event !== 'ready') return;
      hazir = true;
      bitir(dugme, false);
      ac();
    });
    var betik = document.createElement('script');
    betik.src = 'https://public.palmate.ai/iframe/popup.js';
    betik.onerror = function () { betik.remove(); delete window._pproject; bitir(dugme, true); };
    document.head.appendChild(betik);
  });
})();
