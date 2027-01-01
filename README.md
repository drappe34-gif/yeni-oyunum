# Kızıl Tilki: 3D raylı sürüm
Yerel test: `python -m http.server 8000` veya `npx serve`. Vercel: klasörü statik site olarak yükleyin.

GLB: `blender -b "C:\ERYNDOR_3D\Characters\Eryndor_KizilTilki_Model_v3.blend" -P blender\export_tilki.py -- "%CD%\assets\kizil-tilki.glb"` (proje klasöründe, cmd).
Beklenen klipler (ad içinde geçmesi yeterli): Run, Jump, Roll, Slide, Hit, Happy. Eksik klip için Run oynar; kayma ve takla kodla taklit edilir.

3D model yalnızca varsayılan kırmızı tilkide kullanılır; diğer karakter/hayvanlar 2D çizilir. Three.js r128 CDN'den yüklenir; internet veya WebGL yoksa oyun 2D çalışır. CDN'e izin vermeyen portallar için iki dosyayı projeye kopyalayın.
Kontroller: A/D, ←/→, W/Boşluk/↑, S/↓, H kaykay, X/sol tık ateş, mobilde kaydırma.
