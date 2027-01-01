# Kızıl Tilki: Büyük Macera (raylı sürüm)
`index.html` dosyasını açın. `file://` ile de çalışır (JSON okunamazsa `js/subway.js` içindeki yedek değerler kullanılır).

- Kaydır / ok tuşları / WASD: şerit, zıplama, çift zıplama, hızlı iniş ve kayma
- H veya Kaykay düğmesi: 2 mermi karşılığı, 8 sn boyunca tek çarpmayı karşılar
- X / sol tık: ateş
- Engeller: ▲ zıpla, ▼ kay, ▲▼ ikisi de olur; sarı rampalı vagonların üstünde koşulur

Ayarlar: `levels.json`, `patterns.json` ([tip, şerit, uzaklık, uzunluk, rampa]; v vagon, b bariyer, u üst engel, c kombine), `themes.json`, `powerups.json`.

## Görsel katman (js/gorsel.js)
Paralaks arka plan, 5 orta plan yapı tipi, yakın çevre nesneleri, dünyaya göre hava parçacıkları, eklemli koşu/zıplama/kayma animasyonu, iniş sarsıntısı, son an kıvılcımı, geniş ekran yan panelleri.
