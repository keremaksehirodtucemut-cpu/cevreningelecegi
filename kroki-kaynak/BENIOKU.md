# Fuaye görüntüleri nasıl üretiliyor?

- `buyuk.py`: büyük fuaye (33,4 x 16,5 m = yaklaşık 550 m²)
- `kucuk.py`: küçük fuaye (10,5 x 9,5 m = yaklaşık 100 m²)
- `esya.py`: insan, bitki, sandalye. `isin.py`: görüntüyü hesaplayan bölüm.

Ölçüler metre cinsindendir. Stantlar her iki dosyada da "── stantlar" başlığının altında.

Gerekenler: Python, `numpy`, `numba`, `pillow`.

    python3 buyuk.py 0.4 24 1    # hızlı deneme (birkaç saniye)
    python3 buyuk.py 0.95 60 5   # son kalite (birkaç dakika)

Çıkan `buyuk.png`, webp'ye çevrilip `gorseller/kroki-buyuk.webp` olarak kaydedilir.
Yanındaki `buyuk.json`, numaraların görüntüdeki yerini (soldan %, üstten %) verir; bu sayılar `kroki.js` içine yazılır.
