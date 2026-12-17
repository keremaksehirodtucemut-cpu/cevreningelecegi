/* ============================================
   FUAYE KROKİLERİ (üç boyutlu, temsilî)
   Gerçek plan gelince yalnızca bu dosya değişecek; krokinin
   geçtiği bütün sayfalar güncellenir.

   Kullanım: <alan-krokisi></alan-krokisi>
   Bir alanı öne çıkarmak için: <alan-krokisi vurgu="enerji"></alan-krokisi>

   Yerleşim en alttaki "GENEL FUAYE" ve "KÜÇÜK FUAYE" bölümlerinde.
   Konumlar (x, y) birim kareyle yazılır: x sağ alta, y sol alta doğru artar.
   ============================================ */
(function () {
  var OLCEK = 40, RENK = { enerji: '#2f7bff', surdurulebilirlik: '#12b5b0', startup: '#2fd07f', diger: '#7d95c9' };

  /* Sahne: kareli zemindeki (x, y, z) noktasını ekrana çevirir */
  function Sahne(sol, ust) {
    function n(x, y, z) { return [(sol + (x - y) * 0.866 * OLCEK).toFixed(1), (ust + (x + y) * 0.5 * OLCEK - (z || 0) * OLCEK).toFixed(1)]; }
    function cokgen(noktalar, renk, ek) {
      return '<path d="M' + noktalar.map(function (p) { return n(p[0], p[1], p[2]).join(' '); }).join('L') + 'Z" fill="' + renk + '" ' + (ek || '') + '/>';
    }
    function kutu(x, y, w, d, h, renk, z) {
      z = z || 0; var t = z + h;
      var sol_ = [[x, y + d, z], [x + w, y + d, z], [x + w, y + d, t], [x, y + d, t]];
      var sag_ = [[x + w, y, z], [x + w, y + d, z], [x + w, y + d, t], [x + w, y, t]];
      return cokgen(sol_, renk) + cokgen(sol_, '#021030', 'fill-opacity=".22"') + cokgen(sag_, renk) + cokgen(sag_, '#021030', 'fill-opacity=".45"') +
        cokgen([[x, y, t], [x + w, y, t], [x + w, y + d, t], [x, y + d, t]], renk) + cokgen([[x, y, t], [x + w, y, t], [x + w, y + d, t], [x, y + d, t]], '#fff', 'fill-opacity=".18"');
    }
    function golge(x, y, r) { var p = n(x, y); return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="' + r + '" ry="' + r * 0.5 + '" fill="#020b22" fill-opacity=".4"/>'; }

    var s = {
      n: n, cokgen: cokgen, kutu: kutu,
      hali: function (x, y, w, d, renk) { return cokgen([[x, y], [x + w, y], [x + w, y + d], [x, y + d]], renk, 'class="hali" fill-opacity=".5" stroke="' + renk + '" stroke-width="3" stroke-linejoin="round"'); },
      insan: function (x, y, ust_, ten) {
        var p = n(x, y), a = +p[0], b = +p[1];
        return golge(x, y, 10) + '<path d="M' + (a - 5) + ' ' + (b - 1) + 'v-16h10v16z" fill="#17274f"/><path d="M' + (a - 8) + ' ' + (b - 13) + 'v-13a8 8 0 0 1 16 0v13z" fill="' + ust_ + '"/><circle cx="' + a + '" cy="' + (b - 42) + '" r="6.6" fill="' + (ten || '#e8b48f') + '"/><path d="M' + (a - 7) + ' ' + (b - 42) + 'a7 7 0 0 1 14 0q-7 -5 -14 0z" fill="#2b1b17"/>';
      },
      /* stant: arkada renkli pano, önde tezgâh */
      stant: function (x, y, renk, pano) {
        return kutu(x, y, 2, 0.14, 1.75, renk) +
          cokgen([[x + 0.2, y + 0.14, 0.95], [x + 1.8, y + 0.14, 0.95], [x + 1.8, y + 0.14, 1.55], [x + 0.2, y + 0.14, 1.55]], pano || '#eaf6ff') +
          kutu(x + 0.15, y + 0.75, 1.7, 0.5, 0.72, '#eef5ff') +
          cokgen([[x + 0.15, y + 1.25, 0], [x + 1.85, y + 1.25, 0], [x + 1.85, y + 1.25, 0.3], [x + 0.15, y + 1.25, 0.3]], renk);
      },
      bilgisayar: function (x, y, z) {
        return cokgen([[x, y, z], [x + 0.5, y, z], [x + 0.5, y, z + 0.36], [x, y, z + 0.36]], '#0a1c45') + cokgen([[x + 0.05, y, z + 0.05], [x + 0.45, y, z + 0.05], [x + 0.45, y, z + 0.31], [x + 0.05, y, z + 0.31]], '#7fdcf5') + cokgen([[x, y, z], [x + 0.5, y, z], [x + 0.5, y + 0.3, z], [x, y + 0.3, z]], '#c6d6ee');
      },
      agac: function (x, y, b) {
        b = b || 1; var p = n(x, y), a = +p[0], c = +p[1];
        function top(dx, dy, r, f) { return '<circle cx="' + (a + dx * b) + '" cy="' + (c + dy * b) + '" r="' + r * b + '" fill="' + f + '"/>'; }
        return golge(x, y, 17 * b) + '<path d="M' + (a - 11 * b) + ' ' + (c - 17 * b) + 'h' + 22 * b + 'l' + (-3 * b) + ' ' + 18 * b + 'h' + (-16 * b) + 'z" fill="#eaf2ff"/><path d="M' + a + ' ' + (c - 16 * b) + 'v' + (-22 * b) + '" stroke="#6b4a35" stroke-width="' + 4 * b + '"/>' +
          top(-9, -42, 13, '#138a52') + top(10, -44, 13, '#1aa362') + top(0, -57, 14, '#35c77d') + top(-3, -60, 6, '#6be3a3');
      },
      masa: function (x, y) {
        var p = n(x, y), a = +p[0], c = +p[1];
        return golge(x, y, 18) + '<path d="M' + (a - 13) + ' ' + (c - 34) + 'q3 20 -2 33q15 8 30 0q-5 -13 -2 -33z" fill="#c3d0ea"/><path d="M' + (a + 2) + ' ' + (c - 32) + 'q6 20 5 35q5 -1 8 -3q-5 -13 -2 -34z" fill="#8ea2cb"/><ellipse cx="' + a + '" cy="' + (c - 35) + '" rx="17" ry="8.5" fill="#f4f8ff"/><circle cx="' + (a - 5) + '" cy="' + (c - 38) + '" r="2.6" fill="#4ce39a"/><circle cx="' + (a + 5) + '" cy="' + (c - 36) + '" r="2.6" fill="#7fdcf5"/>';
      },
      panel: function (x, y) {
        function k(u, v) { return [x + u * 1.5, y + 1 - v, 0.3 + v * 0.75]; }
        var c = '';
        for (var i = 1; i < 4; i++) c += 'M' + n.apply(0, k(i / 4, 0)).join(' ') + 'L' + n.apply(0, k(i / 4, 1)).join(' ');
        c += 'M' + n.apply(0, k(0, 0.5)).join(' ') + 'L' + n.apply(0, k(1, 0.5)).join(' ');
        return cokgen([[x, y + 1, 0], [x + 1.5, y + 1, 0], [x + 1.5, y, 0], [x, y, 0]], '#020b22', 'fill-opacity=".35"') + kutu(x + 0.65, y + 0.45, 0.16, 0.16, 0.6, '#9fb4d8') +
          cokgen([k(0, 0), k(1, 0), k(1, 1), k(0, 1)], '#1d4fd0', 'stroke="#e6f3ff" stroke-width="2.5" stroke-linejoin="round"') + '<path d="' + c + '" stroke="#8fd0ff" stroke-width="1.5"/>';
      },
      turbin: function (x, y) {
        var t = n(x, y, 2.9), a = n(x, y), k = '';
        for (var i = 0; i < 3; i++) k += '<path transform="rotate(' + (i * 120 + 14) + ' ' + t + ')" d="M' + t[0] + ' ' + t[1] + 'q6 -16 1 -44q-6 12 -5 42z" fill="#f4fbff"/>';
        return golge(x, y, 15) + '<path d="M' + (a[0] - 4) + ' ' + a[1] + 'L' + (t[0] - 1.6) + ' ' + t[1] + 'h3.2L' + (+a[0] + 4) + ' ' + a[1] + 'z" fill="#dbe9fb"/><g class="pervane" style="transform-origin:' + t[0] + 'px ' + t[1] + 'px">' + k + '</g><circle cx="' + t[0] + '" cy="' + t[1] + '" r="4.5" fill="#4ce39a"/>';
      },
      kovalar: function (x, y) { return ['#2f7bff', '#2fd07f', '#f2c94c'].map(function (f, i) { return kutu(x + i * 0.55, y, 0.42, 0.42, 0.7, f) + kutu(x + i * 0.55 - 0.03, y - 0.03, 0.48, 0.48, 0.1, '#eaf2ff', 0.7); }).join(''); },
      sutun: function (x, y, h) {
        var p = n(x, y), a = +p[0], c = +p[1];
        return golge(x, y, 18) + '<path d="M' + (a - 11) + ' ' + c + 'V' + (c - h * OLCEK) + 'h22V' + c + 'a11 5.5 0 0 1 -22 0z" fill="#b9cbea"/><path d="M' + (a + 3) + ' ' + (c + 5) + 'V' + (c - h * OLCEK) + 'h8V' + c + 'q-2 4 -8 5z" fill="#7f95c2"/><ellipse cx="' + a + '" cy="' + (c - h * OLCEK) + '" rx="11" ry="5.5" fill="#e6effc"/>';
      },
      /* zemin ve arkadaki iki duvar */
      oda: function (W, D, H) {
        var c = '', i;
        for (i = 1; i < W; i++) c += 'M' + n(i, 0).join(' ') + 'L' + n(i, D).join(' ');
        for (i = 1; i < D; i++) c += 'M' + n(0, i).join(' ') + 'L' + n(W, i).join(' ');
        return cokgen([[0, D, 0], [W, D, 0], [W, D, -0.35], [0, D, -0.35]], '#8fb0e6') + cokgen([[W, 0, 0], [W, D, 0], [W, D, -0.35], [W, 0, -0.35]], '#5f82c2') +
          cokgen([[0, 0], [W, 0], [W, D], [0, D]], '#dfeafb') + '<path d="' + c + '" stroke="#b4c8ea" stroke-width="1.2"/>' +
          cokgen([[0, 0, 0], [W, 0, 0], [W, 0, H], [0, 0, H]], '#16397f') + cokgen([[0, 0, 0], [0, D, 0], [0, D, H], [0, 0, H]], '#0f2c68') +
          cokgen([[0, 0, H], [W, 0, H], [W, -0.2, H], [-0.2, -0.2, H], [-0.2, D, H], [0, D, H]], '#a9c6f5');
      },
      /* duvara yazı: yan="arka" sağdaki, yan="sol" soldaki duvar */
      duvarYazisi: function (yan, x, z, boy, tr, en, renk) {
        var p = yan === 'arka' ? n(x, 0, z) : n(0, x, z), m = yan === 'arka' ? '.866 .5' : '.866 -.5';
        return [['tr', tr], ['en', en]].map(function (d) { return '<text lang="' + d[0] + '" transform="matrix(' + m + ' 0 1 ' + p.join(' ') + ')" text-anchor="middle" font-size="' + boy + '" fill="' + (renk || '#fff') + '">' + d[1] + '</text>'; }).join('');
      },
      pencere: function (y1, y2, z1, z2) { return cokgen([[0, y1, z1], [0, y2, z1], [0, y2, z2], [0, y1, z2]], '#8fd8f7', 'fill-opacity=".75" stroke="#dff5ff" stroke-width="2"'); },
      giris: function (x, D) {
        var ok = [[x - 0.22, D - 0.2], [x - 0.22, D - 1.1], [x - 0.6, D - 1.1], [x, D - 1.8], [x + 0.6, D - 1.1], [x + 0.22, D - 1.1], [x + 0.22, D - 0.2]];
        return cokgen(ok, '#1246c9');
      },
      /* havada duran isim etiketi */
      etiket: function (x, y, z, renk, tr, en) {
        var p = n(x, y, z);
        return '<g class="etiket">' + [['tr', tr], ['en', en]].map(function (d) {
          var g = d[1].length * 12.6 + 36;
          return '<g lang="' + d[0] + '"><path d="M' + (p[0] - 8) + ' ' + p[1] + 'h16l-8 12z" fill="#fff"/><rect x="' + (p[0] - g / 2) + '" y="' + (p[1] - 40) + '" width="' + g + '" height="41" rx="11" fill="#fff"/><text x="' + p[0] + '" y="' + (p[1] - 12) + '" text-anchor="middle" font-size="23" fill="' + renk + '">' + d[1] + '</text></g>';
        }).join('') + '</g>';
      }
    };
    return s;
  }

  /* Arkadakiler önce çizilsin diye derinliğe göre sıralar. Her öğe: [x, y, çizim] */
  function sirala(l) { return l.sort(function (a, b) { return a[0] + a[1] - b[0] - b[1]; }).map(function (o) { return o[2]; }).join(''); }

  customElements.define('alan-krokisi', class extends HTMLElement {
    connectedCallback() {
      var v = this.getAttribute('vurgu') || '';
      function bolge(ad, icerik) {
        var sinif = 'bolge' + (v === ad ? ' vurgu' : '');
        return ad === 'diger' ? '<g class="' + sinif + '">' + icerik + '</g>' : '<a class="' + sinif + '" href="/' + ad + '-alani" tabindex="-1">' + icerik + '</a>';
      }
      var sv = ' class="kroki' + (v ? ' vurgulu' : '') + '"';

      /* ── GENEL FUAYE (16 x 10) ── */
      var g = Sahne(366, 168);
      var genel = '<svg' + sv + ' viewBox="0 0 930 715" role="img" aria-label="Genel fuayenin üç boyutlu temsilî çizimi: arkada ana salon, solda Enerji Alanı, sağda Sürdürülebilirlik Alanı, önde diğer alanlar" data-en-aria-label="Illustrative 3D drawing of the main foyer: the main hall at the back, the Energy Area on the left, the Sustainability Area on the right and other areas in front">' +
        g.oda(16, 10, 3.6) +
        [0.8, 3.1, 5.4, 7.7].map(function (y) { return g.pencere(y, y + 1.7, 0.9, 2.9); }).join('') +
        // ana salonun kapıları
        [4.1, 7.1].map(function (x) { return g.cokgen([[x, 0, 0], [x + 2.6, 0, 0], [x + 2.6, 0, 2.05], [x, 0, 2.05]], '#061230') + g.cokgen([[x + 0.12, 0, 0], [x + 1.24, 0, 0], [x + 1.24, 0, 1.93], [x + 0.12, 0, 1.93]], '#4ce39a', 'fill-opacity=".85"') + g.cokgen([[x + 1.36, 0, 0], [x + 2.48, 0, 0], [x + 2.48, 0, 1.93], [x + 1.36, 0, 1.93]], '#4ce39a', 'fill-opacity=".85"'); }).join('') +
        g.duvarYazisi('arka', 7, 2.62, 31, 'Kemal Kurdaş Ana Salonu', 'Kemal Kurdaş Main Hall') +
        g.giris(8, 10) +
        bolge('enerji', g.hali(0.7, 1.2, 6, 3.9, RENK.enerji) + sirala([
          [1.1, 1.5, g.stant(1.1, 1.5, RENK.enerji)], [4.2, 1.5, g.stant(4.2, 1.5, RENK.enerji)],
          [3.7, 2.3, g.turbin(3.65, 2.2)], [1.3, 4.2, g.panel(1.2, 3.7)], [4.4, 4.4, g.panel(4.6, 3.7)],
          [2.2, 3.3, g.insan(2.3, 3.2, '#f4f8ff')], [3.6, 3.9, g.insan(3.5, 3.9, '#4ce39a', '#c98d66')], [5.4, 3.2, g.insan(5.5, 3.2, '#ffd27a')]])) +
        bolge('surdurulebilirlik', g.hali(9.3, 1.2, 6, 3.9, RENK.surdurulebilirlik) + sirala([
          [9.8, 1.5, g.stant(9.7, 1.5, RENK.surdurulebilirlik)], [12.8, 1.5, g.stant(12.8, 1.5, RENK.surdurulebilirlik)],
          [12.3, 2, g.agac(12.25, 2.2, 1.15)], [15, 3.1, g.agac(14.9, 3.4, 0.95)], [9.9, 4.2, g.agac(9.8, 4.6, 0.95)], [11.4, 4.3, g.kovalar(11.2, 4.3)],
          [10.7, 3.3, g.insan(10.8, 3.3, '#ffffff', '#c98d66')], [12.9, 3.6, g.insan(12.9, 3.6, '#2f7bff')], [13.7, 3.4, g.insan(13.9, 3.5, '#ff9d7a')]])) +
        // koridor
        sirala([[7.3, 2.6, g.insan(7.5, 2.4, '#7fdcf5')], [8.4, 3.1, g.insan(8.4, 3.2, '#ffffff', '#c98d66')], [7.8, 5.7, g.insan(7.7, 5.7, '#ffd27a')], [8.5, 5.8, g.insan(8.5, 5.9, '#2fd07f')], [3.2, 5.8, g.insan(3.3, 5.8, '#2f7bff')], [12.8, 5.8, g.insan(12.6, 5.9, '#f4f8ff')], [6.9, 5.2, g.sutun(6.95, 5.55, 2.2)], [9.1, 5.2, g.sutun(9.05, 5.55, 2.2)]]) +
        bolge('diger', g.hali(0.7, 6.5, 5.4, 2.9, RENK.diger) + g.hali(9.9, 6.5, 5.4, 2.9, RENK.diger) + sirala([
          [1.1, 6.8, g.stant(1.1, 6.7, RENK.diger)], [4.2, 7.3, g.masa(4.2, 7.4)], [5.4, 8.4, g.masa(5.4, 8.5)], [4.8, 7.2, g.insan(4.8, 7.1, '#4ce39a')], [3.5, 7.8, g.insan(3.5, 7.9, '#ffffff', '#c98d66')], [4.7, 8.7, g.insan(4.6, 8.8, '#ff9d7a')], [2.2, 8.4, g.insan(2, 8.5, '#7fdcf5')],
          [12.9, 6.8, g.stant(12.9, 6.7, RENK.diger)], [10.6, 7.3, g.masa(10.7, 7.4)], [11.8, 8.4, g.masa(11.9, 8.4)], [11.4, 7.2, g.insan(11.5, 7.2, '#2f7bff')], [11.1, 8.6, g.insan(11, 8.6, '#ffd27a')], [14, 8.4, g.insan(14.1, 8.5, '#f4f8ff')]])) +
        g.etiket(0.9, 2.3, 2.65, '#1246c9', 'Enerji Alanı', 'Energy Area') + g.etiket(12.9, 1.6, 2.1, '#0b7f8c', 'Sürdürülebilirlik Alanı', 'Sustainability Area') +
        g.etiket(2, 6.7, 2, '#44588c', 'Diğer alanlar', 'Other areas') +
        '</svg>';

      /* ── KÜÇÜK FUAYE (9 x 10) ── */
      var k = Sahne(362, 158);
      function masaustu(x, y) { return k.stant(x, y, RENK.startup) + k.bilgisayar(x + 0.35, y + 0.9, 0.72) + k.bilgisayar(x + 1.1, y + 0.9, 0.72); }
      var kucuk = '<svg' + sv + ' viewBox="0 0 690 560" role="img" aria-label="Küçük fuayenin üç boyutlu temsilî çizimi: Startup Zone, sunum ekranı ve girişim stantları" data-en-aria-label="Illustrative 3D drawing of the small foyer: the Startup Zone with a pitch screen and startup stands">' +
        k.oda(9, 10, 3.4) +
        [0.8, 3.1, 5.4, 7.7].map(function (y) { return k.pencere(y, y + 1.7, 0.9, 2.7); }).join('') +
        k.giris(4.5, 10) +
        bolge('startup', k.hali(0.6, 0.6, 7.8, 7.5, RENK.startup) +
          k.cokgen([[1.2, 0, 1], [7.8, 0, 1], [7.8, 0, 2.95], [1.2, 0, 2.95]], '#061230', 'stroke="#4ce39a" stroke-width="4" stroke-linejoin="round"') + k.duvarYazisi('arka', 4.5, 1.68, 36, 'Startup Zone', 'Startup Zone', '#4ce39a') +
          k.kutu(2.4, 0.5, 4.2, 1.2, 0.28, '#1246c9') + sirala([
          [4, 1, k.insan(3.9, 0.75, '#ffffff').replace(/^/, '<g transform="translate(0 -11)">') + '</g>'],
          [1, 3, masaustu(0.9, 3.1)], [5.6, 3, masaustu(5.9, 3.1)], [1, 5.8, masaustu(0.9, 5.9)], [5.6, 5.8, masaustu(5.9, 5.9)],
          [3.6, 2.6, k.insan(3.6, 2.7, '#2f7bff')], [4.5, 2.6, k.insan(4.6, 2.6, '#ffd27a', '#c98d66')], [5.2, 3.1, k.insan(5.3, 3.2, '#ff9d7a')],
          [3.5, 4.8, k.insan(3.4, 4.9, '#f4f8ff')], [2, 5, k.insan(1.9, 5, '#7fdcf5', '#c98d66')], [7, 5, k.insan(7.1, 5, '#2f7bff')], [4.4, 5.6, k.insan(4.5, 5.7, '#4ce39a')], [5.1, 5.7, k.insan(5.2, 5.9, '#ffffff')],
          [3.6, 7.4, k.insan(3.5, 7.5, '#ffd27a')], [7, 7.8, k.insan(7, 7.8, '#f4f8ff', '#c98d66')]])) +
        k.agac(0.6, 9.3, 1) + k.agac(8.4, 9.3, 1) + k.insan(5.7, 8.8, '#7fdcf5') +
        '</svg>';

      function satir(ad, tr, en) {
        var i = '<i style="background:' + RENK[ad] + '"></i><span lang="tr">' + tr + '</span><span lang="en">' + en + '</span>';
        return ad === 'diger' ? '<span class="duz">' + i + '</span>' : '<a href="/' + ad + '-alani">' + i + '</a>';
      }
      this.innerHTML = '<div class="krokiler">' +
        '<figure><figcaption><h3 lang="tr">Genel fuaye</h3><h3 lang="en">Main foyer</h3></figcaption>' + genel +
          '<div class="aciklama">' + satir('enerji', 'Enerji Alanı', 'Energy Area') + satir('surdurulebilirlik', 'Sürdürülebilirlik Alanı', 'Sustainability Area') + satir('diger', 'Diğer alanlar', 'Other areas') + '</div></figure>' +
        '<figure><figcaption><h3 lang="tr">Küçük fuaye</h3><h3 lang="en">Small foyer</h3></figcaption>' + kucuk +
          '<div class="aciklama">' + satir('startup', 'Startup Zone', 'Startup Zone') + '</div></figure></div>' +
        '<p class="not"><span lang="tr">Çizimler temsilîdir ve ölçekli değildir. Alanların kesin yerleri salon planı netleşince güncellenecek.</span>' +
        '<span lang="en">These drawings are illustrative and not to scale. Exact locations will be updated once the floor plan is final.</span></p>';
    }
  });
})();
