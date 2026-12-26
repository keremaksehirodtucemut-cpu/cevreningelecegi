/* ============================================
   FUAYE KARTLARI
   Görseller: gorseller/fuaye-buyuk.webp ve fuaye-kucuk.webp
   (temsilî, yapay zekâ ile hazırlandı). Yenisini koyarken aynı adı ve
   aşağıdaki en ve boy değerlerini yeni görselin boyutuna göre değiştir.

   Kullanım: <alan-krokisi></alan-krokisi>
   Yalnızca küçük fuaye için: <alan-krokisi yalniz="kucuk"></alan-krokisi>
   ============================================ */
(function () {
  /* Her yazı: [Türkçe, İngilizce] */
  var FUAYELER = {
    buyuk: {
      ad: ['Büyük Fuaye', 'Main Foyer'], alan: 550, en: 864, boy: 1152,
      anlatim: ['Büyük fuayenin temsilî görseli: cam tavanın altında iki yanda ve ortada sıralanan kurumsal stantlar, karşıda giriş kapısı', 'Illustrative image of the main foyer: corporate stands along both sides and in the centre under the glass roof, with an entrance at the far end']
    },
    kucuk: {
      ad: ['Küçük Fuaye: Startup Zone', 'Small Foyer: Startup Zone'], alan: 100, en: 1152, boy: 864,
      anlatim: ['Küçük fuayenin temsilî görseli: mavi tonozun altında, merdivenin üstünde ve altında girişim stantları', 'Illustrative image of the small foyer: startup stands above and below the stairs under the blue vault']
    }
  };

  function iki(etiket, yazi) { return '<' + etiket + ' lang="tr">' + yazi[0] + '</' + etiket + '><' + etiket + ' lang="en">' + yazi[1] + '</' + etiket + '>'; }

  function ciz(ad) {
    var f = FUAYELER[ad];
    return '<figure><figcaption>' + iki('h3', f.ad) + '<p>' + f.alan + ' m²</p></figcaption>' +
      '<img src="/gorseller/fuaye-' + ad + '.webp" width="' + f.en + '" height="' + f.boy + '" loading="lazy" alt="' + f.anlatim[0] + '" data-en-alt="' + f.anlatim[1] + '"></figure>';
  }

  customElements.define('alan-krokisi', class extends HTMLElement {
    connectedCallback() {
      var y = this.getAttribute('yalniz');
      this.innerHTML = '<div class="krokiler' + (y ? ' tek' : '') + '">' + (y ? ciz(y) : ciz('buyuk') + ciz('kucuk')) + '</div>' +
        '<p class="not"><span lang="tr">Görseller temsilîdir ve yapay zekâ ile hazırlanmıştır. Stantların sayısı ve yeri kesin yerleşim planına göre değişebilir.</span>' +
        '<span lang="en">Images are illustrative and were made with AI. The number and position of stands may change with the final layout.</span></p>';
    }
  });
})();
