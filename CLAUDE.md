# birga.oyna — Instagram rels

Bu repo ochiq: Instagram videoni shu yerdan oladi. Bu yerga parol, token yoki maxfiy fayl qo'yma.
Papkalar: `ertaga/`, `dyatlov/`, `temur/`, `yakun/`, `src/`, `qor/`, `story/` — videolar va ularni yasaydigan kod.

## Instagram rels (doimiy qoida)

- **Har bir rels videosining oxiriga profil havolasi sahnasini qo'sh** (4 s): Instagram profil
  (birga.telegramda.oyna) toza ko'rinishda, `t.me/pul_topar_oyinlarbot` havolasi yonadi, barmoq bosadi,
  ovoz: «O'yinga qo'shilish uchun profildagi havolani bosing!».
  - Tayyor klip: `yakun/end.mp4`. Qo'shish: `yakun/qosh.sh kirish.mp4 chiqish.mp4`.
  - Profil (bio, havola, logotip) o'zgarsa: `yakun/rend.js` ni tahrirla, kadrlarni qayta render qil
    (`node yakun/rend.js kadrlar_papkasi`), so'ng `end.mp4` ni qayta yig'.
  - Profil skrinshotidagi tahrirlash tugmalari («Ваша панель», «Редактировать профиль», «Поделиться профилем»)
    hech qachon ko'rsatilmaydi.
- Claude tokenini tejash (foydalanuvchi talabi; ElevenLabs krediti muammo emas): kadr/rasmlarni foydalanuvchiga
  tashlama; rasm generatsiyasini kamroq (≈10 ta, qismlarda qayta ishlat) va holatini kamroq tekshir; katta
  natijalarni python bilan qayta ishla; javoblar qisqa; yangi seriyani yangi suhbatda boshla.
- Format: 1080×1920, 30 fps, H.264 + AAC, ovoz ~-15/-16 LUFS.
- Ovoz: ElevenLabs, «Asilbek - Ads» (`fytsqG6MLzC2aCSw7MLa`), model `eleven_v4`. Boshqa ovoz ishlatma.
- Asosiy g'oya: do'stlar bilan birga, gaplashib, kulishib o'ynash qiziq. Do'stlar: Sanjar, Ismoil, Samandar, Hadicha.
- Qor o'yinida o'yin ichida mikrofon yo'q, uni va'da qilma (oy va pul o'yinlarida bor).
- Instagram: birga.telegramda.oyna (Windsor.ai, connector `instagram`, account `17841442018498313`).
  Video uchun ochiq havola: `https://raw.githubusercontent.com/sanjartolibjanov/birga.oyna/main/<fayl>`.

