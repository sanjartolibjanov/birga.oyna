import json, subprocess, sys, array
W = {
 'q2': ([("Kurak",0),("bilan",.4),("boshlab,",.6),("katta",1.24),("mashinagacha",1.56),("yetib",2.24),("bora",2.48),("olasizmi?",2.76),("Qor",3.76),("kuring,",4.04),("pul",4.6),("yig'ing",4.84),("—",5.52),("avval",5.68),("pikap,",5.92),("keyin",6.64),("haqiqiy",7.04),("qor",7.68),("tozalash",8.0),("mashinasi!",8.4),("Kommentga",9.44),("plyus",9.92),("yozing",10.24),("yoki",10.8),("profildagi",11.2),("havolani",11.84),("bosing!",12.32)],
        .5, [(3.72,.7),(5.36,.5),(9.40,.79)]),
 'q3': ([("Do'stingiz",0),("bilan",.64),("bitta",.96),("tumanda",1.28),("qor",1.72),("kurganmisiz?",2.0),("Taklif",3.093),("yuboring",3.44),("—",4.08),("u",4.16),("bir",4.4),("bosishda",4.68),("yoningizda",5.08),("paydo",5.68),("bo'ladi.",5.96),("To'rt",6.72),("kishi",6.96),("bo'lsangiz,",7.16),("ko'cha",7.96),("bir",8.4),("zumda",8.56),("toza!",8.92),("Kommentga",9.68),("plyus",10.24),("yozing",10.48),("yoki",10.96),("profildagi",11.44),("havolani",12.04),("bosing!",12.56)],
        .45, [(3.06,.6),(6.68,.5),(9.64,.7)]),
 'q4': ([("Qaysi",0),("tuman",.36),("eng",.8),("ko'p",1.08),("qor",1.36),("kurdi?",1.6),("Har",2.48),("bir",2.72),("tuman",2.84),("o'z",3.24),("ko'chalarini",3.48),("tozalab,",4.08),("xaritada",4.68),("yuqoriga",5.2),("ko'tarilyapti.",5.64),("Sizning",6.84),("tumaningiz",7.16),("ham",7.8),("oldinga",8.0),("chiqsinmi?",8.4),("Kommentga",9.44),("plyus",9.92),("yozing",10.24),("yoki",10.8),("profildagi",11.28),("havolani",11.92),("bosing!",12.533)],
        .5, [(2.36,.6),(6.82,.6),(9.40,.79)]),
}
SR = 44100
for d, (words, off, cuts) in W.items():
    raw = subprocess.run(['ffmpeg','-v','error','-i',f'{d}/raw.mp3','-f','s16le','-ac','1','-ar',str(SR),'-'], capture_output=True).stdout
    a = array.array('h'); a.frombytes(raw)
    out = array.array('h', [0]*int(off*SR)); prev = 0
    for (t, p) in cuts:
        i = int(t*SR); out.extend(a[prev:i]); out.extend([0]*int(p*SR)); prev = i
    out.extend(a[prev:])
    subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ac','1','-ar',str(SR),'-i','-','-c:a','libmp3lame','-b:a','192k',f'{d}/voice.mp3'], input=out.tobytes())
    nw = []
    for w, s in words:
        sh = off + sum(p for t, p in cuts if s > t)
        nw.append(['+' if w == 'plyus' else w, round(s + sh, 3)])
    json.dump(nw, open(f'{d}/words.json','w'), ensure_ascii=False)
    k = [s for w, s in nw if w == 'Kommentga'][0]
    print(d, 'K', k, 'gameDur', round(k-.08+.15, 3), len(out)/SR)
