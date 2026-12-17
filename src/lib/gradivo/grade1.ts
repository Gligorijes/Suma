import type { GradivoGrade } from "./types";

export const grade1: GradivoGrade = {
  grade: 1,
  title: "1. razred",
  tagline: "Prvi koraci: prostor, skupovi, oblici i brojevi do 100.",
  intro:
    "U prvom razredu učiš da opišeš svet oko sebe: gde se šta nalazi, kako se stvari grupišu u skupove i kako izgledaju osnovni oblici. Zatim upoznaješ brojeve do 10, do 20 i do 100, sabiranje i oduzimanje, i prve mere — dužinu, novac i vreme.",
  units: [
    { id: "orijentacija-i-skupovi", title: "Orijentacija i skupovi" },
    { id: "geometrija", title: "Geometrija" },
    { id: "brojevi-do-100", title: "Brojevi do 100" },
    { id: "mere", title: "Merenje i mere" },
  ],
  lessons: [
    {
      slug: "odnosi-u-prostoru",
      unitId: "orijentacija-i-skupovi",
      title: "Predmeti, bića i odnosi",
      summary: "Naučićeš da opišeš gde se nešto nalazi i da uporediš predmete po veličini, obliku i boji.",
      plainTalk:
        "Zamisli da u sobi tražiš svoju omiljenu igračku. Da bi je brzo našao, kažeš gde je: „ispred kauča“, „iza vrata“ ili „na polici“. Isto tako možeš da kažeš da je lopta veća od klikera, da je kocka plava, a trougao žut.",
      why: "Reči za položaj i poređenje pomažu ti da nađeš stvari, objasniš put i složiš igračke.",
      uses: [
        "Da nađeš knjigu koja je ispod kreveta ili iza torbe",
        "Da objasniš drugu gde se nalazi igralište",
        "Da složiš kocke od najveće do najmanje",
      ],
      notes: [
        {
          title: "Položaj u prostoru",
          text: "Položaj uvek opisujemo u odnosu na neki predmet ili mesto. Zato kažemo: ispred čega, iza čega, levo od čega, iznad čega.",
          formula: "ispred · iza · levo · desno · iznad · ispod · na · u",
        },
        {
          title: "Levo i desno",
          text: "Levu i desnu stranu određujemo iz svog ugla gledanja. Kada se okreneš za 180 stepeni, leva i desna strana zamene mesta.",
        },
        {
          title: "Poređenje po veličini",
          text: "Predmete upoređujemo po tome koliki su: veći – manji, viši – niži, duži – kraći, teži – lakši. Uvek kaži po čemu porediš.",
          formula: "veće · manje · više · niže · duže · kraće",
        },
        {
          title: "Poređenje po obliku i boji",
          text: "Dva predmeta mogu biti istog oblika ali različite boje, ili iste boje ali različitog oblika. Isti i različit uvek znače „po nekom svojstvu“.",
        },
      ],
      examples: [
        {
          problem: "Za stolom su tri kutije: crvena je levo, plava je u sredini, a zelena je desno. Koja kutija je između crvene i zelene?",
          steps: [
            { work: "Crvena je levo, zelena je desno.", note: "Odredi mesto svake kutije." },
            { work: "Plava kutija je u sredini.", note: "Sredina je između leve i desne strane." },
          ],
          answer: "Plava kutija.",
        },
        {
          problem: "Marko je viši od Ane, a Ana je viša od Luka. Ko je najniži?",
          steps: [
            { work: "Marko > Ana > Luka (po visini).", note: "Poređujemo po visini." },
            { work: "Luka je niži i od Ane i od Marka.", note: "Zato je Luka najniži." },
          ],
          answer: "Luka.",
        },
      ],
      watchOut: [
        "„Levo“ i „desno“ zavise od toga ko gleda. Uvek kaži iz čijeg ugla posmatraš.",
        "Kada kažeš „veće“, proveri da li porediš visinu, dužinu ili širinu — to nisu iste mere.",
      ],
      keyPoints: [
        "Položaj opisujemo u odnosu na neki predmet: ispred, iza, levo, desno, iznad, ispod.",
        "Predmete poredimo po veličini, obliku i boji.",
        "Levo i desno zamene mesta kada se okreneš.",
      ],
    },
    {
      slug: "skupovi",
      unitId: "orijentacija-i-skupovi",
      title: "Skupovi i elementi",
      summary: "Naučićeš šta je skup, šta je element, šta znači pripadati skupu i šta je podskup.",
      plainTalk:
        "Zamisli korpu sa voćem: u njoj su jabuka, kruška i banana. Ta korpa je jedan skup, a svako voće u njoj je element skupa. Ako je nešto u korpi, ono pripada skupu; ako ga nema, ne pripada mu.",
      why: "Skupovi pomažu da stvari grupišemo i tačno kažemo šta u koju grupu spada.",
      uses: [
        "Da grupišeš igračke na autiće, lutke i kocke",
        "Da napraviš spisak gostiju za rođendan",
        "Da razdvojiš voće i povrće u frižideru",
      ],
      notes: [
        {
          title: "Šta je skup",
          text: "Skup je bilo koja grupa stvari, brojeva ili bića koje posmatramo zajedno. Skup pišemo velikim slovom, a njegove elemente stavljamo između vitičastih zagrada.",
          formula: "A = {1, 2, 3}",
        },
        {
          title: "Element skupa",
          text: "Element je jedna stvar koja se nalazi u skupu. Elemente pišemo između vitičastih zagrada i odvajamo ih zapetom. Redosled nije važan, a isti element ne pišemo dva puta.",
        },
        {
          title: "Pripadnost skupu",
          text: "Ako nešto jeste element skupa, kažemo da mu pripada i pišemo znak ∈. Ako nije, pišemo znak ∉.",
          formula: "3 ∈ {1, 2, 3} · 5 ∉ {1, 2, 3}",
        },
        {
          title: "Podskup",
          text: "Skup B je podskup skupa A ako se svaki element skupa B nalazi i u skupu A. Tada pišemo B ⊆ A.",
          formula: "B ⊆ A",
        },
        {
          title: "Pridruživanje elemenata",
          text: "Elementima jednog skupa možemo da pridružimo elemente drugog skupa: svaki šešir dobije svoju boju, svako dete svoju stolicu, svaka životinja svoje stanište.",
        },
        {
          title: "Prazan skup",
          text: "Skup koji nema nijedan element zove se prazan skup i pišemo ga znakom ∅.",
          formula: "∅ = { }",
        },
      ],
      examples: [
        {
          problem: "Dat je skup A = {jabuka, kruška, banana}. Da li šljiva pripada skupu A?",
          steps: [
            { work: "Tražimo šljivu među elementima skupa A.", note: "Elementi su: jabuka, kruška, banana." },
            { work: "Šljive nema u skupu.", note: "Zato pišemo znak ∉." },
          ],
          answer: "Šljiva ne pripada skupu A: šljiva ∉ A.",
        },
        {
          problem: "Skup A = {1, 2, 3, 4}, skup B = {2, 4}. Da li je B podskup skupa A?",
          steps: [
            { work: "Proveri svaki element skupa B: 2 ∈ A i 4 ∈ A.", note: "Oba elementa se nalaze u A." },
            { work: "Svaki element skupa B je i u skupu A.", note: "Zato je B podskup skupa A." },
          ],
          answer: "Jeste: B ⊆ A.",
        },
      ],
      watchOut: [
        "Redosled elemenata nije važan: {1, 2, 3} je isti skup kao {3, 1, 2}.",
        "Isti element ne pišemo dva puta: umesto {1, 1, 2} pišemo {1, 2}.",
        "Znak ∈ povezuje element i skup, a ⊆ povezuje dva skupa.",
      ],
      keyPoints: [
        "Skup je grupa elemenata zapisana u vitičastim zagradama.",
        "∈ znači „pripada“, a ∉ znači „ne pripada“.",
        "B ⊆ A znači da su svi elementi skupa B ujedno i elementi skupa A.",
        "Prazan skup ∅ nema nijedan element.",
      ],
    },
    {
      slug: "linije-i-figure",
      unitId: "geometrija",
      title: "Tačka, linije i figure",
      summary: "Naučićeš da prepoznaš tačku, duž, prave i krive linije i osnovne figure.",
      plainTalk:
        "Zamisli da olovka ostavlja trag dok se krećeš po papiru. Ako samo jednom dodirneš papir, dobio si tačku. Ako vučeš pravo bez skretanja, nastaje prava linija. Ako skreneš, nastaje kriva ili izlomljena linija. Zatvoriš li putanju, dobio si lik — krug, trougao, kvadrat ili pravougaonik.",
      why: "Linije i figure su osnova cele geometrije — od crteža i slova do zgrada i ekrana.",
      uses: [
        "Da nacrtaš kuću, sunce i drvo",
        "Da prepoznaš oblik saobraćajnog znaka",
        "Da složiš sliku od tangram kockica",
      ],
      notes: [
        {
          title: "Tačka",
          text: "Tačka je najmanji trag na papiru. Označavamo je malim zadebljanjem i pišemo veliko slovo pored nje.",
          formula: "tačka A",
        },
        {
          title: "Prava, kriva i izlomljena linija",
          text: "Prava linija ide ravno u jednom smeru. Kriva linija se stalno savija. Izlomljena linija se sastoji od ravnih delova koji se spajaju pod uglom.",
        },
        {
          title: "Otvorena i zatvorena linija",
          text: "Linija je otvorena ako joj se krajevi ne spajaju. Zatvorena linija počinje i završava u istoj tački i deli papir na unutrašnjost i spoljašnjost.",
        },
        {
          title: "Duž",
          text: "Duž je najkraći deo prave između dve tačke. Ima dva kraja — tačke A i B — i pišemo je AB.",
          formula: "duž AB",
        },
        {
          title: "Figure",
          text: "Zatvorene linije grade figure. Krug je zaobljen i nema prave stranice. Trougao ima 3 stranice. Kvadrat ima 4 jednake stranice i 4 prava ugla. Pravougaonik ima 4 stranice i 4 prava ugla, a nasuprotne stranice su jednake.",
          formula: "krug · trougao · kvadrat · pravougaonik",
        },
      ],
      examples: [
        {
          problem: "Koliko stranica ima trougao, a koliko kvadrat?",
          steps: [
            { work: "Trougao ima 3 prave stranice.", note: "Tri temena i tri stranice." },
            { work: "Kvadrat ima 4 jednake stranice.", note: "Četiri temena i četiri prava ugla." },
          ],
          answer: "Trougao 3, kvadrat 4.",
        },
        {
          problem: "Je li slovo O zatvorena ili otvorena linija? A slovo C?",
          steps: [
            { work: "Slovo O počinje i završava se u istoj tački.", note: "Zato je O zatvorena linija." },
            { work: "Slovo C ima dva slobodna kraja.", note: "Zato je C otvorena linija." },
          ],
          answer: "O je zatvorena, C je otvorena linija.",
        },
      ],
      watchOut: [
        "Prava linija se ne prekida. Ako se prekine ili skrene, to je izlomljena linija.",
        "Kvadrat i pravougaonik imaju po 4 prava ugla, ali kvadrat ima sve 4 stranice jednake.",
      ],
      keyPoints: [
        "Tačka pokazuje mesto na papiru.",
        "Duž je deo prave između dve tačke.",
        "Zatvorena linija deli ravan na unutrašnjost i spoljašnjost.",
        "Trougao ima 3, a kvadrat i pravougaonik 4 stranice.",
      ],
    },
    {
      slug: "geometrijska-tela",
      unitId: "geometrija",
      title: "Geometrijska tela",
      summary: "Naučićeš da razlikuješ loptu, valjak, kupu, kocku i kvadar u svakodnevnom životu.",
      plainTalk:
        "Neki predmeti su ravni kao papir, a neki su puni i mogu da se kotrljaju ili slažu. Lopta se kotrlja svuda, kocka se ne kotrlja, a limenka se kotrlja samo na jednu stranu. Ta puna tela zovemo geometrijska tela.",
      why: "Prepoznavanje tela pomaže da razumeš oblik kutija, lopti, čaša i zgrada oko sebe.",
      uses: [
        "Lopta — lopta na igralištu",
        "Kocka — kockica za slaganje ili kocka šećera",
        "Valjak — limenka, kupa — kornet za sladoled, kvadar — kutija za cipele",
      ],
      notes: [
        {
          title: "Lopta",
          text: "Lopta je potpuno zaobljena sa svih strana i može da se kotrlja u svim smerovima. Nema ivice ni temena.",
        },
        {
          title: "Valjak",
          text: "Valjak ima dva ravna kružna kraja i zaobljenu stranu. Može da stoji uspravno ili da se kotrlja.",
        },
        {
          title: "Kupa",
          text: "Kupa ima jedan kružni kraj (osnovu) i zašiljen vrh. Podseća na kornet za sladoled.",
        },
        {
          title: "Kocka",
          text: "Kocka ima 6 jednakih kvadratnih strana, 12 jednakih ivica i 8 temena. Ne kotrlja se.",
        },
        {
          title: "Kvadar",
          text: "Kvadar ima 6 pravougaonih strana, 12 ivica i 8 temena. Kutija za cipele je kvadar.",
        },
        {
          title: "Ravne figure i tela",
          text: "Krug, trougao, kvadrat i pravougaonik su ravne figure — imaju samo dužinu i širinu. Tela imaju i visinu, pa zauzimaju prostor.",
        },
      ],
      examples: [
        {
          problem: "Šta je limenka soka: lopta, valjak, kupa, kocka ili kvadar?",
          steps: [
            { work: "Limenka ima dva kružna kraja.", note: "Kao dva novčića na krajevima." },
            { work: "Strana joj je zaobljena i može da se kotrlja.", note: "Zato je limenka valjak." },
          ],
          answer: "Valjak.",
        },
        {
          problem: "Kutija za cipele ima 6 strana, ali nisu sve jednake. Koje je to telo?",
          steps: [
            { work: "Da su sve 6 strana jednake, bila bi kocka.", note: "Kocka je poseban slučaj." },
            { work: "Ovde su nasuprotne strane jednake, a oblik je izdužen.", note: "To je kvadar." },
          ],
          answer: "Kvadar.",
        },
      ],
      watchOut: [
        "Lopta nije isto što i krug: krug je ravan (kao novčić na stolu), a lopta je puna (kao lopta za fudbal).",
        "Kvadar nije uvek kocka — kocka je poseban kvadar kod kojeg su sve ivice jednake.",
      ],
      keyPoints: [
        "Lopta se kotrlja u svim smerovima, valjak u jednom, a kupa ima zašiljen vrh.",
        "Kocka ima 6 jednakih kvadratnih strana.",
        "Kvadar ima 6 pravougaonih strana.",
        "Ravne figure su „ravne“, a tela zauzimaju prostor.",
      ],
    },
    {
      slug: "brojevi-do-10",
      unitId: "brojevi-do-100",
      title: "Brojevi do 10",
      summary: "Upoznaćeš brojeve i cifre do 10, brojevnu polupravu, poređenje i redne brojeve.",
      plainTalk:
        "Brojevi nam govore koliko nečega ima. Pored tri autića kažemo „tri“, a to zapisujemo cifrom 3. Na brojevnoj polupravi brojevi stoje u redu, od najmanjeg ka najvećem, kao deca u koloni. Ko stoji više levo, taj je manji.",
      why: "Brojevi su svuda: njima brojimo igračke, korake, kekse i govorimo koliko čega ima.",
      uses: [
        "Da prebrojiš koliko imaš kockica",
        "Da kažeš ko je prvi, drugi, treći u trci",
        "Da uporediš cene u prodavnici",
      ],
      notes: [
        {
          title: "Broj i cifra",
          text: "Cifre su znaci kojima pišemo brojeve: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9. Broj je ono što te cifre predstavljaju. Broj 7 pišemo jednom cifrom, a broj 12 dvema ciframa, 1 i 2.",
          formula: "cifre: 0 1 2 3 4 5 6 7 8 9",
        },
        {
          title: "Brojevna poluprava",
          text: "Brojevna poluprava je prava linija sa početkom 0 i strelicom udesno. Na njoj su brojevi poređani po veličini, a svaki sledeći broj je za 1 veći.",
          formula: "0 — 1 — 2 — 3 — 4 — 5 →",
        },
        {
          title: "Poređenje brojeva",
          text: "Manji broj pišemo znakom <, veći znakom >, a jednake znakom =. Otvoreni deo znaka uvek „gleda“ ka većem broju.",
          formula: "3 < 7 · 8 > 5 · 4 = 4",
        },
        {
          title: "Redni brojevi",
          text: "Redni brojevi kažu mesto u nizu: prvi, drugi, treći, četvrti, peti… Prvi ide odmah posle početka.",
        },
        {
          title: "Nula",
          text: "Nula (0) znači da nema ničega. Nula je broj i nalazi se na početku brojevne poluprave.",
        },
        {
          title: "Susedi broja",
          text: "Brojevi odmah pored datog broja su njegovi susedi: prethodnik (za 1 manji) i sledbenik (za 1 veći).",
          formula: "susedi broja 5 su 4 i 6",
        },
      ],
      examples: [
        {
          problem: "Koji je broj veći: 6 ili 9?",
          steps: [
            { work: "Na brojevnoj polupravi 6 je levo od 9.", note: "Broj levo je manji, broj desno je veći." },
            { work: "Zato pišemo 6 < 9, odnosno 9 > 6.", note: "Otvoreni deo znaka gleda ka većem broju." },
          ],
          answer: "9 je veći: 6 < 9.",
        },
        {
          problem: "Ana je treća u koloni, a Marko je odmah iza nje. Koji je po redu Marko?",
          steps: [
            { work: "Ana je 3.", note: "Brojimo: prvi, drugi, treći." },
            { work: "Odmah iza nje je sledeći po redu — četvrti.", note: "3 + 1 = 4." },
          ],
          answer: "Marko je četvrti.",
        },
      ],
      watchOut: [
        "Cifra i broj nisu isto: 2 i 5 su cifre, a broj 25 je napisan pomoću dve cifre.",
        "Znakove < i > lako je pobrkati: otvoreni deo uvek pokazuje ka većem broju.",
      ],
      keyPoints: [
        "Cifre su 0–9, a brojeve pišemo jednom ili više cifara.",
        "Na brojevnoj polupravi brojevi rastu s leva na desno.",
        "a < b znači da je a manji od b.",
        "0 je broj koji znači „nimalo“.",
      ],
    },
    {
      slug: "sabiranje-i-oduzimanje-do-10",
      unitId: "brojevi-do-100",
      title: "Sabiranje i oduzimanje do 10",
      summary: "Naučićeš da sabiraš i oduzimaš do 10 i da koristiš svojstva sabiranja.",
      plainTalk:
        "Sabiranje je spajanje dve grupe. Ako imaš 3 kolača i neko ti da još 2, sada imaš 5: 3 + 2 = 5. Oduzimanje je odvajanje: ako od 5 kolača pojedeš 2, ostaju 3: 5 − 2 = 3.",
      why: "Sabiranjem i oduzimanjem računaš koliko nečega ima ukupno ili koliko je ostalo.",
      uses: [
        "Da podeliš bombone sa drugom",
        "Da vidiš koliko ti je novca ostalo",
        "Da izbrojiš koliko je dece došlo i otišlo",
      ],
      notes: [
        {
          title: "Sabiranje",
          text: "Brojeve koje sabiramo zovemo sabirci, a rezultat je zbir. Znak za sabiranje je +.",
          formula: "3 + 2 = 5 → sabirak + sabirak = zbir",
        },
        {
          title: "Oduzimanje",
          text: "Broj od kog oduzimamo je umanjenik, broj koji oduzimamo je umanjilac, a rezultat je razlika.",
          formula: "7 − 3 = 4 → umanjenik − umanjilac = razlika",
        },
        {
          title: "Zamena mesta sabiraka",
          text: "Sabirci mogu da zamene mesta, a zbir ostaje isti.",
          formula: "3 + 5 = 5 + 3 = 8",
        },
        {
          title: "Združivanje sabiraka",
          text: "Kada sabiraš tri broja, prvo možeš da sabereš bilo koja dva. Zagrade pokazuju šta si prvo sabrao.",
          formula: "(2 + 3) + 4 = 2 + (3 + 4) = 9",
        },
        {
          title: "Veza sabiranja i oduzimanja",
          text: "Sabiranje i oduzimanje su suprotne radnje. Iz 3 + 4 = 7 sledi 7 − 4 = 3 i 7 − 3 = 4.",
          formula: "3 + 4 = 7 ⇄ 7 − 4 = 3",
        },
        {
          title: "Dopuna do 10",
          text: "Parovi koji daju 10 pomažu da računaš brzo: 1 i 9, 2 i 8, 3 i 7, 4 i 6, 5 i 5.",
          formula: "1 + 9 = 10 · 2 + 8 = 10 · 3 + 7 = 10 · 4 + 6 = 10 · 5 + 5 = 10",
        },
      ],
      examples: [
        {
          problem: "Izračunaj 4 + 3 + 2.",
          steps: [
            { work: "Združi prva dva broja: 4 + 3 = 7.", note: "Koristimo združivanje sabiraka." },
            { work: "Dodaj treći broj: 7 + 2 = 9.", note: "Isti rezultat bi bio i da prvo sabereš 3 + 2." },
          ],
          answer: "9",
        },
        {
          problem: "Na grani je sedelo 9 ptica. Odletele su 4. Koliko je ostalo?",
          steps: [
            { work: "Početak: 9 ptica.", note: "Umanjenik je 9." },
            { work: "Odletele su 4: 9 − 4 = 5.", note: "Oduzimamo umanjilac 4." },
          ],
          answer: "Ostalo je 5 ptica.",
        },
      ],
      watchOut: [
        "U oduzimanju je redosled važan: 9 − 4 = 5, ali 4 − 9 nije isto (do 10 ne možemo oduzeti veće od manjeg).",
        "Kada sabiraš tri broja, ne moraš ići redom s leva na desno — iskoristi lakši zbir.",
      ],
      keyPoints: [
        "+ je sabiranje, − je oduzimanje.",
        "Sabirci mogu da zamene mesta: a + b = b + a.",
        "Zagrade pokazuju šta se prvo računa.",
        "Sabiranje i oduzimanje se poništavaju.",
      ],
    },
    {
      slug: "brojevi-do-20",
      unitId: "brojevi-do-100",
      title: "Brojevi do 20",
      summary: "Naučićeš desetice i jedinice i sabiranje i oduzimanje do 20, sa prelazom preko desetice.",
      plainTalk:
        "Kada imaš više od 10 prstiju, pomaže da napraviš „punu deseticu“. Deset štapića vežemo u jedan snop, a ostali štapići su jedinice. Broj 14 znači 1 desetica i 4 jedinice. Kada sabiraš 8 i 5, prvo dopuni 8 do 10 (to su 2), pa od 5 ostane 3 — ukupno 13.",
      why: "Brojevi do 20 pomažu ti da brzo računaš kada nešto prelazi deset — na primer zbir dva bacanja kockice.",
      uses: [
        "Zbir dva bacanja kockice (npr. 6 + 6 = 12)",
        "Brojanje dana do izleta",
        "Računanje koliko ti novčića treba do 20",
      ],
      notes: [
        {
          title: "Desetica i jedinica",
          text: "Brojeve od 10 do 20 pišemo sa dve cifre: prva cifra je broj desetica, druga je broj jedinica.",
          formula: "14 = 1 desetica + 4 jedinice · 20 = 2 desetice",
        },
        {
          title: "Sabiranje do 20 bez prelaza",
          text: "Ako zbir jedinica nije veći od 9, saberemo jedinice, a desetice prepišemo: 12 + 5 = 17.",
        },
        {
          title: "Sabiranje sa prelazom preko desetice",
          text: "Ako zbir jedinica pređe 10, prvi broj dopunimo do 10, a ostatak dodamo na 10.",
          formula: "8 + 5 = 8 + 2 + 3 = 10 + 3 = 13",
        },
        {
          title: "Oduzimanje do 20 bez prelaza",
          text: "Ako je broj jedinica umanjenika veći ili jednak broju jedinica umanjioca, samo oduzmemo jedinice: 17 − 5 = 12.",
        },
        {
          title: "Oduzimanje sa prelazom preko desetice",
          text: "Ako ne možemo odmah oduzeti jedinice, prvo dođemo do 10, pa oduzmemo ostatak.",
          formula: "13 − 5 = 13 − 3 − 2 = 10 − 2 = 8",
        },
      ],
      examples: [
        {
          problem: "Izračunaj 9 + 6.",
          steps: [
            { work: "Dopuni 9 do 10: 9 + 1 = 10.", note: "Od 6 smo uzeli 1." },
            { work: "Ostalo je još 5: 10 + 5 = 15.", note: "6 = 1 + 5." },
          ],
          answer: "15",
        },
        {
          problem: "Izračunaj 15 − 8.",
          steps: [
            { work: "Prvo oduzmi 5 da dođeš do 10: 15 − 5 = 10.", note: "8 = 5 + 3." },
            { work: "Oduzmi još 3: 10 − 3 = 7.", note: "Ukupno smo oduzeli 8." },
          ],
          answer: "7",
        },
      ],
      watchOut: [
        "Kod broja 14 cifra 1 znači jednu deseticu (10), a ne 1. Nemoj sabirati 1 + 4.",
        "Kada oduzimaš sa prelazom, pazi koliko tačno pozajmljuješ od desetice: 14 − 6 = 14 − 4 − 2 = 8.",
      ],
      keyPoints: [
        "Broj do 20 ima desetice i jedinice.",
        "Prelaz preko desetice olakšavamo dopunom do 10.",
        "10 + 5 = 15, a 15 − 5 = 10.",
      ],
    },
    {
      slug: "brojevi-do-100",
      unitId: "brojevi-do-100",
      title: "Brojevi do 100",
      summary: "Naučićeš da čitaš, pišeš i porediš brojeve do 100 i da sabiraš i oduzimaš desetice.",
      plainTalk:
        "Sto je deset desetica. Broj 47 znači 4 desetice i 7 jedinica — četrdeset sedam. Kada sabiraš 20 + 30, sabereš desetice: 2 desetice + 3 desetice = 5 desetica, dakle 50. Kada sabiraš 43 + 5, samo dodaš jedinice: 3 + 5 = 8, pa je 48.",
      why: "Brojevi do 100 pomažu ti da računaš novac, poene u igri i dane u kalendaru.",
      uses: [
        "Računanje cene dva predmeta (npr. 40 + 30 dinara)",
        "Brojanje do 100 u igri žmurke",
        "Računanje koliko ti još bodova fali do 100",
      ],
      notes: [
        {
          title: "Čitanje i pisanje do 100",
          text: "Brojeve do 100 pišemo pomoću dve cifre (osim broja 100). Prva cifra pokazuje desetice, druga jedinice. Broj 47 čitamo „četrdeset sedam“.",
          formula: "47 = 4 desetice + 7 jedinica",
        },
        {
          title: "Poređenje do 100",
          text: "Prvo uporedi desetice. Ako su desetice iste, uporedi jedinice.",
          formula: "47 < 52 (4 desetice < 5 desetica) · 63 < 68 (3 < 8)",
        },
        {
          title: "Sabiranje i oduzimanje desetica",
          text: "Desetice sabiramo i oduzimamo kao obične brojeve, a zatim dopišemo nulu.",
          formula: "20 + 30 = 50 · 70 − 40 = 30",
        },
        {
          title: "Dvocifreni broj ± jednocifreni bez prelaza",
          text: "Kada sabiramo bez prelaza, zbir jedinica je do 9: 43 + 5 = 48. Kada oduzimamo bez prelaza, dovoljno je oduzeti od jedinica: 67 − 4 = 63.",
        },
        {
          title: "Broj 100",
          text: "100 je deset desetica. Pišemo ga sa tri cifre: 1 stotina, 0 desetica i 0 jedinica.",
          formula: "100 = 10 desetica",
        },
      ],
      examples: [
        {
          problem: "Izračunaj 40 + 30.",
          steps: [
            { work: "4 desetice + 3 desetice = 7 desetica.", note: "40 = 4 desetice, 30 = 3 desetice." },
            { work: "7 desetica je 70.", note: "Zato je 40 + 30 = 70." },
          ],
          answer: "70",
        },
        {
          problem: "Izračunaj 56 − 4.",
          steps: [
            { work: "56 ima 5 desetica i 6 jedinica.", note: "Oduzimamo samo jedinice." },
            { work: "6 − 4 = 2, desetice ostaju 5.", note: "56 − 4 = 52." },
          ],
          answer: "52",
        },
      ],
      watchOut: [
        "Kod 40 + 30 ne piši samo 7 — desetice se završavaju nulom, pa je rezultat 70.",
        "Kod 56 − 4 ne oduzimaj 4 od desetica: menjaju se jedinice, pa je 52, a ne 16.",
      ],
      keyPoints: [
        "Dvocifreni broj = desetice + jedinice.",
        "Kod poređenja prvo gledaj desetice, pa jedinice.",
        "Desetice sabiraj i oduzimaj kao obične brojeve, pa dodaj nulu.",
        "100 = 10 desetica.",
      ],
      practice: [{ lessonId: "arithmetic/addition-warm-up", label: "Sabiranje većih brojeva" }],
    },
    {
      slug: "duzina-i-novac",
      unitId: "mere",
      title: "Dužina i novac",
      summary: "Naučićeš da meriš dužinu metrom, decimetrom i centimetrom i da računaš sa dinarima i parama.",
      plainTalk:
        "Da bismo znali koliko je nešto dugo, koristimo metre, decimetre i centimetre — kao kada merimo visinu ili dužinu olovke. Novac brojimo u dinarima i parama: 1 dinar vredi 100 para. Kada kupiš nešto, od onoga što platiš oduzmeš cenu i dobiješ kusur.",
      why: "Merenje i novac koristiš svaki dan — kod kuće, u prodavnici i kada meriš svoju visinu.",
      uses: [
        "Merenje dužine sveske ili stola",
        "Kupovina u prodavnici i računanje kusura",
        "Merenje visine vrata ili sobe",
      ],
      notes: [
        {
          title: "Jedinice za dužinu",
          text: "Osnovna jedinica za dužinu je metar (m). Manje jedinice su decimetar (dm) i centimetar (cm).",
          formula: "1 m = 10 dm · 1 dm = 10 cm · 1 m = 100 cm",
        },
        {
          title: "Merenje dužine",
          text: "Dužinu merimo lenjirom ili metrom. Lenjir stavljamo na 0 i očitamo broj na kraju predmeta.",
        },
        {
          title: "Novac",
          text: "Novac brojimo u dinarima (din) i parama. 1 dinar = 100 para. Kovanice i novčanice imaju svoju vrednost.",
          formula: "1 din = 100 para",
        },
        {
          title: "Kusur",
          text: "Kusur je novac koji prodavac vrati kada platimo više od cene.",
          formula: "kusur = plaćeno − cena",
        },
      ],
      examples: [
        {
          problem: "Koliko je centimetara 2 metra?",
          steps: [
            { work: "1 m = 100 cm.", note: "Zapamti vezu metra i centimetra." },
            { work: "2 m = 2 × 100 cm = 200 cm.", note: "Dva metra su dva puta po sto centimetara." },
          ],
          answer: "200 cm",
        },
        {
          problem: "Sok košta 85 dinara. Platio si 100 dinara. Koliko je kusur?",
          steps: [
            { work: "Kusur = plaćeno − cena.", note: "100 − 85." },
            { work: "100 − 85 = 15.", note: "Dobićeš 15 dinara kusura." },
          ],
          answer: "15 dinara",
        },
      ],
      watchOut: [
        "1 m nije 10 cm — 1 m je 100 cm, odnosno 10 dm.",
        "Kada plaćaš 100 dinara za sok od 85 dinara, kusur je 15 dinara.",
      ],
      keyPoints: [
        "1 m = 10 dm = 100 cm, a 1 dm = 10 cm.",
        "1 dinar = 100 para.",
        "Kusur = plaćeno − cena.",
      ],
    },
    {
      slug: "vreme",
      unitId: "mere",
      title: "Vreme",
      summary: "Naučićeš da razumeš sat, dan, sedmicu, mesec i godinu.",
      plainTalk:
        "Vreme merimo kao što merimo dužinu, samo što koristimo drugačije „lenjire“. Kazaljke na satu pokazuju koliko je sati. Sedam dana napravi jednu sedmicu, a dvanaest meseci jednu godinu. Godina ima 365 dana, a svake četvrte godine 366.",
      why: "Vreme ti pomaže da znaš kada je škola, kada je ručak i koliko još traje tvoja omiljena emisija.",
      uses: [
        "Čitanje sata da ne zakasniš u školu",
        "Brojanje dana do rođendana",
        "Planiranje vikenda i raspusta",
      ],
      notes: [
        {
          title: "Sat i dan",
          text: "Sat ima 60 minuta. Dan ima 24 sata. Pre podne je od ponoći do podneva, a posle podne od podneva do ponoći.",
          formula: "1 dan = 24 sata · 1 sat = 60 minuta",
        },
        {
          title: "Sedmica",
          text: "Sedmica ima 7 dana: ponedeljak, utorak, sreda, četvrtak, petak, subota i nedelja. Radni dani su od ponedeljka do petka.",
          formula: "1 sedmica = 7 dana",
        },
        {
          title: "Mesec i godina",
          text: "Godina ima 12 meseci. Meseci imaju 30 ili 31 dan, a februar ima 28 dana (u prestupnoj godini 29).",
          formula: "1 godina = 12 meseci ≈ 365 dana",
        },
        {
          title: "Kazaljke na satu",
          text: "Kratka kazaljka pokazuje sat, duga pokazuje minute. Kada je duga na 12, prošlo je tačno onoliko sati koliko pokazuje kratka kazaljka.",
        },
      ],
      examples: [
        {
          problem: "Koliko minuta ima 2 sata?",
          steps: [
            { work: "1 sat = 60 minuta.", note: "Zapamti vezu sata i minuta." },
            { work: "2 sata = 2 × 60 = 120 minuta.", note: "Dva puta po šezdeset." },
          ],
          answer: "120 minuta",
        },
        {
          problem: "Danas je sreda. Koji dan će biti za 3 dana?",
          steps: [
            { work: "Posle srede je četvrtak (1), petak (2), subota (3).", note: "Brojimo tri dana unapred." },
            { work: "Za 3 dana biće subota.", note: "Nedelja bi bila za 4 dana." },
          ],
          answer: "Subota.",
        },
      ],
      watchOut: [
        "Sat nema 100 minuta — ima 60 minuta. Zato 2 sata nisu 200 minuta.",
        "Sedmica počinje ponedeljkom, a nedelja je sedmi dan.",
      ],
      keyPoints: [
        "1 dan = 24 sata, a 1 sat = 60 minuta.",
        "1 sedmica = 7 dana.",
        "1 godina = 12 meseci.",
      ],
    },
  ],
};
