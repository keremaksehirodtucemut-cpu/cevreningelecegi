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
            '<img src="/gorseller/logo-renkli.png" alt="" width="200" height="78"></a>' +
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
            '<button type="button" value="tr" aria-label="Türkçe">TR</button><button type="button" value="en" aria-label="English">EN</button></div>' +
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
