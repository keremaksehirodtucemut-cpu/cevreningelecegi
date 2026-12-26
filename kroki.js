/* ============================================
   FUAYE KROKİLERİ
   Görüntüler: gorseller/kroki-buyuk.webp ve kroki-kucuk.webp
   Üzerlerindeki numaraların yeri ve açıklamaları aşağıda.
   Yerleşim değişirse görüntüler "kroki-kaynak" klasöründen yeniden üretilir.

   Kullanım: <alan-krokisi></alan-krokisi>
   Yalnızca küçük fuaye için: <alan-krokisi yalniz="kucuk"></alan-krokisi>
   ============================================ */
(function () {
  /* noktalar: [numara, soldan %, üstten %]   liste: [Türkçe, İngilizce] */
  var FUAYELER = {
    buyuk: {
      ad: ['Büyük Fuaye', 'Main Foyer'], alan: 550, en: 1380, boy: 1421,
      anlatim: ['Büyük fuayenin üstten görünümü: önde ana giriş, karşı uçta arka giriş, sağ ortada Kemal Kurdaş Ana Salonu kapıları, sol ortada küçük fuayeye geçiş, iki duvar boyunca ve ortada stantlar', 'View of the main foyer from above: the main entrance in front, the rear entrance at the far end, the Kemal Kurdaş Main Hall doors in the middle of the right wall, the way to the small foyer in the middle of the left wall, stands along both walls and in the centre'],
      noktalar: [[1, 50, 81.6], [2, 50, 1.2], [3, 81.7, 29.3], [4, 18.3, 29.3], [5, 17.3, 56.3], [5, 82.7, 56.3], [6, 50, 47.6], [6, 50, 16.3]],
      liste: [['Ana giriş', 'Main entrance'], ['Arka giriş', 'Rear entrance'], ['Kemal Kurdaş Ana Salonu girişi', 'Kemal Kurdaş Main Hall entrance'], ['Küçük fuayeye geçiş', 'Way to the small foyer'], ['Duvar boyunca kurumsal stantlar', 'Corporate stands along the walls'], ['Orta alan stantları', 'Central stands']]
    },
    kucuk: {
      ad: ['Küçük Fuaye: Startup Zone', 'Small Foyer: Startup Zone'], alan: 100, en: 1602, boy: 1300,
      anlatim: ['Küçük fuayenin üstten görünümü: arkada büyük fuayeden geçiş, merdivenin üstünde ve altında girişim stantları', 'View of the small foyer from above: the way in from the main foyer at the back, startup stands above and below the stairs'],
      noktalar: [[1, 50.0, 22.5], [2, 66.0, 18.7], [2, 34.0, 18.7], [3, 83.4, 55.6], [3, 16.6, 55.6], [3, 50.0, 51.7]],
      liste: [['Büyük fuayeden geçiş', 'Way in from the main foyer'], ['Merdivenin üstündeki girişim stantları', 'Startup stands above the stairs'], ['Merdivenin altındaki girişim stantları', 'Startup stands below the stairs']]
    }
  };

  function iki(etiket, yazi) { return '<' + etiket + ' lang="tr">' + yazi[0] + '</' + etiket + '><' + etiket + ' lang="en">' + yazi[1] + '</' + etiket + '>'; }

  function ciz(ad) {
    var f = FUAYELER[ad];
    return '<figure><figcaption>' + iki('h3', f.ad) + '<p>' + f.alan + ' m²</p></figcaption>' +
      '<div class="kroki" style="aspect-ratio:' + f.en + '/' + f.boy + '"><img src="/gorseller/kroki-' + ad + '.webp" width="' + f.en + '" height="' + f.boy + '" loading="lazy" alt="' + f.anlatim[0] + '" data-en-alt="' + f.anlatim[1] + '">' +
      f.noktalar.map(function (n) { return '<i aria-hidden="true" style="left:' + n[1] + '%;top:' + n[2] + '%">' + n[0] + '</i>'; }).join('') + '</div>' +
      '<ol class="aciklama">' + f.liste.map(function (l) { return '<li>' + iki('span', l) + '</li>'; }).join('') + '</ol></figure>';
  }

  customElements.define('alan-krokisi', class extends HTMLElement {
    connectedCallback() {
      var y = this.getAttribute('yalniz');
      this.innerHTML = '<div class="krokiler' + (y ? ' tek' : '') + '">' + (y ? ciz(y) : ciz('buyuk') + ciz('kucuk')) + '</div>' +
        '<p class="not"><span lang="tr">Görseller temsilîdir. Stantların sayısı ve yeri kesin yerleşim planına göre değişebilir.</span>' +
        '<span lang="en">Images are illustrative. The number and position of stands may change with the final layout.</span></p>';
    }
  });
})();
