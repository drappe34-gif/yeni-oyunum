# Kızıl Tilki + Eryndor birleşik paketi
## Web
`python -m http.server 8000` veya `npx serve`. Vercel: bu klasörde `npx vercel --prod` (derleme komutu yok).
## Blender (proje klasöründe)
`blender -b "C:\ERYNDOR_3D\Characters\Eryndor_KizilTilki_Model_v3.blend" -P blender\export_eryndor.py`
## Unity 2022.3 LTS
1. `unity/` klasörünü Unity Hub'dan açın.
2. Create > Rendering > URP Asset (with Universal Renderer); Project Settings > Graphics ve Quality'ye atayın. Sahne kurmadan önce yapın.
3. Active Input Handling: Input System Package.
4. Menü: Eryndor > Sahne Kur, sonra Play. WASD, Boşluk, Sol Shift, fare sol/sağ.
5. Derleme: File > Build Settings > Windows > Build.

Komut satırı (sahne kurulduktan sonra): `Unity.exe -batchmode -quit -projectPath unity -buildWindows64Player Build\Eryndor.exe`
## eryndor-web
Ayrı tarayıcı prototipi ve sunucusu: `node server/server.js`. Unity istemcisi henüz buna bağlı değil.
