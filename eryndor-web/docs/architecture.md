# Eryndor dikey dilim
Akış: istemci niyet yollar (`shared/schemas/protocol.json`), sunucu 10 Hz durum yayınlar. Bölgeler örneklenmiş (instanced), portalla geçilir. Profil `server/profiller.json` + `.yedek`.

## Güvenlik
Hız, sınır, menzil, bekleme süresi, mana, hasar, ganimet ve envanter sunucuda hesaplanır. Saniyede 60 mesaj ve 1 KB sınırı, origin kontrolü, rastgele oturum anahtarı, yalnız `client/` ve `shared/` sunulur.
Eksik: TLS, hesap/parola, veritabanı. İnternete açmayın.

## Animasyon sözleşmesi
Action adı `Run` veya `KizilTilki_Run` biçiminde: Idle, Run, Sprint, Jump, Roll, LightAttack, HeavyAttack, CastSkill, Hit, Mount, Emote. İstemci şu an Idle, Run, Roll, LightAttack, HeavyAttack, CastSkill oynatır.

## Sonraki aşamalar
Parti, lonca, pazar/ticaret, binek/pet, zırh ve kozmetik, görev zinciri, zindan örneği, ağırlık, aksiyon kamerası.
