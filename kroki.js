/* ============================================
   FUAYE KROKİLERİ
   Şimdilik temsilî çizim. Gerçek plan gelince yalnızca bu
   dosya değişecek; krokinin geçtiği bütün sayfalar güncellenir.
   Kullanım: <alan-krokisi></alan-krokisi>
   Bir alanı öne çıkarmak için: <alan-krokisi vurgu="enerji"></alan-krokisi>
   ============================================ */
customElements.define('alan-krokisi', class extends HTMLElement {
  connectedCallback() {
    var v = this.getAttribute('vurgu') || '';
    function yazi(x, y, boy, tr, en, sinif) {
      function satirlar(dil, metin) {
        var s = metin.split('|');
        return '<text lang="' + dil + '" class="' + (sinif || '') + '" font-size="' + boy + '">' + s.map(function (p, i) {
          return '<tspan x="' + x + '" y="' + (y + (i - (s.length - 1) / 2) * boy * 1.2 + boy * 0.35) + '">' + p + '</tspan>';
        }).join('') + '</text>';
      }
      return satirlar('tr', tr) + satirlar('en', en);
    }
    function blok(ad, renk, x, y, w, h, boy, tr, en) {
      return '<a href="/' + ad + '-alani"><g class="blok' + (v === ad ? ' vurgu' : '') + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + renk + '"/>' +
        yazi(x + w / 2, y + h / 2, boy, tr, en) + '</g></a>';
    }
    this.innerHTML =
      '<div class="krokiler">' +
      '<figure><figcaption><h3 lang="tr">Genel fuaye</h3><h3 lang="en">Main foyer</h3>' +
        '<span lang="tr">Enerji, sürdürülebilirlik ve diğer alanlar</span><span lang="en">Energy, sustainability and other areas</span></figcaption>' +
        '<div class="kroki' + (v ? ' vurgulu' : '') + '"><svg viewBox="0 0 800 560" role="group" aria-label="Genel fuayenin temsilî krokisi" data-en-aria-label="Illustrative sketch of the main foyer">' +
          '<rect x="135" y="3" width="530" height="76" rx="10" fill="#06184a"/>' + yazi(400, 41, 34, 'Kemal Kurdaş Ana Salonu', 'Kemal Kurdaş Main Hall') +
          '<rect x="3" y="84" width="794" height="473" fill="#f7fbfe"/><path class="duvar" d="M470 557H797V84H3V557H330"/>' +
          blok('enerji', '#1246c9', 34, 116, 346, 190, 36, 'Enerji|Alanı', 'Energy|Area') +
          blok('surdurulebilirlik', '#0b7f8c', 420, 116, 346, 190, 36, 'Sürdürülebilirlik|Alanı', 'Sustainability|Area') +
          '<g class="blok"><rect class="soluk" x="34" y="346" width="250" height="180" rx="14"/>' + yazi(159, 436, 36, 'Diğer|alanlar', 'Other|areas', 'koyu-yazi') + '</g>' +
          '<g class="blok"><rect class="soluk" x="516" y="346" width="250" height="180" rx="14"/>' + yazi(641, 436, 36, 'Diğer|alanlar', 'Other|areas', 'koyu-yazi') + '</g>' +
          '<path d="M400 540V470M376 494L400 466L424 494" fill="none" stroke="#475a7a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
          yazi(400, 432, 34, 'Giriş', 'Entrance', 'ince') +
        '</svg></div></figure>' +
      '<figure><figcaption><h3 lang="tr">Küçük fuaye</h3><h3 lang="en">Small foyer</h3>' +
        '<span lang="tr">Startup Zone</span><span lang="en">Startup Zone</span></figcaption>' +
        '<div class="kroki' + (v ? ' vurgulu' : '') + '"><svg viewBox="0 0 480 560" role="group" aria-label="Küçük fuayenin temsilî krokisi" data-en-aria-label="Illustrative sketch of the small foyer">' +
          '<rect x="3" y="3" width="474" height="554" fill="#f7fbfe"/><path class="duvar" d="M300 557H477V3H3V557H180"/>' +
          blok('startup', '#0f8a4b', 34, 34, 412, 390, 46, 'Startup|Zone', 'Startup|Zone') +
          '<path d="M240 552V520M220 532L240 510L260 532" fill="none" stroke="#475a7a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
          yazi(240, 470, 30, 'Giriş', 'Entrance', 'ince') +
        '</svg></div></figure></div>' +
      '<p class="not"><span lang="tr">Krokiler temsilîdir ve ölçekli değildir. Alanların kesin yerleri salon planı netleşince güncellenecek. Bir alanın üstüne tıklayarak sayfasına gidebilirsiniz.</span>' +
      '<span lang="en">These sketches are illustrative and not to scale. Exact locations will be updated once the floor plan is final. Select an area to open its page.</span></p>';
  }
});
