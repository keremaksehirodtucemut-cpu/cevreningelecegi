/* ============================================
   FUAYE KARTLARI
   Görseller: gorseller/fuaye-buyuk.webp ve fuaye-kucuk.webp
   (temsilî, yapay zekâ ile hazırlandı). Yenisini koyarken aynı adı ve
   aynı en-boy oranını (608 x 572) kullan ya da aşağıdaki EN ve BOY'u değiştir.

   Kullanım: <alan-krokisi></alan-krokisi>
   Yalnızca küçük fuaye için: <alan-krokisi yalniz="kucuk"></alan-krokisi>
   ============================================ */
(function () {
  var EN = 608, BOY = 572;
  /* Her yazı: [Türkçe, İngilizce] */
  var FUAYELER = {
    buyuk: {
      ad: ['Büyük Fuaye', 'Main Foyer'], alan: 550,
      anlatim: ['Büyük fuayenin temsilî görseli: cam tavanın altında iki yanda ve ortada sıralanan kurumsal stantlar, karşıda giriş kapısı', 'Illustrative image of the main foyer: corporate stands along both sides and in the centre under the glass roof, with an entrance at the far end'],
      liste: [['İki uçta birer giriş', 'An entrance at each end'], ['Sağ ortada Kemal Kurdaş Ana Salonu girişi', 'Kemal Kurdaş Main Hall entrance, middle right'], ['Sol ortada küçük fuayeye geçiş', 'Way to the small foyer, middle left'], ['Duvar boyunca ve orta alanda kurumsal stantlar', 'Corporate stands along the walls and in the centre']]
    },
    kucuk: {
      ad: ['Küçük Fuaye: Startup Zone', 'Small Foyer: Startup Zone'], alan: 100,
      anlatim: ['Küçük fuayenin temsilî görseli: mavi tonozun altında, merdivenin üstünde ve altında girişim stantları', 'Illustrative image of the small foyer: startup stands above and below the stairs under the blue vault'],
      liste: [['Büyük fuayeden geçiş', 'Way in from the main foyer'], ['Merdivenin üstünde girişim stantları', 'Startup stands above the stairs'], ['Merdivenin altında girişim stantları', 'Startup stands below the stairs']]
    }
  };

  function iki(etiket, yazi) { return '<' + etiket + ' lang="tr">' + yazi[0] + '</' + etiket + '><' + etiket + ' lang="en">' + yazi[1] + '</' + etiket + '>'; }

  function ciz(ad) {
    var f = FUAYELER[ad];
    return '<figure><figcaption>' + iki('h3', f.ad) + '<p>' + f.alan + ' m²</p></figcaption>' +
      '<img src="/gorseller/fuaye-' + ad + '.webp" width="' + EN + '" height="' + BOY + '" loading="lazy" alt="' + f.anlatim[0] + '" data-en-alt="' + f.anlatim[1] + '">' +
      '<ul class="aciklama">' + f.liste.map(function (l) { return '<li>' + iki('span', l) + '</li>'; }).join('') + '</ul></figure>';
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
