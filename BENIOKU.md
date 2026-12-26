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
| Fuaye kartlarının yazıları | `kroki.js` (bütün sayfalara yansır) |
| Fuaye görselleri | `gorseller/fuaye-buyuk.webp` ve `gorseller/fuaye-kucuk.webp` |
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

## Yayınlamak
Site GitHub Pages ile yayınlanır, odtucemut.com ile aynı düzen. Değişiklikten sonra terminalde bu klasörde `git push` yaz, bir iki dakika içinde siteye yansır.

- `CNAME` dosyasını silme, silinirse alan adı çalışmaz.
- `.nojekyll` boş bir dosyadır, GitHub'ın dosyaları olduğu gibi yayınlamasını sağlar. O da kalsın.
- Depo herkese açık. Yayınlanmasını istemediğin notu veya dosyayı bu klasöre koyma.

### Alan adı ayarları (GoDaddy, bir kez yapılır)
| Tür | Ad | Değer |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | keremaksehirodtucemut-cpu.github.io |

## Aklında olsun
- Siteye form, analiz aracı veya çerez kullanan bir şey eklenirse üç yasal sayfa da güncellenmeli.
