import * as React from "react"
import { forwardRef, type ComponentType } from "react"

// Fundraiser page for Lena's battery: /lena, /fr/lena, /ua/lena, /de/lena.
// The Ukrainian page lives at /ua/ because readers take "uk" for the United Kingdom; its language code stays "uk".
// The numbers come from status.json in the public repo LorenzoLabs/battery-for-lena,
// so the counter changes without republishing the site. The values below are the
// fallback shown before the file loads, or if it does not load.
const h = React.createElement
const DATA = "https://lorenzolabs.github.io/battery-for-lena/"
// Images live in the Framer project (frame "Image library" on the /lena page keeps them referenced).
const LENA_IMG = "https://framerusercontent.com/images/"
const IMG = {
    workshop: LENA_IMG + "gvSup1zrc63PsV3QepwdxXWHj0.jpg",
    battery: LENA_IMG + "CTylo7SHhSprVAKCRioHkFtgpBc.webp",
    atWork: LENA_IMG + "jDfpet7SV8DzmgdB6dlkq7qRdQ.jpg",
    ring: LENA_IMG + "unF7YDcZbfrjd54892vUOpRJhQ.webp",
    parcel: LENA_IMG + "fr2VqPubVEJqCTaawMQSSJAcw.jpg",
}
// State on 1 December 2026, so the first paint (before status.json answers) already shows the box in Berlin.
const DEFAULTS = {
    collected: 447.67,
    gifts: 25,
    goal: 479,
    updated: "2026-12-01",
    stepsDone: 5,
    // PayPal.Me at its final address: paypal.me redirects twice, and only this address opens the PayPal app on phones.
    paypal: "https://www.paypal.com/paypalme/lorenzocarly1",
    // Revolut.me, added on 30 Nov for people without PayPal.
    revolut: "https://revolut.me/lorenzg850",
    invoice: DATA + "invoice.png",
    shipping: DATA + "shipping.png",
    arrival: DATA + "parcel.jpg",
}
const LENA_CLOSE = Date.parse("2026-12-14T00:00:00+01:00")
const LENA_PATHS = [
    ["en", "English", "/lena"],
    ["fr", "Français", "/fr/lena"],
    ["uk", "Українська", "/ua/lena"],
    ["de", "Deutsch", "/de/lena"],
]
const LENA_MONTHS = {
    en: "January February March April May June July August September October November December",
    fr: "janvier février mars avril mai juin juillet août septembre octobre novembre décembre",
    de: "Januar Februar März April Mai Juni Juli August September Oktober November Dezember",
    uk: "січня лютого березня квітня травня червня липня серпня вересня жовтня листопада грудня",
}
// "updated" can be a date ("2026-12-01") or a date and time with offset
// ("2026-12-01T22:15:00+01:00"). A time is shown in the reader's own time zone.
const LENA_LOCALE = { en: "en-GB", fr: "fr-FR", uk: "uk-UA", de: "de-DE" }
function lenaDate(lang, iso) {
    let s = iso || ""
    if (/^\d{4}-\d{2}-\d{2}T/.test(s)) {
        const dt = new Date(s)
        if (!isNaN(dt.getTime())) {
            try {
                return new Intl.DateTimeFormat(LENA_LOCALE[lang] || "en-GB", {
                    day: "numeric",
                    month: "long",
                    hour: "2-digit",
                    minute: "2-digit",
                    timeZoneName: "short",
                }).format(dt)
            } catch (e) {}
        }
        s = s.slice(0, 10)
    }
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s)
    if (!m) return ""
    const day = Number(m[3])
    const month = LENA_MONTHS[lang].split(" ")[Number(m[2]) - 1]
    if (lang === "de") return day + ". " + month + " " + m[1]
    if (lang === "uk") return day + " " + month + " " + m[1] + " року"
    return day + " " + month + " " + m[1]
}

const LENA_T = {
    en: {
        kicker: "Fundraiser, open until 13 December",
        title: "A battery for Lena's workshop in Odesa",
        lead: "The power cuts are back in Odesa. I bought my friend Lena a battery for her jewellery workshop. It cost 479 €. I am collecting the full amount, so that she pays nothing.",
        of: (o) => "of " + o + " €",
        gifts: (n) => (n === 1 ? "1 gift so far" : n + " gifts so far"),
        updated: (d) => "updated on " + d,
        giveN: "Give {n} €",
        give: "Another amount",
        revolut: "Give with Revolut",
        note: "A gift between people, with no tax receipt. If PayPal asks, choose \"friends and family\".",
        reached: "The amount is reached. Thank you.",
        closed: "The collection closed on 13 December. Thank you.",
        altBattery: "A grey portable power station with two sockets and a small screen",
        capBattery: "The battery: a BLUETTI Elite 100 V2 (1,024 Wh). It charges while the power is on and runs her tools during a cut.",
        altWork: "Lena at her workbench, holding a rotary tool",
        capWork: "Lena at work in her workshop in Odesa. A frame from a video she filmed herself.",
        p1: "Lena is a friend. She makes jewellery by hand in Odesa, and she made my ring. I met her there in June 2026.",
        p2: "Without electricity she cannot work. The battery is already bought, so it leaves for Odesa whatever this collection brings in.",
        hDraw: "The draw",
        toMe: "The money comes to me, Lorenzo, by PayPal or Revolut. I have already paid for the battery: your gift covers the part Lena cannot pay.",
        altRing: "The ring Lena is giving away: an oval green stone in an openwork metal setting, on a rusty rock",
        draw: "Lena is giving away this ring, which she made. Everyone who gives 10 € or more, or shares my Instagram post, by Sunday 13 December is in the draw. I draw the name on 14 December.",
        hNumbers: "The numbers",
        rows: [
            ["The battery", "479 €"],
            ["I am collecting", "479 €"],
            ["Lena pays", "what is missing"],
            ["Shipping from Berlin to Odesa", "40.25 €, I pay it"],
        ],
        rule: "Every gift lowers what Lena pays. At 479 €, she pays nothing. The collection closes on Sunday 13 December. 48 people at 10 € cover it. If the collection goes past 479 €, the extra pays back the shipping (40.25 €) and the Instagram ads (20 €) I paid for.",
        hSteps: "Where the battery is",
        steps: [
            "26 November: bought.",
            "28 November: shipped to me in Berlin.",
            "1 December: arrived in Berlin.",
            "3 December: sent to Odesa with Nova Poshta. 11 December: arrived in Odesa.",
            "Lena collected it at the post office.",
            "In use in the workshop, with a photo.",
        ],
        invoice: "Invoice",
        shipping: "Shipping notice",
        photo: "Photo",
        altParcel: "A cardboard box marked BLUETTI and Elite100 V2, with lithium battery labels, on a table",
        capParcel: "The box at my place in Berlin, 1 December 2026.",
        altWorkshop: "Lena sitting next to her workbench, in her jewellery workshop in Odesa",
        capWorkshop: "Lena's workshop, Odesa, June 2026. The image comes from a 3D scan I made there.",
        hWork: "Lena's work",
        onInsta: "on Instagram",
        foot: "Lorenzo Carly. Questions:",
    },
    fr: {
        kicker: "Collecte ouverte jusqu'au 13 décembre",
        title: "Une batterie pour l'atelier de Lena à Odesa",
        lead: "Les coupures de courant ont repris à Odesa. J'ai acheté à mon amie Lena une batterie pour son atelier de bijouterie. Elle a coûté 479 €. Je collecte la somme entière, pour que Lena ne paie rien.",
        of: (o) => "sur " + o + " €",
        gifts: (n) => (n === 1 ? "1 don reçu" : n + " dons reçus"),
        updated: (d) => "mis à jour le " + d,
        giveN: "Donner {n} €",
        give: "Un autre montant",
        revolut: "Donner par Revolut",
        note: "Un don entre particuliers, sans reçu fiscal. Si PayPal vous le demande, choisissez « à un proche ».",
        reached: "Le montant est atteint. Merci.",
        closed: "La collecte s'est terminée le 13 décembre. Merci.",
        altBattery: "Une station électrique portable grise, avec deux prises et un petit écran",
        capBattery: "La batterie : une BLUETTI Elite 100 V2 (1 024 Wh). Elle se charge quand il y a du courant et fait tourner ses outils pendant une coupure.",
        altWork: "Lena à son établi, un outil rotatif à la main",
        capWork: "Lena au travail dans son atelier, à Odesa. Image d'une vidéo qu'elle a filmée elle-même.",
        p1: "Lena est une amie. Elle fabrique des bijoux à la main à Odesa, et elle a fait ma bague. Je l'ai rencontrée là-bas en juin 2026.",
        p2: "Sans électricité, elle ne peut pas travailler. La batterie est déjà achetée : elle partira pour Odesa quel que soit le résultat de la collecte.",
        hDraw: "Le tirage au sort",
        toMe: "L'argent arrive chez moi, Lorenzo, par PayPal ou Revolut. J'ai déjà payé la batterie : votre don couvre la part que Lena ne peut pas payer.",
        altRing: "La bague offerte par Lena : une pierre verte ovale dans une monture ajourée, posée sur un rocher rouillé",
        draw: "Lena offre cette bague, qu'elle a faite. Toutes les personnes qui donnent 10 € ou plus, ou qui repartagent mon post Instagram, d'ici le dimanche 13 décembre participent au tirage. Je tire le nom au sort le 14 décembre.",
        hNumbers: "Les chiffres",
        rows: [
            ["La batterie", "479 €"],
            ["Je collecte", "479 €"],
            ["Lena paie", "ce qui manque"],
            ["Envoi de Berlin à Odesa", "40,25 €, à ma charge"],
        ],
        rule: "Chaque don réduit ce que Lena paie. À 479 €, elle ne paie rien. La collecte se termine le dimanche 13 décembre. 48 personnes à 10 € suffisent. Si la collecte dépasse 479 €, le surplus me rembourse l'envoi (40,25 €) et la pub Instagram (20 €) que j'ai payés.",
        hSteps: "Où en est la batterie",
        steps: [
            "26 novembre : achetée.",
            "28 novembre : expédiée chez moi, à Berlin.",
            "1er décembre : arrivée à Berlin.",
            "3 décembre : envoyée à Odesa avec Nova Poshta. 11 décembre : arrivée à Odesa.",
            "Lena l'a récupérée à la poste.",
            "En service dans l'atelier, avec une photo.",
        ],
        invoice: "Facture",
        shipping: "Avis d'expédition",
        photo: "Photo",
        altParcel: "Un carton marqué BLUETTI et Elite100 V2, avec des étiquettes de batterie au lithium, posé sur une table",
        capParcel: "Le carton chez moi à Berlin, le 1er décembre 2026.",
        altWorkshop: "Lena assise près de son établi, dans son atelier de bijouterie à Odesa",
        capWorkshop: "L'atelier de Lena, Odesa, juin 2026. L'image vient d'un scan 3D que j'ai fait sur place.",
        hWork: "Le travail de Lena",
        onInsta: "sur Instagram",
        foot: "Lorenzo Carly. Questions :",
    },
    uk: {
        kicker: "Збір триває до 13 грудня",
        title: "Зарядна станція для майстерні Лени в Одесі",
        lead: "В Одесі знову відключають світло. Я купив своїй подрузі Лені зарядну станцію для її ювелірної майстерні. Вона коштувала 479 €. Я збираю всю суму, щоб Лені не довелося нічого платити.",
        of: (o) => "із " + o + " €",
        gifts: (n) => "внесків: " + n,
        updated: (d) => "оновлено " + d,
        giveN: "Переказати {n} €",
        give: "Інша сума",
        revolut: "Переказати через Revolut",
        note: "Це донат на мистецтво України, тобто без податкової квитанції. Якщо PayPal запитає, оберіть «друзям і родині».",
        reached: "Суму зібрано. Дякую.",
        closed: "Збір завершено 13 грудня. Дякую.",
        altBattery: "Сіра портативна зарядна станція з двома розетками та невеликим екраном",
        capBattery: "Зарядна станція BLUETTI Elite 100 V2 (1024 Вт·год). Вона заряджається, коли є світло, і живить інструменти під час відключень.",
        altWork: "Лена за робочим столом з бормашиною в руках",
        capWork: "Лена за роботою у своїй майстерні в Одесі. Кадр із відео, яке вона зняла сама.",
        p1: "Ми з Леною друзі. Вона вручну робить прикраси в Одесі, і саме вона зробила мою каблучку. Я познайомився з нею там у червні 2026 року.",
        p2: "Без електрики вона не може працювати. Станцію вже куплено, тож вона поїде до Одеси незалежно від того, скільки вдасться зібрати.",
        hDraw: "Розіграш",
        toMe: "Гроші надходять мені, Лоренцо, через PayPal або Revolut. Я вже заплатив за станцію: ваш внесок покриває частину, яку Лена не може оплатити.",
        altRing: "Каблучка, яку дарує Лена: овальний зелений камінь в ажурній оправі, на іржавій скелі",
        draw: "Лена дарує цю каблучку, яку зробила сама. У розіграші беруть участь усі, хто до неділі, 13 грудня, зробить внесок від 10 € або поширить мій допис в Instagram. Переможця я визначу 14 грудня.",
        hNumbers: "Цифри",
        rows: [
            ["Зарядна станція", "479 €"],
            ["Я збираю", "479 €"],
            ["Платить Лена", "те, чого бракує"],
            ["Доставка з Берліна до Одеси", "40,25 €, оплачую я"],
        ],
        rule: "Кожен внесок зменшує суму, яку платить Лена. Якщо зберемо 479 €, вона нічого не платитиме. Збір триває до неділі, 13 грудня. Достатньо 48 людей по 10 €. Якщо зберемо більше ніж 479 €, надлишок покриє доставку (40,25 €) і рекламу в Instagram (20 €), які я оплатив.",
        hSteps: "Де зараз станція",
        steps: [
            "26 листопада: куплено.",
            "28 листопада: відправлено мені до Берліна.",
            "1 грудня: доставлено до Берліна.",
            "3 грудня: відправлено до Одеси Новою поштою. 11 грудня: прибула до Одеси.",
            "Лена забрала її на пошті.",
            "Працює в майстерні Лени: покажу фото.",
        ],
        invoice: "Рахунок",
        shipping: "Повідомлення про відправлення",
        photo: "Фото",
        altParcel: "Картонна коробка з написами BLUETTI та Elite100 V2 і позначками літієвої батареї, на столі",
        capParcel: "Коробка в мене вдома в Берліні, 1 грудня 2026 року.",
        altWorkshop: "Лена сидить біля робочого столу у своїй ювелірній майстерні в Одесі",
        capWorkshop: "Майстерня Лени, Одеса, червень 2026 року. Це зображення з 3D-скану, який я там зробив.",
        hWork: "Роботи Лени",
        onInsta: "в Instagram",
        foot: "Лоренцо Карлі. Запитання:",
    },
    de: {
        kicker: "Spendenaktion bis 13. Dezember",
        title: "Eine Batterie für Lenas Werkstatt in Odesa",
        lead: "In Odesa fällt wieder der Strom aus. Ich habe meiner Freundin Lena eine Batterie für ihre Schmuckwerkstatt gekauft. Sie hat 479 € gekostet. Ich sammle den ganzen Betrag, damit sie nichts zahlen muss.",
        of: (o) => "von " + o + " €",
        gifts: (n) => (n === 1 ? "1 Beitrag bisher" : n + " Beiträge bisher"),
        updated: (d) => "Stand: " + d,
        giveN: "{n} € spenden",
        give: "Anderer Betrag",
        revolut: "Mit Revolut spenden",
        note: "Ein Geschenk unter Privatpersonen, ohne Spendenquittung. Falls PayPal fragt: „Freunde und Familie“ wählen.",
        reached: "Der Betrag ist erreicht. Danke.",
        closed: "Die Spendenaktion endete am 13. Dezember. Danke.",
        altBattery: "Eine graue tragbare Powerstation mit zwei Steckdosen und einem kleinen Display",
        capBattery: "Die Batterie: eine BLUETTI Elite 100 V2 (1.024 Wh). Sie lädt, wenn Strom da ist, und versorgt bei einem Stromausfall ihre Werkzeuge.",
        altWork: "Lena an ihrer Werkbank, ein Rotationswerkzeug in der Hand",
        capWork: "Lena bei der Arbeit in ihrer Werkstatt in Odesa. Standbild aus einem Video, das sie selbst gedreht hat.",
        p1: "Lena ist eine Freundin. Sie fertigt in Odesa Schmuck von Hand und hat meinen Ring gemacht. Ich habe sie dort im Juni 2026 kennengelernt.",
        p2: "Ohne Strom kann sie nicht arbeiten. Die Batterie ist schon gekauft und geht nach Odesa, egal wie viel zusammenkommt.",
        hDraw: "Die Verlosung",
        toMe: "Das Geld geht per PayPal oder Revolut an mich, Lorenzo. Ich habe die Batterie schon bezahlt: Jeder Beitrag deckt den Teil, den Lena nicht zahlen kann.",
        altRing: "Der Ring, den Lena verlost: ein ovaler grüner Stein in einer durchbrochenen Fassung, auf einem rostigen Felsen",
        draw: "Lena verlost diesen Ring, den sie selbst gemacht hat. Wer bis Sonntag, 13. Dezember, 10 € oder mehr spendet oder meinen Instagram-Post teilt, nimmt teil. Ausgelost wird am 14. Dezember.",
        hNumbers: "Die Zahlen",
        rows: [
            ["Die Batterie", "479 €"],
            ["Ich sammle", "479 €"],
            ["Lena zahlt", "was fehlt"],
            ["Versand von Berlin nach Odesa", "40,25 €, zahle ich"],
        ],
        rule: "Jeder Beitrag senkt den Betrag, den Lena zahlt. Bei 479 € zahlt sie nichts. Die Spendenaktion endet am Sonntag, 13. Dezember. 48 Menschen mit je 10 € reichen. Kommt mehr als 479 € zusammen, deckt der Überschuss den Versand (40,25 €) und die Instagram-Werbung (20 €), die ich bezahlt habe.",
        hSteps: "Wo die Batterie gerade ist",
        steps: [
            "26. November: gekauft.",
            "28. November: an mich nach Berlin verschickt.",
            "1. Dezember: in Berlin angekommen.",
            "3. Dezember: mit Nova Poshta nach Odesa verschickt. 11. Dezember: in Odesa angekommen.",
            "Lena hat sie bei der Post abgeholt.",
            "In Lenas Werkstatt im Einsatz, mit Foto.",
        ],
        invoice: "Rechnung",
        shipping: "Versandbestätigung",
        photo: "Foto",
        altParcel: "Ein Karton mit der Aufschrift BLUETTI und Elite100 V2 und Warnhinweisen für Lithiumbatterien, auf einem Tisch",
        capParcel: "Der Karton bei mir in Berlin, 1. Dezember 2026.",
        altWorkshop: "Lena sitzt neben ihrer Werkbank in ihrer Schmuckwerkstatt in Odesa",
        capWorkshop: "Lenas Werkstatt, Odesa, Juni 2026. Das Bild stammt aus einem 3D-Scan, den ich dort gemacht habe.",
        hWork: "Lenas Arbeit",
        onInsta: "auf Instagram",
        foot: "Lorenzo Carly. Fragen:",
    },
}

// Poppins and Satoshi have no Cyrillic: the Ukrainian page uses Inter, which the site already loads with Cyrillic.
const LENA_CSS = `
.lena{--c:#FAF5EA;--o:#FF6200;--line:rgba(250,245,234,.14);--hf:Poppins,"Helvetica Neue",Arial,sans-serif;--bf:Satoshi,Inter,"Helvetica Neue",Arial,sans-serif;--ht:-.045em;width:100%;color:var(--c);background:#000;font-family:var(--bf);box-sizing:border-box;text-align:left}
.lena[lang=uk]{--hf:Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;--bf:Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;--ht:-.035em}
.lena *{box-sizing:border-box}
.lena a{color:inherit}
.lena-hero{position:relative;min-height:min(88vh,860px);display:flex;align-items:stretch;overflow:hidden}
.lena-hero>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:38% 50%}
.lena-hero::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.66) 0%,rgba(0,0,0,.14) 28%,rgba(0,0,0,.58) 56%,rgba(0,0,0,.94) 84%,#000 100%)}
.lena-hero-in{position:relative;z-index:1;width:100%;max-width:1200px;margin:0 auto;padding:104px clamp(20px,4.4vw,50px) 30px;display:flex;flex-direction:column;justify-content:flex-end;text-shadow:0 1px 18px rgba(0,0,0,.55)}
.lena-langs{display:flex;flex-wrap:wrap;gap:6px 20px;font-size:13px;letter-spacing:.04em;margin:0 0 auto;padding-bottom:48px}
.lena-langs a{opacity:.85;text-decoration:none}
.lena-langs a:hover{opacity:1;text-decoration:underline}
.lena-langs strong{font-weight:500;color:var(--o)}
.lena-kicker{font-size:13px;font-weight:500;letter-spacing:.12em;text-transform:uppercase;opacity:.85;margin:0 0 14px}
.lena h1{font-family:var(--hf);font-weight:400;font-size:clamp(40px,7vw,92px);line-height:1;letter-spacing:var(--ht);margin:0;max-width:11.5em;text-wrap:balance}
.lena-lead{font-size:clamp(18px,1.7vw,22px);line-height:1.45;max-width:35em;margin:22px 0 0}
.lena-credit{font-size:12px;line-height:1.4;opacity:.6;margin:16px 0 0}
.lena-wrap{max-width:1200px;margin:0 auto;padding:22px clamp(20px,4.4vw,50px) 90px}
.lena-top{display:grid;grid-template-columns:1fr;gap:20px}
.lena-card{background:#141414;border:1px solid var(--line);border-radius:24px;padding:clamp(22px,3vw,38px);display:flex;flex-direction:column;justify-content:center}
.lena-amount{font-family:var(--hf);font-size:clamp(68px,9vw,116px);line-height:.9;letter-spacing:-.05em;margin:0;display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 14px}
.lena-amount small{font-family:var(--bf);font-size:clamp(17px,1.6vw,21px);line-height:1.2;letter-spacing:0;opacity:.6;white-space:nowrap}
.lena-bar{height:10px;border-radius:99px;background:rgba(250,245,234,.14);margin:24px 0 12px;overflow:hidden}
.lena-bar i{display:block;height:100%;min-width:10px;border-radius:99px;background:var(--o);transition:width .8s ease}
.lena-meta{font-size:14px;line-height:1.4;opacity:.6;margin:0 0 26px}
.lena-btns{display:flex;flex-wrap:wrap;gap:12px}
.lena-btn{display:inline-flex;align-items:center;justify-content:center;text-align:center;padding:17px 28px;border-radius:999px;font-weight:700;font-size:17px;line-height:1.15;text-decoration:none;background:var(--o);color:#000!important;border:1px solid var(--o);transition:transform .15s ease,background .15s ease}
.lena-btn:hover{transform:translateY(-1px);background:#ff7d2b}
.lena-btn.alt{background:transparent;color:var(--c)!important;border-color:rgba(250,245,234,.4)}
.lena-btn.alt:hover{background:rgba(250,245,234,.08)}
.lena-state{font-size:17px;line-height:1.4;margin:0 0 18px}
.lena-note{font-size:13px;line-height:1.5;opacity:.6;margin:18px 0 0}
.lena figure{margin:0}
.lena figcaption{font-size:14px;line-height:1.5;opacity:.7}
.lena-battery{border-radius:24px;border:1px solid var(--line);background:radial-gradient(120% 90% at 50% 32%,#2b2b2b 0%,#0e0e0e 72%);padding:clamp(22px,3vw,38px);display:flex;flex-direction:column;justify-content:space-between;gap:22px}
.lena-battery img{display:block;width:min(100%,430px);height:auto;margin:6px auto 0;filter:drop-shadow(0 28px 34px rgba(0,0,0,.65))}
.lena-draw{margin-top:24px;border:1px solid rgba(255,98,0,.6);border-radius:24px;padding:clamp(22px,3vw,38px)}
.lena .lena-draw h2{color:var(--o);opacity:1}
.lena-draw{display:grid;grid-template-columns:1fr;gap:22px;align-items:center}
.lena-draw img{display:block;width:100%;max-width:240px;height:auto;border-radius:16px}
.lena-tome{font-size:15px;line-height:1.45;margin:-14px 0 22px;max-width:34em}
@media(min-width:760px){.lena-draw{grid-template-columns:220px 1fr;gap:clamp(24px,4vw,48px)}}
.lena-draw p{font-family:var(--hf);font-size:clamp(20px,2.2vw,28px);line-height:1.25;letter-spacing:calc(var(--ht) * .6);margin:0;max-width:34em;text-wrap:pretty}
.lena-story{display:grid;grid-template-columns:1fr;gap:30px;margin:clamp(60px,9vw,120px) 0;align-items:center}
.lena-portrait img{display:block;width:100%;max-width:300px;height:auto;border-radius:18px;margin:0 0 12px}
.lena-big{font-family:var(--hf);font-size:clamp(25px,3.1vw,42px);line-height:1.17;letter-spacing:calc(var(--ht) * .7);margin:0 0 .75em;text-wrap:pretty}
.lena-big+.lena-big{opacity:.62;margin-bottom:0}
.lena-cols{display:grid;grid-template-columns:1fr;gap:54px}
.lena h2{font-family:var(--bf);font-size:13px;font-weight:500;letter-spacing:.12em;text-transform:uppercase;opacity:.6;margin:0 0 12px}
.lena-row{display:flex;justify-content:space-between;align-items:baseline;gap:20px;padding:15px 0;border-bottom:1px solid var(--line);font-size:19px;line-height:1.3}
.lena-row b{font-weight:500;white-space:nowrap}
.lena-row.key{color:var(--o);border-bottom-color:var(--o)}
.lena-rule{font-size:16px;line-height:1.55;opacity:.75;margin:18px 0 0}
.lena-steps{list-style:none;margin:6px 0 0;padding:0}
.lena-steps li{position:relative;padding:0 0 22px 30px;font-size:19px;line-height:1.35}
.lena-steps li::before{content:"";position:absolute;left:0;top:.36em;width:11px;height:11px;border-radius:50%;border:1.5px solid rgba(250,245,234,.5)}
.lena-steps li::after{content:"";position:absolute;left:5px;top:calc(.36em + 17px);bottom:-.1em;width:1px;background:rgba(250,245,234,.2)}
.lena-steps li:last-child{padding-bottom:0}
.lena-steps li:last-child::after{display:none}
.lena-steps li.done::before{background:var(--o);border-color:var(--o)}
.lena-steps li.todo{opacity:.5}
.lena-steps a{margin-left:8px;font-size:15px;text-underline-offset:3px;white-space:nowrap}
.lena .lena-parcel{margin:30px 0 0}
.lena-parcel img{display:block;width:100%;max-width:300px;height:auto;border-radius:16px;margin:0 0 10px}
.lena-end{margin-top:clamp(60px,9vw,120px);padding-top:30px;border-top:1px solid var(--line)}
.lena-insta{font-family:var(--hf);font-size:clamp(30px,5.4vw,68px);letter-spacing:var(--ht);line-height:1.05;text-decoration:none;display:inline-block}
.lena-insta span{color:var(--o)}
.lena-insta small{font-family:var(--bf);font-size:clamp(15px,1.5vw,19px);letter-spacing:0;opacity:.6;margin-left:12px;white-space:nowrap}
.lena-foot{font-size:14px;line-height:1.5;opacity:.6;margin:34px 0 0}
@media(max-width:560px){.lena-btn{flex:1 1 100%}.lena-hero{min-height:82vh}.lena-row,.lena-steps li{font-size:17px}}
@media(min-width:760px){.lena-story{grid-template-columns:minmax(210px,300px) 1fr;gap:clamp(34px,6vw,96px)}}
@media(min-width:900px){.lena-top{grid-template-columns:1.08fr .92fr;gap:24px}.lena-cols{grid-template-columns:1fr 1fr;gap:clamp(44px,7vw,100px)}}
`

function lenaSafe(url, prefixes, fallback) {
    return typeof url === "string" && prefixes.some((p) => url.startsWith(p))
        ? url
        : fallback
}

function LenaPage({ lang }) {
    const t = LENA_T[lang] || LENA_T.en
    const [d, setD] = React.useState(DEFAULTS)
    const [closed, setClosed] = React.useState(false)
    React.useEffect(() => {
        setClosed(Date.now() >= LENA_CLOSE)
        let alive = true
        fetch(DATA + "status.json?t=" + Date.now(), { cache: "no-store" })
            .then((r) => (r.ok ? r.json() : null))
            .then((j) => {
                if (!alive || !j || typeof j.collected !== "number") return
                setD({
                    collected: Math.max(0, j.collected),
                    gifts: typeof j.gifts === "number" ? j.gifts : 0,
                    goal: j.goal > 0 ? j.goal : DEFAULTS.goal,
                    updated: typeof j.updated === "string" ? j.updated : DEFAULTS.updated,
                    stepsDone: typeof j.stepsDone === "number" ? j.stepsDone : DEFAULTS.stepsDone,
                    paypal: lenaSafe(j.paypal, ["https://paypal.me/", "https://www.paypal.com/"], DEFAULTS.paypal),
                    revolut: lenaSafe(j.revolut, ["https://revolut.me/"], DEFAULTS.revolut),
                    invoice: lenaSafe(j.invoice, [DATA], ""),
                    shipping: lenaSafe(j.shipping, [DATA], ""),
                    arrival: lenaSafe(j.arrival, [DATA], ""),
                })
            })
            .catch(() => {})
        return () => {
            alive = false
        }
    }, [])

    const pct = Math.min(100, Math.round((1000 * d.collected) / d.goal) / 10)
    const amount = Math.round(d.collected) + " €"
    const meta = [t.updated(lenaDate(lang, d.updated))]
    if (d.gifts > 0) meta.push(t.gifts(d.gifts))
    const proof = [
        d.invoice ? [d.invoice, t.invoice] : null,
        d.shipping ? [d.shipping, t.shipping] : null,
        d.arrival ? [d.arrival, t.photo] : null,
    ]

    return h(
        "section",
        { className: "lena", lang },
        h("style", { dangerouslySetInnerHTML: { __html: LENA_CSS } }),
        h(
            "header",
            { className: "lena-hero" },
            h("img", { src: IMG.workshop, alt: t.altWorkshop, fetchpriority: "high" }),
            h(
                "div",
                { className: "lena-hero-in" },
                h(
                    "nav",
                    { className: "lena-langs", "aria-label": "Language" },
                    LENA_PATHS.map(([code, name, path]) =>
                        code === lang
                            ? h("strong", { key: code, "aria-current": "page" }, name)
                            : h("a", { key: code, href: path, lang: code, hrefLang: code }, name)
                    )
                ),
                h("p", { className: "lena-kicker" }, t.kicker),
                h("h1", null, t.title),
                h("p", { className: "lena-lead" }, t.lead),
                h("p", { className: "lena-credit" }, t.capWorkshop)
            )
        ),
        h(
            "div",
            { className: "lena-wrap" },
            h(
                "div",
                { className: "lena-top" },
                h(
                    "div",
                    { className: "lena-card" },
                    h("p", { className: "lena-amount" }, amount, h("small", null, t.of(d.goal))),
                    h(
                        "div",
                        { className: "lena-bar", role: "img", "aria-label": amount + " " + t.of(d.goal) },
                        h("i", { style: { width: pct + "%" } })
                    ),
                    h("p", { className: "lena-meta" }, meta.join(", ")),
                    h("p", { className: "lena-tome" }, t.toMe),
                    closed
                        ? h("p", { className: "lena-state" }, t.closed)
                        : h(
                              React.Fragment,
                              null,
                              d.collected >= d.goal ? h("p", { className: "lena-state" }, t.reached) : null,
                              h(
                                  "div",
                                  { className: "lena-btns" },
                                  ...[10, 20, 30].map((n) => h("a", { key: n, className: "lena-btn", href: d.paypal + "/" + n + "EUR", target: "_blank", rel: "noopener" }, t.giveN.replace("{n}", String(n)))),
                                  h("a", { className: "lena-btn alt", href: d.paypal, target: "_blank", rel: "noopener" }, t.give),
                                  d.revolut ? h("a", { className: "lena-btn alt", href: d.revolut, target: "_blank", rel: "noopener" }, t.revolut) : null
                              ),
                              h("p", { className: "lena-note" }, t.note)
                          )
                ),
                h(
                    "figure",
                    { className: "lena-battery" },
                    h("img", { src: IMG.battery, alt: t.altBattery, width: 1100, height: 847 }),
                    h("figcaption", null, t.capBattery)
                )
            ),
            h(
                "div",
                { className: "lena-draw" },
                h("img", { src: IMG.ring, alt: t.altRing, width: 800, height: 1000, loading: "lazy" }),
                h("div", null, h("h2", null, t.hDraw), h("p", null, t.draw))
            ),
            h(
                "div",
                { className: "lena-story" },
                h(
                    "figure",
                    { className: "lena-portrait" },
                    h("img", { src: IMG.atWork, alt: t.altWork, width: 360, height: 640, loading: "lazy" }),
                    h("figcaption", null, t.capWork)
                ),
                h("div", null, h("p", { className: "lena-big" }, t.p1), h("p", { className: "lena-big" }, t.p2))
            ),
            h(
                "div",
                { className: "lena-cols" },
                h(
                    "div",
                    null,
                    h("h2", null, t.hNumbers),
                    t.rows.map(([label, value], i) =>
                        h("div", { key: label, className: i === 2 ? "lena-row key" : "lena-row" }, h("span", null, label), h("b", null, value))
                    ),
                    h("p", { className: "lena-rule" }, t.rule)
                ),
                h(
                    "div",
                    null,
                    h("h2", null, t.hSteps),
                    h(
                        "ol",
                        { className: "lena-steps" },
                        t.steps.map((text, i) =>
                            h(
                                "li",
                                { key: i, className: i < d.stepsDone ? "done" : "todo" },
                                text,
                                proof[i] ? h("a", { href: proof[i][0], target: "_blank", rel: "noopener" }, proof[i][1]) : null
                            )
                        )
                    ),
                    d.stepsDone >= 3
                        ? h(
                              "figure",
                              { className: "lena-parcel" },
                              h("img", { src: IMG.parcel, alt: t.altParcel, width: 1200, height: 1600, loading: "lazy" }),
                              h("figcaption", null, t.capParcel)
                          )
                        : null
                )
            ),
            h(
                "div",
                { className: "lena-end" },
                h("h2", null, t.hWork),
                h(
                    "a",
                    { className: "lena-insta", href: "https://www.instagram.com/temple.of.metal/", target: "_blank", rel: "noopener" },
                    h("span", null, "@"),
                    "temple.of.metal",
                    h("small", null, t.onInsta)
                ),
                h(
                    "p",
                    { className: "lena-foot" },
                    t.foot + " ",
                    h("a", { href: "https://www.instagram.com/lo_rnzo/", target: "_blank", rel: "noopener" }, "@lo_rnzo"),
                    " " + t.onInsta + "."
                )
            )
        )
    )
}

function lenaWrap(lang, props, ref) {
    return h("div", { ref, style: { ...props.style, height: "auto" } }, h(LenaPage, { lang }))
}
export function withLenaPage(Component): ComponentType {
    return forwardRef((props: any, ref) => lenaWrap("en", props, ref))
}
export function withLenaPageFR(Component): ComponentType {
    return forwardRef((props: any, ref) => lenaWrap("fr", props, ref))
}
export function withLenaPageUK(Component): ComponentType {
    return forwardRef((props: any, ref) => lenaWrap("uk", props, ref))
}
export function withLenaPageDE(Component): ComponentType {
    return forwardRef((props: any, ref) => lenaWrap("de", props, ref))
}

// Fundraiser banner: a fixed strip above the site menu on the home and project pages, until 13 December.
// The rule ".lenabar + div" moves the next sibling, the Nav instance, down by the height of the strip:
// keep the frame "Fundraiser banner" right before Nav in the layer list of each page.
// A visitor who closes it does not see it again in the same tab.
const LENA_BAR = {
    en: ["Fundraiser", "A battery for Lena in Odesa", "A battery for Lena's workshop in Odesa, until 13 December", "/lena", "Close"],
    fr: ["Collecte", "Une batterie pour Lena à Odesa", "Une batterie pour l'atelier de Lena à Odesa, jusqu'au 13 décembre", "/fr/lena", "Fermer"],
    de: ["Spendenaktion", "Eine Batterie für Lena in Odesa", "Eine Batterie für Lenas Werkstatt in Odesa, bis 13. Dezember", "/de/lena", "Schließen"],
    uk: ["Збір", "Зарядна станція для Лени в Одесі", "Зарядна станція для майстерні Лени в Одесі, до 13 грудня", "/ua/lena", "Закрити"],
}
const LENA_BAR_CSS = `
.lenabar{position:fixed;top:0;left:0;right:0;height:34px;z-index:11;display:flex;align-items:center;justify-content:center;padding:0 44px 0 16px;box-sizing:border-box;background:rgba(12,12,12,.86);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-bottom:1px solid rgba(250,245,234,.14);font-family:Satoshi,Inter,"Helvetica Neue",Arial,sans-serif;font-size:13px;line-height:1;color:#FAF5EA;white-space:nowrap}
.lenabar[lang=uk]{font-family:Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
.lenabar + div{top:34px!important}
.lenabar a{color:inherit;text-decoration:none;display:flex;align-items:center;gap:10px;min-width:0;height:100%}
.lenabar a:hover .lenabar-t{text-decoration:underline;text-underline-offset:3px}
.lenabar-tag{color:#FF6200;font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase}
.lenabar-t{overflow:hidden;text-overflow:ellipsis}
.lenabar-long{display:none}
.lenabar button{position:absolute;right:4px;top:0;width:36px;height:34px;border:0;background:none;color:inherit;opacity:.6;font-size:18px;line-height:1;cursor:pointer;padding:0}
.lenabar button:hover{opacity:1}
@media(min-width:700px){.lenabar-short{display:none}.lenabar-long{display:inline}}
`
function LenaBanner({ lang, innerRef }) {
    const t = LENA_BAR[lang] || LENA_BAR.en
    const [show, setShow] = React.useState(true)
    React.useEffect(() => {
        let off = Date.now() >= LENA_CLOSE
        try {
            off = off || window.sessionStorage.getItem("lenabar") === "closed"
        } catch (e) {}
        if (off) setShow(false)
    }, [])
    if (!show) return null
    const close = () => {
        try {
            window.sessionStorage.setItem("lenabar", "closed")
        } catch (e) {}
        setShow(false)
    }
    return h(
        "div",
        { ref: innerRef, className: "lenabar", lang, role: "complementary", "aria-label": t[0] },
        h("style", { dangerouslySetInnerHTML: { __html: LENA_BAR_CSS } }),
        h(
            "a",
            { href: t[3] },
            h("span", { className: "lenabar-tag" }, t[0]),
            h(
                "span",
                { className: "lenabar-t" },
                h("span", { className: "lenabar-short" }, t[1]),
                h("span", { className: "lenabar-long" }, t[2])
            )
        ),
        h("button", { type: "button", onClick: close, "aria-label": t[4] }, "×")
    )
}
export function withLenaBanner(Component): ComponentType {
    return forwardRef((props: any, ref) => h(LenaBanner, { lang: "en", innerRef: ref }))
}
export function withLenaBannerFR(Component): ComponentType {
    return forwardRef((props: any, ref) => h(LenaBanner, { lang: "fr", innerRef: ref }))
}
export function withLenaBannerDE(Component): ComponentType {
    return forwardRef((props: any, ref) => h(LenaBanner, { lang: "de", innerRef: ref }))
}
export function withLenaBannerUA(Component): ComponentType {
    return forwardRef((props: any, ref) => h(LenaBanner, { lang: "uk", innerRef: ref }))
}
