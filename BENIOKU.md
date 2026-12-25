# Çevrenin Geleceği sitesi

## Bilgisayarında açmak
Bu klasörde `python3 onizle.py` çalıştır, tarayıcıda http://localhost:8027 adresine git.
Dosyalara çift tıklayarak açarsan menü ve linkler çalışmaz.

## Neyi nereden değiştiririm?
| Ne | Nerede |
|---|---|
| 2027 hedefleri | `index.html`, "2. HEDEFLER" yazan bölüm |
| Sıkça sorulan sorular | `index.html`, "5. SIKÇA SORULAN SORULAR" bölümü |
| Ozon'un sohbet penceresi (Palmate; önce bilgileri 2027'ye güncellenmeli) | `index.html`, "4. OZON" bölümündeki not |
| Menü ve sayfa altı | `script.js` (bütün sayfalara yansır) |
| Fuaye krokilerinin numaraları ve açıklamaları | `kroki.js` (bütün sayfalara yansır) |
| Fuaye krokilerinin görüntüsü (stant sayısı, renk, yerleşim) | `kroki-kaynak/` klasörü, içindeki `BENIOKU.md` |
| Renkler | `style.css`, en üstteki `:root` bloğu |
| Program | `program.html`, içinde örnek satır hazır |
| Geçen yılın fotoğrafları | `birinci-zirve.html` ve `fotograflar/` klasörü |
| Geçen yılın konuşmacıları | `birinci-zirve.html`, "KONUŞMACILAR" notu ve `fotograflar/konusmacilar/` klasörü |
| Logo | `gorseller/logo-beyaz.png` (koyu zeminde kullanılan) |
| Dil bayrakları | `script.js`, `BAYRAK_TR` ve `BAYRAK_EN` |

Her yazı iki kez geçer: `lang="tr"` olan Türkçe, `lang="en"` olan İngilizce sayfada görünür.
Birini değiştirince diğerini de değiştir.

Sayfalarda "YER TUTUCU" diye aratırsan henüz bilgi bekleyen yerleri bulursun.
Adresin sonuna `?lang=en` eklersen sayfa İngilizce açılır (yabancı kurumlara link atarken işe yarar).

## Yayına alırken
- Linkler uzantısız (`/vizyon`). GitHub Pages bunu kendisi çözer. Vercel'de "Clean URLs" ayarı açılmalı.
- Siteye form, analiz aracı veya çerez kullanan bir şey eklenirse üç yasal sayfa da güncellenmeli.
