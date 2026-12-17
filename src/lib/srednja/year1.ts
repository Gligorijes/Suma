import type { SrednjaYear } from "./types";

export const year1: SrednjaYear = {
  year: 1,
  title: "1. razred srednje škole",
  tagline: "Skupovi, polinomi, jednačine, funkcije i planimetrija — temelj srednjoškolske algebre i geometrije.",
  intro:
    "Prvi razred srednje škole gradi temelj za sve dalje matematičke predmete: počinješ od skupova, intervala, stepena i korena, prelaziš na polinome i racionalne izraze, učiš da rešavaš linearne, kvadratne, iracionalne i jednačine sa apsolutnom vrednošću, upoznaješ funkcije i njihove grafike, a zatim primenjuješ algebra znanje u planimetriji — od sličnosti i Pitagorine teoreme do trigonometrije pravouglog trougla. Svaka lekcija sadrži kratko objašnjenje, pravila, rešene primere i pet pitanja za proveru znanja.",
  units: [
    { id: "s1-realni-brojevi", title: "Skupovi i realni brojevi" },
    { id: "s1-polonomi", title: "Polinomi i racionalni izrazi" },
    { id: "s1-jednacine", title: "Jednačine i nejednačine" },
    { id: "s1-funkcije", title: "Funkcije i grafovi" },
    { id: "s1-planimetrija", title: "Planimetrija" },
  ],
  lessons: [
    {
      slug: "skupovi-i-operacije-sa-skupovima",
      unitId: "s1-realni-brojevi",
      title: "Skupovi i operacije sa skupovima",
      summary: "Naučićeš pojam skupa, zapise ∈ i ⊂, operacije unije, preseka i razlike, kao i Venove dijagrame i broj elemenata.",
      plainTalk:
        "Skup je svaka skupina jasno određenih objekata — brojeva, slova ili tačaka — koje nazivamo elementima. Zapis a ∈ A čita se „a je element skupa A“, a a ∉ A znači da a nije u skupu. Od dva skupa možemo praviti nove: unija uzima sve što je u bar jednom, presek samo ono što je u oba, a razlika A \\ B ono što je u A ali nije u B. Venov dijagram pomaže da te odnose odmah vidiš slikom.",
      why: "Operacije sa skupovima su jezik kojim se zapisuju domeni funkcija, rešenja jednačina i nejednačina i skupovi brojeva, pa se koriste u svakoj kasnijoj lekciji.",
      uses: [
        "Zapisivanje domena funkcije i skupa rešenja jednačine",
        "Grupisanje podataka u anketama i izveštajima",
        "Rad sa skupovima brojeva ℕ, ℤ, ℚ, ℝ u algebri",
      ],
      notes: [
        {
          title: "Pojam skupa",
          text: "Skup je određena kolekcija različitih objekata — elemenata. Skup se zapisuje nabrajanjem elemenata u vitičastim zagradama ili opisno, navođenjem svojstva koje elementi zadovoljavaju.",
          formula: "A = {1, 2, 3}, B = {x | x ∈ ℕ, x < 5}",
        },
        {
          title: "Podskup",
          text: "Skup A je podskup skupa B ako je svaki element skupa A ujedno i element skupa B. Svaki skup je podskup samog sebe, a prazan skup ∅ je podskup svakog skupa.",
          formula: "A ⊂ B ⇔ (∀x)(x ∈ A → x ∈ B)",
        },
        {
          title: "Unija i presek",
          text: "Unija A ∪ B sadrži sve elemente koji pripadaju bar jednom od skupova, a presek A ∩ B sadrži samo elemente koji pripadaju i skupu A i skupu B.",
          formula: "A ∪ B = {x | x ∈ A ∨ x ∈ B} · A ∩ B = {x | x ∈ A ∧ x ∈ B}",
        },
        {
          title: "Razlika i komplement",
          text: "Razlika A \\ B sadrži elemente skupa A koji nisu u skupu B. Komplement skupa A u odnosu na univerzalni skup U je U \\ A, skup svih elemenata iz U koji nisu u A.",
          formula: "A \\ B = {x | x ∈ A ∧ x ∉ B} · A′ = U \\ A",
        },
        {
          title: "Broj elemenata",
          text: "Za konačne skupove A i B broj elemenata unije jednak je zbiru broja elemenata oba skupa umanjenom za broj elemenata preseka, jer zajedničke elemente inače brojimo dvaput.",
          formula: "|A ∪ B| = |A| + |B| − |A ∩ B|",
        },
      ],
      examples: [
        {
          problem: "Neka je A = {1, 2, 3, 4, 5} i B = {3, 4, 5, 6, 7}. Odredi A ∪ B, A ∩ B i A \\ B.",
          steps: [
            { work: "A ∪ B = {1, 2, 3, 4, 5, 6, 7}.", note: "Svi elementi iz bar jednog skupa, bez ponavljanja." },
            { work: "A ∩ B = {3, 4, 5}.", note: "Samo zajednički elementi." },
            { work: "A \\ B = {1, 2}.", note: "Elementi skupa A kojih nema u B." },
          ],
          answer: "A ∪ B = {1, 2, 3, 4, 5, 6, 7}, A ∩ B = {3, 4, 5}, A \\ B = {1, 2}",
        },
        {
          problem: "U odeljenju od 30 učenika 18 igra fudbal, 14 igra košarku, a 8 igra oba sporta. Koliko učenika igra bar jedan sport, a koliko nijedan?",
          steps: [
            { work: "|A ∪ B| = 18 + 14 − 8 = 24.", note: "Formulom za broj elemenata unije." },
            { work: "Nijedan sport ne igra 30 − 24 = 6 učenika.", note: "Oduzmemo od ukupnog broja učenika." },
          ],
          answer: "Bar jedan sport igra 24 učenika, a nijedan 6 učenika.",
        },
        {
          problem: "Dat je skup S = {a, b, c}. Nabroj sve njegove podskupove i odredi koliko ih je.",
          steps: [
            { work: "Prazan skup: ∅; jednočlani: {a}, {b}, {c}.", note: "Prazan skup je podskup svakog skupa." },
            { work: "Dvočlani: {a, b}, {a, c}, {b, c}; tročlani: {a, b, c}.", note: "Svaki element možemo uključiti ili ne." },
            { work: "Ukupno je 1 + 3 + 3 + 1 = 8 = 2³ podskupova.", note: "Za skup od n elemenata broj podskupova je 2ⁿ." },
          ],
          answer: "8 podskupova: ∅, {a}, {b}, {c}, {a, b}, {a, c}, {b, c}, {a, b, c}",
        },
      ],
      watchOut: [
        "Razlika A \\ B nije isto što i B \\ A: {1, 2, 3} \\ {2, 3, 4} = {1}, a {2, 3, 4} \\ {1, 2, 3} = {4}.",
        "U uniji se elementi ne ponavljaju: {1, 2} ∪ {2, 3} = {1, 2, 3}, a ne {1, 2, 2, 3}.",
        "∅ nije isto što i {0}: prazan skup nema nijedan element, dok {0} ima jedan element — broj 0.",
      ],
      keyPoints: [
        "a ∈ A znači da je a element skupa A; A ⊂ B da je A podskup od B.",
        "A ∪ B = elementi bar jednog skupa, A ∩ B = zajednički elementi.",
        "A \\ B su elementi A koji nisu u B; ∅ je podskup svakog skupa.",
        "|A ∪ B| = |A| + |B| − |A ∩ B|.",
      ],
      quiz: [
        {
          prompt: "Neka je A = {1, 2, 3, 4} i B = {3, 4, 5}. Koliko elemenata ima skup A ∩ B?",
          answer: "2",
          options: ["2", "3", "5", "7"],
          explanation: "Zajednički elementi skupova A i B su 3 i 4, pa presek ima 2 elementa.",
          steps: ["Izaberi elemente koji su u oba skupa: 3 i 4.", "Prebroj ih: |A ∩ B| = 2."],
        },
        {
          prompt: "Skup A ima 12 elemenata, skup B ima 9 elemenata, a njihov presek 4 elementa. Koliko elemenata ima A ∪ B?",
          answer: "17",
          kind: "integer",
          explanation: "Broj elemenata unije je |A| + |B| − |A ∩ B| = 12 + 9 − 4 = 17.",
          steps: ["Primeni formulu: |A ∪ B| = |A| + |B| − |A ∩ B|.", "Izračunaj: 12 + 9 − 4 = 17."],
        },
        {
          prompt: "Koliko podskupova ima skup sa 4 elementa?",
          answer: "16",
          options: ["8", "16", "12", "4"],
          explanation: "Svaki element može biti uključen ili ne, pa je broj podskupova 2⁴ = 16.",
          steps: ["Za svaki od 4 elementa postoje 2 mogućnosti: jeste ili nije u podskupu.", "Ukupno: 2⁴ = 16 podskupova."],
        },
        {
          prompt: "Koliko elemenata ima skup {x ∈ ℕ | 2 ≤ x ≤ 7}?",
          answer: "6",
          kind: "integer",
          explanation: "Elementi su prirodni brojevi 2, 3, 4, 5, 6 i 7, ukupno 6.",
          steps: ["Nabroj prirodne brojeve od 2 do 7: 2, 3, 4, 5, 6, 7.", "Prebroj ih: 7 − 2 + 1 = 6."],
        },
        {
          prompt: "Ako je A = {1, 2} i B = {1, 2, 3}, koja tvrdnja je tačna?",
          answer: "A ⊂ B",
          options: ["B ⊂ A", "A = B", "A ⊂ B", "A ∩ B = ∅"],
          explanation: "Svi elementi skupa A (1 i 2) nalaze se u skupu B, pa je A podskup skupa B.",
          steps: ["Proveri svaki element skupa A: 1 ∈ B i 2 ∈ B.", "Pošto je 3 ∈ B ali 3 ∉ A, važi A ⊂ B, dok B nije podskup od A."],
        },
      ],
    },
    {
      slug: "intervali-i-apsolutna-vrednost",
      unitId: "s1-realni-brojevi",
      title: "Intervali i apsolutna vrednost",
      summary: "Naučićeš zapise intervala na brojevnoj pravi, presek i uniju intervala, kao i geometrijsko značenje i osobine apsolutne vrednosti.",
      plainTalk:
        "Interval je deo brojevne prave između dva broja, zapisan zagradama: zatvorena zagrada [ znači da je kraj uključen, a otvorena ( da nije. Na primer, [−2, 3) sadrži sve realne brojeve od −2 (uključujući −2) do 3 (ne uključujući 3). Apsolutna vrednost |x| je rastojanje broja x od nule, pa je |−5| = 5 i uvek je nenegativna. Nejednakosti sa apsolutnom vrednošću pretvaramo u intervale: |x| < 3 znači −3 < x < 3.",
      why: "Intervali su najkraći način da zapišeš domen funkcije i skup rešenja nejednačine, a apsolutna vrednost opisuje rastojanje i dozvoljeno odstupanje od zadate vrednosti.",
      uses: [
        "Zapisivanje domena funkcija i skupa rešenja nejednačina",
        "Kontrola tolerancije dimenzija u proizvodnji (odstupanje ±0,5 mm)",
        "Određivanje bezbedne udaljenosti i opsega temperatura",
      ],
      notes: [
        {
          title: "Zatvoreni i otvoreni interval",
          text: "Interval [a, b] sadrži sve realne brojeve x za koje važi a ≤ x ≤ b, uključujući i krajeve. Interval (a, b) sadrži brojeve sa a < x < b, bez krajeva; mešoviti intervali [a, b) i (a, b] uključuju samo jedan kraj.",
          formula: "[a, b] = {x ∈ ℝ | a ≤ x ≤ b} · (a, b) = {x ∈ ℝ | a < x < b}",
        },
        {
          title: "Beskonačni intervali",
          text: "Kada interval ide do beskonačno u jednom smeru, uz beskonačnost se uvek piše otvorena zagrada, jer beskonačnost nije realan broj. Zrak [a, ∞) sadrži sve brojeve x ≥ a, a (−∞, b) sve brojeve x < b.",
          formula: "[a, ∞) = {x ∈ ℝ | x ≥ a} · (−∞, b) = {x ∈ ℝ | x < b}",
        },
        {
          title: "Presek i unija intervala",
          text: "Presek dva intervala sadrži brojeve koji su u oba intervala, a unija brojeve koji su u bar jednom. Najlakše ih je naći tako što oba intervala nacrtaš na istoj brojevnoj pravi i očitaš zajednički deo, odnosno pokriveni deo.",
          formula: "[−1, 4) ∩ (2, 6] = (2, 4) · [−1, 4) ∪ (2, 6] = [−1, 6]",
        },
        {
          title: "Apsolutna vrednost",
          text: "Apsolutna vrednost realnog broja x je rastojanje tačke x od nule na brojevnoj pravi. Za nenegativne brojeve ona je jednaka samom broju, a za negativne brojeve je jednaka broju bez znaka minus.",
          formula: "|x| = x za x ≥ 0 · |x| = −x za x < 0 · |x| ≥ 0",
        },
        {
          title: "Nejednakosti sa apsolutnom vrednošću",
          text: "Nejednakost |x| < a (a > 0) opisuje brojeve čije je rastojanje od nule manje od a, dakle interval (−a, a). Nejednakost |x| > a opisuje brojeve koji su od nule udaljeni više od a, pa je rešenje unija dva intervala.",
          formula: "|x| < a ⇔ −a < x < a · |x| > a ⇔ x < −a ∨ x > a",
        },
      ],
      examples: [
        {
          problem: "Odredi presek i uniju intervala A = [−2, 5) i B = (1, 7].",
          steps: [
            { work: "Na brojevnoj pravi A pokriva brojeve od −2 do 5, a B od 1 do 7.", note: "Intervali se preklapaju između 1 i 5." },
            { work: "A ∩ B = (1, 5).", note: "1 nije u B, a 5 nije u A, pa su obe zagrade otvorene." },
            { work: "A ∪ B = [−2, 7].", note: "Unija pokriva sve od −2 (uključeno) do 7 (uključeno)." },
          ],
          answer: "A ∩ B = (1, 5), A ∪ B = [−2, 7]",
        },
        {
          problem: "Reši nejednačinu |x − 2| ≤ 5 i zapiši rešenje intervalom.",
          steps: [
            { work: "−5 ≤ x − 2 ≤ 5.", note: "Rastojanje od x do 2 je najviše 5." },
            { work: "Dodaj 2 na sva tri dela: −3 ≤ x ≤ 7.", note: "Ista operacija na svim delovima." },
            { work: "Rešenje je interval [−3, 7].", note: "Obe granice su uključene jer je znak ≤." },
          ],
          answer: "[−3, 7]",
        },
        {
          problem: "Reši nejednačinu |2x − 1| > 3.",
          steps: [
            { work: "2x − 1 < −3 ili 2x − 1 > 3.", note: "Apsolutna vrednost veća od 3 daje dva smera." },
            { work: "Prvi slučaj: 2x < −2, pa je x < −1.", note: "Oduzmi −1 i podeli sa 2." },
            { work: "Drugi slučaj: 2x > 4, pa je x > 2.", note: "Oduzmi −1 i podeli sa 2." },
            { work: "Rešenje je (−∞, −1) ∪ (2, ∞).", note: "Unija dva intervala." },
          ],
          answer: "x < −1 ili x > 2, odnosno (−∞, −1) ∪ (2, ∞)",
        },
      ],
      watchOut: [
        "Uz beskonačnost nikada ne ide zatvorena zagrada: piše se (−∞, 3), a ne [−∞, 3), jer ∞ nije broj.",
        "|x| > 3 nije isto što i x > 3: rešenje obuhvata i negativne brojeve manje od −3, pa je (−∞, −3) ∪ (3, ∞).",
        "Kod |x − 2| ≤ 5 dodaješ 2 svim delovima nejednakosti, a ne samo srednjem: −5 + 2 ≤ x ≤ 5 + 2.",
      ],
      keyPoints: [
        "[ ] uključuje kraj, ( ) ne uključuje; uz ∞ uvek otvorena zagrada.",
        "Presek = zajednički deo, unija = pokriveni deo brojevne prave.",
        "|x| je rastojanje od nule i uvek važi |x| ≥ 0.",
        "|x| < a ⇔ −a < x < a; |x| > a ⇔ x < −a ili x > a.",
      ],
      quiz: [
        {
          prompt: "Koji interval predstavlja skup {x ∈ ℝ | −1 ≤ x < 4}?",
          answer: "[−1, 4)",
          options: ["(−1, 4]", "[−1, 4]", "(−1, 4)", "[−1, 4)"],
          explanation: "−1 je uključeno (≤) pa ide zatvorena zagrada, a 4 nije uključeno (<) pa ide otvorena zagrada.",
          steps: ["Za −1 važi ≤, pa je leva zagrada [.", "Za 4 važi <, pa je desna zagrada ), dakle [−1, 4)."],
        },
        {
          prompt: "Koliko je |−9| − |4|?",
          answer: "5",
          kind: "integer",
          explanation: "|−9| = 9 i |4| = 4, pa je 9 − 4 = 5.",
          steps: ["Izračunaj |−9| = 9 i |4| = 4.", "Oduzmi: 9 − 4 = 5."],
        },
        {
          prompt: "Reši nejednačinu |x| ≤ 7. Koliko celih brojeva pripada skupu rešenja?",
          answer: "15",
          kind: "integer",
          explanation: "Rešenje je interval [−7, 7], a celih brojeva od −7 do 7 ima 7 + 1 + 7 = 15.",
          steps: ["|x| ≤ 7 ⇔ −7 ≤ x ≤ 7, pa je rešenje [−7, 7].", "Celi brojevi su −7, −6, …, 0, …, 6, 7: ukupno 15."],
        },
        {
          prompt: "Koliko je |3 − 8| + |−2|?",
          answer: "7",
          options: ["7", "3", "13", "−3"],
          explanation: "|3 − 8| = |−5| = 5 i |−2| = 2, pa je 5 + 2 = 7.",
          steps: ["Izračunaj |3 − 8| = |−5| = 5.", "Izračunaj |−2| = 2, zatim 5 + 2 = 7."],
        },
        {
          prompt: "Ako je A = (−∞, 3] i B = [1, ∞), koliko je A ∩ B?",
          answer: "[1, 3]",
          options: ["[1, 3)", "[1, 3]", "(1, 3)", "(1, 3]"],
          explanation: "Presek sadrži brojeve koji su istovremeno ≤ 3 i ≥ 1, a oba kraja su uključena: [1, 3].",
          steps: ["Uslovi su x ≤ 3 i x ≥ 1.", "Spoji ih: 1 ≤ x ≤ 3, odnosno [1, 3]."],
        },
      ],
    },
    {
      slug: "stepeni-sa-racionalnim-izloziocem",
      unitId: "s1-realni-brojevi",
      title: "Stepeni sa racionalnim izložiocem",
      summary: "Naučićeš pravila za stepene sa celim i racionalnim izložiocem i vezu između racionalnih izložilaca i korena.",
      plainTalk:
        "Stepen aⁿ je skraćeni zapis za ponovljeno množenje broja a samim sobom n puta. Pravila su jednostavna: pri množenju stepena istih osnova izložioce sabiraš, pri deljenju oduzimaš, a stepen stepena množiš. Ako je izložilac razlomak, kao u a^(1/2), to znači koren: a^(1/2) = √a, a a^(m/n) = ⁿ√(aᵐ). Tako stepenovanje i korenovanje postaju ista operacija zapisana na dva načina.",
      why: "Racionalni izložioci povezuju stepene i korene u jedno pravilo, pa se složeni izrazi sa korenima mnogo lakše uprošćavaju i računaju, što je neophodno u analizi i fizici.",
      uses: [
        "Uprošćavanje izraza sa korenima pre računanja granica",
        "Računanje kamatnih stopa i eksponencijalnog rasta",
        "Zapisivanje fizičkih zakona sa stepenima i korenima",
      ],
      notes: [
        {
          title: "Stepen sa prirodnim izložiocem",
          text: "Za broj a i prirodan broj n, stepen aⁿ je proizvod n jednakih činilaca jednakih a. Broj a je osnova, a n je izložilac. Dogovorno je a⁰ = 1 za svako a ≠ 0.",
          formula: "aⁿ = a · a · … · a (n činilaca) · a⁰ = 1 (a ≠ 0)",
        },
        {
          title: "Pravila stepenovanja",
          text: "Pri množenju stepena istih osnova izložioci se sabiraju, pri deljenju oduzimaju, a pri stepenovanju stepena množe. Stepen proizvoda i količnika raspoređuje se na svaki činilac.",
          formula: "aᵐ · aⁿ = a^(m + n) · [[aᵐ/aⁿ]] = a^(m − n) · (aᵐ)ⁿ = a^(mn) · (ab)ⁿ = aⁿbⁿ",
        },
        {
          title: "Nulti i negativni izložilac",
          text: "Svaki broj različit od nule na nulti stepen je 1. Negativan izložilac znači recipročnu vrednost stepena sa pozitivnim izložiocem: a^(−n) = 1/aⁿ.",
          formula: "a^(−n) = [[1/aⁿ]] (a ≠ 0) · (a/b)^(−n) = (b/a)ⁿ",
        },
        {
          title: "Racionalni izložilac",
          text: "Izložilac oblika m/n, gde je m ceo broj, a n prirodan broj veći od 1, definiše se preko n-tog korena: a^(m/n) = ⁿ√(aᵐ). Za parne korene zahteva se a ≥ 0, da koren bude realan broj.",
          formula: "a^(m/n) = ⁿ√(aᵐ) · a^(1/n) = ⁿ√a (a ≥ 0 za paran n)",
        },
        {
          title: "Izložilac i koren",
          text: "Stepen sa racionalnim izložiocem računa se po istim pravilima kao stepen sa celim izložiocem, što omogućava da se izrazi sa korenima svode na stepene i lako uprošćavaju.",
          formula: "ⁿ√(aᵐ) = a^(m/n) · (ⁿ√a)ᵐ = a^(m/n)",
        },
      ],
      examples: [
        {
          problem: "Izračunaj vrednost izraza 8^(2/3) + 16^(1/2).",
          steps: [
            { work: "8^(2/3) = (³√8)² = 2² = 4.", note: "8 = 2³, pa je ³√8 = 2." },
            { work: "16^(1/2) = √16 = 4.", note: "Izložilac 1/2 znači kvadratni koren." },
            { work: "Zbir je 4 + 4 = 8.", note: "Saberi dobijene vrednosti." },
          ],
          answer: "8",
        },
        {
          problem: "Uprosti izraz a^(1/2) · a^(2/3) : a^(1/6) za a > 0.",
          steps: [
            { work: "a^(1/2) · a^(2/3) = a^(3/6 + 4/6) = a^(7/6).", note: "Pri množenju sabiramo izložioce." },
            { work: "a^(7/6) : a^(1/6) = a^(7/6 − 1/6) = a^(6/6).", note: "Pri deljenju oduzimamo izložioce." },
            { work: "a^(6/6) = a¹ = a.", note: "6/6 = 1." },
          ],
          answer: "a",
        },
        {
          problem: "Izračunaj vrednost izraza (27/8)^(−1/3).",
          steps: [
            { work: "27/8 = (3/2)³.", note: "27 = 3³ i 8 = 2³." },
            { work: "(27/8)^(−1/3) = ((3/2)³)^(−1/3) = (3/2)^(−1).", note: "Množimo izložioce: 3 · (−1/3) = −1." },
            { work: "(3/2)^(−1) = 2/3.", note: "Negativan izložilac daje recipročnu vrednost." },
          ],
          answer: "2/3",
        },
      ],
      watchOut: [
        "Izložioci se sabiraju samo pri množenju stepena iste osnove: a² · a³ = a⁵, ali a² + a³ ≠ a⁵.",
        "Negativan izložilac ne menja znak broja, već znači recipročnu vrednost: 2^(−3) = 1/8, a ne −8.",
        "Kod parnog korena u racionalnom izložiocu osnova mora biti nenegativna: (−4)^(1/2) nije realan broj.",
      ],
      keyPoints: [
        "aᵐ · aⁿ = a^(m + n); aᵐ : aⁿ = a^(m − n); (aᵐ)ⁿ = a^(mn).",
        "a⁰ = 1 (a ≠ 0) i a^(−n) = 1/aⁿ.",
        "a^(m/n) = ⁿ√(aᵐ), uz a ≥ 0 za paran n.",
        "Ista pravila važe za stepene iste osnove, ne za sabiranje.",
      ],
      quiz: [
        {
          prompt: "Koliko je 16^(3/4)?",
          answer: "8",
          kind: "integer",
          explanation: "16^(3/4) = (⁴√16)³ = 2³ = 8.",
          steps: ["⁴√16 = 2 jer je 2⁴ = 16.", "Podigni na treći stepen: 2³ = 8."],
        },
        {
          prompt: "Koliko je 2^(−3)?",
          answer: "1/8",
          options: ["−8", "−6", "1/8", "1/6"],
          explanation: "Negativan izložilac daje recipročnu vrednost: 2^(−3) = 1/2³ = 1/8.",
          steps: ["Negativan izložilac: 2^(−3) = 1/2³.", "Izračunaj 2³ = 8, pa je rezultat 1/8."],
        },
        {
          prompt: "Koliko je a⁵ · a³ : a⁴ za a ≠ 0?",
          answer: "a⁴",
          options: ["a²", "a⁶", "a¹²", "a⁴"],
          explanation: "Pri množenju sabiramo izložioce (5 + 3 = 8), a pri deljenju oduzimamo (8 − 4 = 4), pa je rezultat a⁴.",
          steps: ["a⁵ · a³ = a^(5 + 3) = a⁸.", "a⁸ : a⁴ = a^(8 − 4) = a⁴."],
        },
        {
          prompt: "Izračunaj (8/27)^(2/3). Koliko je rezultat? (Zapiši kao skraćeni razlomak.)",
          answer: "4/9",
          kind: "fraction",
          explanation: "(8/27)^(2/3) = (³√(8/27))² = (2/3)² = 4/9.",
          steps: ["³√8 = 2 i ³√27 = 3, pa je ³√(8/27) = 2/3.", "Kvadriraj: (2/3)² = 4/9."],
        },
        {
          prompt: "Koliko je 5⁰ + 3²?",
          answer: "10",
          kind: "integer",
          explanation: "5⁰ = 1, a 3² = 9, pa je zbir 1 + 9 = 10.",
          steps: ["Svaki broj različit od nule na nulti stepen je 1: 5⁰ = 1.", "3² = 9, pa je 1 + 9 = 10."],
        },
      ],
    },
    {
      slug: "koreni-i-racionalisanje-imenioca",
      unitId: "s1-realni-brojevi",
      title: "Koreni i racionalisanje imenioca",
      summary: "Naučićeš osobine korena, vađenje činilaca ispred korena, racionalisanje imenioca i rastavljanje korena na proste činioce.",
      plainTalk:
        "Kvadratni koren √a je nenegativan broj čiji je kvadrat a, pa je √25 = 5, jer je 5² = 25. Koren proizvoda je proizvod korenova, a koren količnika količnik korenova — zato √50 možemo zapisati kao 5√2. Kada se u imeniocu nađe koren, obično ga „sklanjamo“ množenjem odgovarajućim izrazom; to se zove racionalisanje imenioca. Tada izraz postaje pregledniji i lakši za dalje računanje.",
      why: "Koreni se javljaju u rešavanju kvadratnih jednačina, u geometriji i fizici, a racionalisanje imenioca je obavezan korak da bi rezultat bio u standardnom, uporedivom obliku.",
      uses: [
        "Računanje dijagonala i rastojanja pomoću Pitagorine teoreme",
        "Uprošćavanje rešenja kvadratnih jednačina",
        "Računanje efektivne vrednosti naizmenične struje (√2, √3)",
      ],
      notes: [
        {
          title: "Kvadratni koren",
          text: "Kvadratni koren nenegativnog broja a je nenegativan broj b takav da je b² = a. Važi (√a)² = a za a ≥ 0 i √(a²) = |a| za svako realno a, što znači da koren kvadrata vraća apsolutnu vrednost.",
          formula: "(√a)² = a (a ≥ 0) · √(a²) = |a|",
        },
        {
          title: "Osobine korena",
          text: "Koren proizvoda jednak je proizvodu korenova, a koren količnika količniku korenova, za nenegativne brojeve. Ove osobine važe i za korene većeg stepena, uz odgovarajući stepen.",
          formula: "√(ab) = √a · √b · √(a/b) = [[√a/√b]] (a, b ≥ 0) · ⁿ√(aᵐ) = a^(m/n)",
        },
        {
          title: "Vađenje činilaca ispred korena",
          text: "Ako se pod korenom nalazi potpun kvadrat, možemo ga izvući ispred korena. Broj rastavimo na proizvod kvadrata i preostalog dela, pa koren kvadrata zamenimo njegovom osnovom.",
          formula: "√50 = √(25 · 2) = 5√2 · √72 = √(36 · 2) = 6√2",
        },
        {
          title: "Racionalisanje imenioca monomom",
          text: "Izraz oblika 1/√a proširujemo razlomkom √a/√a, čime se u imeniocu dobija a. Kod opštijeg izraza a/√b proširujemo korenom iz imenioca, a kod količnika korenova odgovarajućim korenom.",
          formula: "[[1/√a]] = [[√a/a]] · [[a/√b]] = [[a√b/b]]",
        },
        {
          title: "Racionalisanje binomom",
          text: "Kada je u imeniocu zbir ili razlika sa korenom, koristimo razliku kvadrata: (√a + √b)(√a − √b) = a − b. Imenilac i brojilac množimo konjugovanim izrazom.",
          formula: "[[1/√a + √b]] = [[√a − √b/a − b]] · [[1/√a − √b]] = [[√a + √b/a − b]]",
        },
      ],
      examples: [
        {
          problem: "Uprosti izraz √75 − √12 + √27.",
          steps: [
            { work: "√75 = √(25 · 3) = 5√3.", note: "Izdvoji potpun kvadrat 25." },
            { work: "√12 = √(4 · 3) = 2√3.", note: "Izdvoji potpun kvadrat 4." },
            { work: "√27 = √(9 · 3) = 3√3.", note: "Izdvoji potpun kvadrat 9." },
            { work: "(5 − 2 + 3)√3 = 6√3.", note: "Saberi slične korene." },
          ],
          answer: "6√3",
        },
        {
          problem: "Racionališi imenilac izraza [[6/√5 − 1]].",
          steps: [
            { work: "Pomnoži brojilac i imenilac izrazom √5 + 1.", note: "Koristimo razliku kvadrata u imeniocu." },
            { work: "(√5 − 1)(√5 + 1) = 5 − 1 = 4.", note: "Imenilac postaje ceo broj." },
            { work: "Brojilac je 6(√5 + 1), pa je izraz [[6(√5 + 1)/4]].", note: "Skrati zajedničkim činiocem 2." },
            { work: "Konačno: [[3(√5 + 1)/2]].", note: "Razlomak je sređen." },
          ],
          answer: "[[3(√5 + 1)/2]]",
        },
        {
          problem: "Izračunaj vrednost izraza (√3 + √2)² − (√3 − √2)².",
          steps: [
            { work: "(√3 + √2)² = 3 + 2√6 + 2 = 5 + 2√6.", note: "Kvadrat zbira." },
            { work: "(√3 − √2)² = 3 − 2√6 + 2 = 5 − 2√6.", note: "Kvadrat razlike." },
            { work: "(5 + 2√6) − (5 − 2√6) = 4√6.", note: "Srednji članovi se saberu." },
          ],
          answer: "4√6",
        },
      ],
      watchOut: [
        "√(a²) = |a|, a ne uvek a: √((−3)²) = √9 = 3 = |−3|, pa je za x < 0 √(x²) = −x.",
        "Korene ne možemo sabirati kao proizvode: √2 + √3 ≠ √5; sabiranje je moguće samo za slične korene, npr. 2√3 + 5√3 = 7√3.",
        "Kod racionalisanja binomom imenilac i brojilac množe se konjugovanim izrazom: konjugat izraza √5 + 2 je √5 − 2, da bi imenilac bio 5 − 4 = 1.",
      ],
      keyPoints: [
        "√(a²) = |a|, (√a)² = a za a ≥ 0.",
        "√(ab) = √a · √b i √(a/b) = √a/√b za nenegativne brojeve.",
        "Vađenje činilaca: √50 = 5√2; slični koreni se sabiraju.",
        "Racionalisanje: 1/√a = √a/a, a binom se množi konjugatom.",
      ],
      quiz: [
        {
          prompt: "Koliko je √72 uprošćeno?",
          answer: "6√2",
          options: ["6√2", "8√2", "2√6", "36√2"],
          explanation: "72 = 36 · 2, pa je √72 = √36 · √2 = 6√2.",
          steps: ["Rastavi 72 = 36 · 2, gde je 36 potpun kvadrat.", "√72 = √36 · √2 = 6√2."],
        },
        {
          prompt: "Koliko je √50 · √2?",
          answer: "10",
          kind: "integer",
          explanation: "√50 · √2 = √(50 · 2) = √100 = 10.",
          steps: ["Spoji pod jedan koren: √50 · √2 = √(50 · 2).", "Izračunaj 50 · 2 = 100, pa je √100 = 10."],
        },
        {
          prompt: "Kada je izraz √(x²) jednak broju −x?",
          answer: "za x ≤ 0",
          options: ["za svako x", "za x ≤ 0", "za x ≥ 0", "ni za jedno x"],
          explanation: "√(x²) = |x|, a |x| = −x važi za x ≤ 0.",
          steps: ["Važi √(x²) = |x|.", "|x| = −x za x ≤ 0, jer je tada −x ≥ 0."],
        },
        {
          prompt: "Racionalisan izraz [[3/√5]] iznosi:",
          answer: "[[3√5/5]]",
          options: ["[[√5/3]]", "[[3/5]]", "[[3√5/5]]", "15√5"],
          explanation: "Proširi razlomak sa √5: 3/√5 = 3√5/5.",
          steps: ["Pomnoži brojilac i imenilac sa √5.", "Imenilac je √5 · √5 = 5, pa je rezultat 3√5/5."],
        },
        {
          prompt: "Koliko je (√7 − √3)(√7 + √3)?",
          answer: "4",
          kind: "integer",
          explanation: "Koristi razliku kvadrata: (√7)² − (√3)² = 7 − 3 = 4.",
          steps: ["(√7 − √3)(√7 + √3) = (√7)² − (√3)².", "Izračunaj 7 − 3 = 4."],
        },
      ],
    },
    {
      slug: "proporcije-i-procentni-racun",
      unitId: "s1-realni-brojevi",
      title: "Proporcije i procentni račun",
      summary: "Naučićeš proporcije, direktnu i obrnutu proporcionalnost, procentni račun i najčešće probleme sa procentima.",
      plainTalk:
        "Proporcija je jednakost dva razlomka, na primer a : b = c : d, a osnovno svojstvo kaže da je proizvod spoljašnjih članova jednak proizvodu unutrašnjih. Direktna proporcionalnost znači da kada se jedna veličina poveća, i druga se poveća u istoj meri; obrnuta znači da kada se jedna poveća, druga se smanji. Procenti su samo poseban razlomak sa imeniocem 100: 1% je stoti deo celine, pa se računanje kamate, popusta i povećanja svodi na jednostavnu proporciju.",
      why: "Proporcije i procenti su matematika svakodnevnog života — od računa u prodavnici i kamata u banci do razmere na karti i izračunavanja doze leka.",
      uses: [
        "Računanje popusta, kamate i poreza u trgovini i bankarstvu",
        "Čitanje razmere na geografskim kartama i u tehničkim crtežima",
        "Priprema rastvora i računanje koncentracije u hemiji",
      ],
      notes: [
        {
          title: "Proporcija",
          text: "Proporcija je jednakost dva odnosa, a : b = c : d. Osnovno svojstvo proporcije kaže da je proizvod spoljašnjih članova a i d jednak proizvodu unutrašnjih članova b i c.",
          formula: "a : b = c : d ⇔ a · d = b · c (b, d ≠ 0)",
        },
        {
          title: "Direktna i obrnuta proporcionalnost",
          text: "Veličine x i y su direktno proporcionalne ako je njihov količnik stalan: y = kx. Obrnuto su proporcionalne ako je njihov proizvod stalan: xy = k. Kod direktne obe veličine rastu zajedno, a kod obrnute jedna raste dok druga opada.",
          formula: "y = kx · [[x₁/x₂]] = [[y₁/y₂]] · x₁y₁ = x₂y₂",
        },
        {
          title: "Osnovni procentni račun",
          text: "Procenat je stoti deo celine: p% od broja a računa se kao (p/100) · a. Deo P, osnovu G i procenat p povezuje proporcija P : G = p : 100.",
          formula: "P = [[p · G/100]] · p = [[100 · P/G]] · G = [[100 · P/p]]",
        },
        {
          title: "Povećanje i smanjenje za procenat",
          text: "Ako se vrednost G poveća za p procenata, nova vrednost je G · (1 + p/100). Ako se smanji za p procenata, nova vrednost je G · (1 − p/100). Uzastopne promene se množe, a ne sabiraju.",
          formula: "G₁ = G · (1 + [[p/100]]) · G₂ = G · (1 − [[p/100]])",
        },
        {
          title: "Procenat u promilu",
          text: "Promil je hiljaditi deo celine i zapisuje se ‰. Računa se po istom principu kao procenat: p‰ od broja a jednako je (p/1000) · a, što je korisno za male udele, poput slanosti vode.",
          formula: "p‰ od a = [[p · a/1000]]",
        },
      ],
      examples: [
        {
          problem: "Ako 3 kg jabuka košta 240 dinara, koliko košta 5 kg po istoj ceni?",
          steps: [
            { work: "Količina i cena su direktno proporcionalne: 3 : 5 = 240 : x.", note: "Zapiši proporciju." },
            { work: "3 · x = 5 · 240 = 1200.", note: "Unakrsno množenje." },
            { work: "x = 1200 : 3 = 400 dinara.", note: "Cena 5 kg je 400 dinara." },
          ],
          answer: "400 dinara",
        },
        {
          problem: "Cena jakne od 6000 dinara prvo je snižena za 20%, a zatim još za 10% od nove cene. Kolika je konačna cena?",
          steps: [
            { work: "6000 · (1 − 0,20) = 6000 · 0,80 = 4800 dinara.", note: "Cena posle prvog sniženja." },
            { work: "4800 · (1 − 0,10) = 4800 · 0,90 = 4320 dinara.", note: "Drugo sniženje računa se od 4800." },
            { work: "4320 dinara; ukupno sniženje je 1680 dinara, odnosno 28%, a ne 30%.", note: "0,80 · 0,90 = 0,72." },
          ],
          answer: "4320 dinara",
        },
        {
          problem: "Ako 4 radnika posao završe za 12 dana, za koliko dana će isti posao završiti 6 radnika uz istu produktivnost?",
          steps: [
            { work: "Broj radnika i broj dana su obrnuto proporcionalni.", note: "Više radnika znači manje dana." },
            { work: "Proizvod je stalan: 6 · x = 4 · 12 = 48.", note: "Kod obrnute proporcionalnosti množimo." },
            { work: "x = 48 : 6 = 8 dana.", note: "Šest radnika radi 8 dana." },
          ],
          answer: "8 dana",
        },
      ],
      watchOut: [
        "Kod uzastopnih sniženja od 20% i 10% ukupno sniženje nije 30%: 0,80 · 0,90 = 0,72, dakle 28%.",
        "Procenat se uvek računa od odgovarajuće osnove: drugo sniženje od nove, umanjene cene, a ne od prvobitne.",
        "Kod obrnute proporcionalnosti članove množimo (x₁y₁ = x₂y₂), a ne delimo kao kod direktne.",
      ],
      keyPoints: [
        "Proporcija a : b = c : d ⇔ ad = bc.",
        "Direktna: y = kx; obrnuta: xy = k.",
        "P = pG/100, p = 100P/G, G = 100P/p.",
        "Povećanje za p%: G(1 + p/100); smanjenje: G(1 − p/100).",
      ],
      quiz: [
        {
          prompt: "Koliko je 15% od 240?",
          answer: "36",
          kind: "integer",
          explanation: "15% od 240 je 0,15 · 240 = 36.",
          steps: ["Zapiši 15% kao 0,15.", "Pomnoži: 0,15 · 240 = 36."],
        },
        {
          prompt: "Ako je 5 : 8 = x : 24, koliko je x?",
          answer: "15",
          options: ["10", "12", "18", "15"],
          explanation: "Iz proporcije 8x = 5 · 24 = 120, pa je x = 15.",
          steps: ["Unakrsno pomnoži: 8 · x = 5 · 24.", "x = 120 : 8 = 15."],
        },
        {
          prompt: "Cena proizvoda od 2000 dinara povećana je za 10%, a zatim nova cena smanjena za 10%. Kolika je konačna cena?",
          answer: "1980 dinara",
          options: ["1980 dinara", "2000 dinara", "2020 dinara", "2200 dinara"],
          explanation: "2000 · 1,10 = 2200, zatim 2200 · 0,90 = 1980 dinara; konačna cena je niža od početne.",
          steps: ["Posle povećanja: 2000 · 1,10 = 2200 dinara.", "Posle smanjenja: 2200 · 0,90 = 1980 dinara."],
        },
        {
          prompt: "Koliko procenata je 18 od 72? (Upiši samo broj procenata.)",
          answer: "25",
          kind: "integer",
          explanation: "p = 100 · 18/72 = 100 · 0,25 = 25, dakle 18 je 25% od 72.",
          steps: ["p = (100 · P) : G = (100 · 18) : 72.", "1800 : 72 = 25, pa je 18 jednako 25% od 72."],
        },
        {
          prompt: "6 radnika radi 10 dana; za koliko dana bi isti posao uradilo 15 radnika?",
          answer: "4",
          kind: "integer",
          explanation: "Obrnuta proporcionalnost: 6 · 10 = 15 · x, pa je x = 60 : 15 = 4 dana.",
          steps: ["Proizvod je stalan: 15 · x = 6 · 10 = 60.", "x = 60 : 15 = 4 dana."],
        },
      ],
    },
    {
      slug: "mnozenje-i-deljenje-polinoma",
      unitId: "s1-polonomi",
      title: "Množenje i deljenje polinoma",
      summary: "Naučićeš da množiš polinome, koristiš formule za skraćeno množenje i deliš polinom monomom i polinomom.",
      plainTalk:
        "Polinom je izraz sastavljen od sabiraka oblika aₙxⁿ, kao što je 3x³ − 2x + 5. Kada množimo dva polinoma, svaki član prvog množimo svakim članom drugog i zatim sredimo slične članove. Za česte proizvode postoje formule za skraćeno množenje: kvadrat zbira, kvadrat razlike i razlika kvadrata, koje treba prepoznavati i u oba smera. Deljenje polinoma izvodimo slično deljenju brojeva — delimo vodeći član, množimo, oduzimamo i ponavljamo postupak.",
      why: "Množenje i deljenje polinoma su osnovne algebrajske veštine bez kojih se ne mogu rešavati jednačine, rastavljati izrazi na činioce ni razumeti funkcije i njihove grafike.",
      uses: [
        "Sređivanje izraza u zadacima sa funkcijama i jednačinama",
        "Izračunavanje površine i zapremine složenih geometrijskih figura",
        "Računanje ostatka i nula polinoma u numeričkoj analizi",
      ],
      notes: [
        {
          title: "Polinom i njegov stepen",
          text: "Polinom je zbir monoma oblika aₙxⁿ + … + a₁x + a₀, gde su koeficijenti realni brojevi, a izložioci nenegativni celi brojevi. Stepen polinoma je najveći izložilac nepoznate x koji se pojavljuje sa koeficijentom različitim od nule.",
          formula: "P(x) = aₙxⁿ + aₙ₋₁xⁿ⁻¹ + … + a₁x + a₀ · aₙ ≠ 0",
        },
        {
          title: "Množenje polinoma",
          text: "Polinom se množi polinomom tako što svaki član prvog polinoma pomnožimo svakim članom drugog, primenjujući distributivnost, a zatim saberemo slične monome. Stepen proizvoda dva polinoma različita od nule jednak je zbiru njihovih stepena.",
          formula: "(a + b)(c + d) = ac + ad + bc + bd",
        },
        {
          title: "Formule za skraćeno množenje",
          text: "Kvadrat zbira i kvadrat razlike imaju po tri člana — kvadrate oba sabirka i dvostruki proizvod. Razlika kvadrata ima samo dva člana i najkorisnija je pri rastavljanju na činioce.",
          formula: "(a ± b)² = a² ± 2ab + b² · (a + b)(a − b) = a² − b²",
        },
        {
          title: "Deljenje polinoma monomom",
          text: "Polinom delimo monomom tako što svaki član polinoma podelimo tim monomom, uz uslov da monom nije nula-polinom. Svaki član se deli posebno po pravilu za stepene iste osnove.",
          formula: "(6x³ − 4x² + 2x) : 2x = 3x² − 2x + 1",
        },
        {
          title: "Deljenje polinoma polinomom",
          text: "Pri deljenju polinoma P stepena većeg ili jednakog od stepena delioca D, deljenik se piše po opadajućim stepenima. Delimo vodeći član deljenika vodećim članom delioca, dobijeni monom množimo deliocem i oduzmemo od deljenika, pa postupak ponavljamo dok stepen ostatka ne postane manji od stepena delioca.",
          formula: "P = D · Q + R, stepen(R) < stepen(D)",
        },
      ],
      examples: [
        {
          problem: "Pomnoži polinome (2x − 3)(x² + 4x − 1).",
          steps: [
            { work: "2x · (x² + 4x − 1) = 2x³ + 8x² − 2x.", note: "Pomnoži prvi član sa svakim članom druge zagrade." },
            { work: "(−3) · (x² + 4x − 1) = −3x² − 12x + 3.", note: "Pazi na znake." },
            { work: "2x³ + (8 − 3)x² + (−2 − 12)x + 3 = 2x³ + 5x² − 14x + 3.", note: "Saberi slične monome." },
          ],
          answer: "2x³ + 5x² − 14x + 3",
        },
        {
          problem: "Izračunaj (3x − 2)² − (x + 4)(x − 4).",
          steps: [
            { work: "(3x − 2)² = 9x² − 12x + 4.", note: "Kvadrat razlike: (3x)² − 2 · 3x · 2 + 2²." },
            { work: "(x + 4)(x − 4) = x² − 16.", note: "Razlika kvadrata." },
            { work: "9x² − 12x + 4 − (x² − 16) = 8x² − 12x + 20.", note: "Oduzmi ceo drugi izraz, menjajući znake." },
          ],
          answer: "8x² − 12x + 20",
        },
        {
          problem: "Podeli polinom (2x³ − 3x² − 5x + 6) polinomom (x − 2).",
          steps: [
            { work: "2x³ : x = 2x²; (2x²)(x − 2) = 2x³ − 4x²; oduzimanjem ostaje x² − 5x + 6.", note: "Prvi korak deljenja." },
            { work: "x² : x = x; x(x − 2) = x² − 2x; oduzimanjem ostaje −3x + 6.", note: "Drugi korak deljenja." },
            { work: "−3x : x = −3; (−3)(x − 2) = −3x + 6; ostatak je 0.", note: "Treći korak, deljenje je završeno." },
            { work: "Količnik je 2x² + x − 3.", note: "Provera: (x − 2)(2x² + x − 3) = 2x³ − 3x² − 5x + 6." },
          ],
          answer: "2x² + x − 3 (ostatak 0)",
        },
      ],
      watchOut: [
        "(a + b)² nije a² + b²: nedostaje dvostruki proizvod 2ab, pa je (x + 3)² = x² + 6x + 9.",
        "Kod razlike kvadrata nema dvostrukog proizvoda: (x − 5)(x + 5) = x² − 25, a ne x² − 10x + 25.",
        "Pri oduzimanju proizvoda u zagradi menjaju se znakovi svih članova: (3x − 2)² − (x² − 16) = 9x² − 12x + 4 − x² + 16.",
      ],
      keyPoints: [
        "Polinome množimo član po član i sređujemo slične monome.",
        "(a ± b)² = a² ± 2ab + b²; (a + b)(a − b) = a² − b².",
        "Monom deli polinom član po član.",
        "Deljenje polinoma: P = D · Q + R, stepen(R) < stepen(D).",
      ],
      quiz: [
        {
          prompt: "Koliko je (x + 5)²?",
          answer: "x² + 10x + 25",
          options: ["x² + 25", "x² + 10x + 25", "x² + 5x + 25", "x² − 10x + 25"],
          explanation: "Kvadrat zbira: x² + 2 · x · 5 + 5² = x² + 10x + 25.",
          steps: ["Primeni (a + b)² = a² + 2ab + b² sa a = x i b = 5.", "x² + 2 · x · 5 + 25 = x² + 10x + 25."],
        },
        {
          prompt: "Proizvod (2x − 3)(2x + 3) jednak je:",
          answer: "4x² − 9",
          options: ["4x² + 9", "4x² − 12x + 9", "4x² − 9", "2x² − 9"],
          explanation: "Razlika kvadrata: (2x)² − 3² = 4x² − 9.",
          steps: ["Prepoznaj (a − b)(a + b) = a² − b² sa a = 2x i b = 3.", "Izračunaj (2x)² − 3² = 4x² − 9."],
        },
        {
          prompt: "Izračunaj vrednost izraza (x − 2)² − (x − 3)(x + 3) za x = 1.",
          answer: "9",
          kind: "integer",
          explanation: "Izraz se uprošćava na −4x + 13, pa je za x = 1 vrednost −4 + 13 = 9.",
          steps: ["Uprosti: (x − 2)² = x² − 4x + 4, a (x − 3)(x + 3) = x² − 9.", "Razlika je −4x + 13; za x = 1 dobijamo −4 + 13 = 9."],
        },
        {
          prompt: "Koliki je stepen proizvoda polinoma (x⁴ + 2x) i (x³ − x + 7)?",
          answer: "7",
          options: ["12", "8", "6", "7"],
          explanation: "Stepen proizvoda je zbir stepena činilaca: 4 + 3 = 7, jer su vodeći članovi različiti od nule.",
          steps: ["Vodeći član prvog polinoma je x⁴, a drugog x³.", "Proizvod vodećih članova je x⁷, pa je stepen 7."],
        },
        {
          prompt: "Podeli polinom 12x⁴ − 8x³ + 4x² monomom 4x². Koliko je vrednost dobijenog količnika za x = 2?",
          answer: "9",
          kind: "integer",
          explanation: "Količnik je 3x² − 2x + 1; za x = 2 vrednost je 3 · 4 − 2 · 2 + 1 = 12 − 4 + 1 = 9.",
          steps: ["Podeli član po član: 12x⁴ : 4x² = 3x², −8x³ : 4x² = −2x, 4x² : 4x² = 1.", "Količnik je 3x² − 2x + 1; za x = 2 dobijamo 12 − 4 + 1 = 9."],
        },
      ],
    },
    {
      slug: "bezuova-teorema-i-hornerova-sema",
      unitId: "s1-polonomi",
      title: "Bezuova teorema i Hornerova šema",
      summary: "Naučićeš Bezuovu teoremu o ostatku deljenja polinoma i Hornerovu šemu za brzo izračunavanje vrednosti i deljenje polinoma.",
      plainTalk:
        "Bezuova teorema kaže da je ostatak deljenja polinoma P(x) polinomom (x − a) upravo jednak vrednosti P(a). To je izuzetno korisno: umesto dugog deljenja samo zameniš x = a i dobiješ ostatak, a ako je P(a) = 0, onda je (x − a) činilac polinoma. Hornerova šema je praktičan raspored brojeva koji isti posao obavlja još brže — daje i količnik i ostatak, a ujedno smanjuje mogućnost greške u računu.",
      why: "Bezuova teorema i Hornerova šema ubrzavaju ispitivanje nula polinoma i deljenje, što je ključno za rastavljanje na činioce, rešavanje jednačina višeg stepena i numeričko izračunavanje vrednosti polinoma.",
      uses: [
        "Brzo proveravanje da li je broj nula polinoma",
        "Računanje vrednosti polinoma sa malo operacija u programima",
        "Deljenje polinoma i smanjenje stepena jednačine",
      ],
      notes: [
        {
          title: "Bezuova teorema",
          text: "Ostatak pri deljenju polinoma P(x) polinomom oblika x − a jednak je vrednosti P(a). Ako je P(a) = 0, tada je x − a činilac polinoma P(x), odnosno a je nula polinoma.",
          formula: "P(x) = (x − a)Q(x) + P(a) · P(a) = 0 ⇔ (x − a) | P(x)",
        },
        {
          title: "Hornerova šema",
          text: "Hornerova šema je postupak u kome koeficijente polinoma poređane po opadajućim stepenima prepišemo, a prvi koeficijent spustimo dole i zatim svaki sledeći množimo sa a i dodajemo odgovarajući koeficijent. Poslednji broj u donjem redu je P(a), tj. ostatak, a prethodni brojevi su koeficijenti količnika.",
          formula: "P(x) = 2x³ − 3x² − 5x + 6, a = 2 → donji red: 2, 1, −3, 0",
        },
        {
          title: "Nepotpuni polinom",
          text: "Ako polinomu nedostaje neki stepen, u Hornerovoj šemi i pri deljenju obavezno upisujemo nulu na to mesto. Na primer, u polinomu x³ − 2x + 1 nedostaje član sa x², pa je niz koeficijenata 1, 0, −2, 1.",
          formula: "x³ − 2x + 1 → koeficijenti: 1, 0, −2, 1",
        },
        {
          title: "Deljenje polinomom x − a",
          text: "Kada je ostatak P(a) jednak nuli, količnik iz Hornerove šeme deli polinom bez ostatka, pa važi P(x) = (x − a)Q(x). Ako ostatak nije nula, važi P(x) = (x − a)Q(x) + P(a).",
          formula: "P(x) = (x − a)Q(x) + r, Q(x) = bₙ₋₁xⁿ⁻¹ + … + b₀",
        },
        {
          title: "Primena na jednačine",
          text: "Za jednačinu P(x) = 0, svaki broj a za koji je P(a) = 0 je rešenje, a deljenjem sa x − a snižavamo stepen jednačine. Kandidati za racionalne nule celobrojnih polinoma sa vodećim koeficijentom 1 su delitelji slobodnog člana.",
          formula: "P(a) = 0 ⇒ P(x) = (x − a)Q(x) ⇒ P(x) = 0 ⇔ x = a ∨ Q(x) = 0",
        },
      ],
      examples: [
        {
          problem: "Bez deljenja odredi ostatak deljenja polinoma P(x) = x³ − 4x² + 5x − 2 polinomom x − 1.",
          steps: [
            { work: "Po Bezuovoj teoremi ostatak je P(1).", note: "Delilac je x − 1, pa je a = 1." },
            { work: "P(1) = 1³ − 4 · 1² + 5 · 1 − 2 = 1 − 4 + 5 − 2 = 0.", note: "Uvrsti x = 1." },
            { work: "Ostatak je 0, pa je x − 1 činilac polinoma.", note: "P(1) = 0 povlači deljivost sa x − 1." },
          ],
          answer: "Ostatak 0, pa je x − 1 činilac polinoma P(x).",
        },
        {
          problem: "Pomoću Hornerove šeme podeli P(x) = x³ + 2x² − 5x − 6 polinomom x − 2 i odredi količnik i ostatak.",
          steps: [
            { work: "Koeficijenti su 1, 2, −5, −6, a a = 2.", note: "Svi stepeni su prisutni, nema nula." },
            { work: "Spusti 1; zatim 1 · 2 + 2 = 4; 4 · 2 + (−5) = 3; 3 · 2 + (−6) = 0.", note: "Množi sa 2 i dodaj sledeći koeficijent." },
            { work: "Donji red je 1, 4, 3, 0, pa je količnik x² + 4x + 3, a ostatak 0.", note: "Poslednji broj je ostatak, prethodni su koeficijenti količnika." },
          ],
          answer: "Količnik x² + 4x + 3, ostatak 0",
        },
        {
          problem: "Reši jednačinu x³ + 2x² − 5x − 6 = 0 ako znaš da je x = 2 nula polinoma.",
          steps: [
            { work: "Po Hornerovoj šemi sa a = 2 koeficijenti 1, 2, −5, −6 daju donji red 1, 4, 3, 0.", note: "Isti račun kao u prethodnom primeru." },
            { work: "Zato je x³ + 2x² − 5x − 6 = (x − 2)(x² + 4x + 3).", note: "Bezuova teorema i količnik." },
            { work: "x² + 4x + 3 = (x + 1)(x + 3) = 0 ⇒ x = −1 ili x = −3.", note: "Reši kvadratnu jednačinu." },
            { work: "Sva rešenja su x = 2, x = −1 i x = −3.", note: "Provera: (−1)² + 4(−1) + 3 = 0 i (−3)² + 4(−3) + 3 = 0." },
          ],
          answer: "x ∈ {−3, −1, 2}",
        },
      ],
      watchOut: [
        "U Hornerovoj šemi ne smeš preskočiti član koji nedostaje: za x³ − 2x + 1 koeficijenti su 1, 0, −2, 1, a ne 1, −2, 1.",
        "Bezuova teorema daje ostatak deljenja polinomom x − a, a ne količnik: za količnik koristi Hornerovu šemu ili deljenje.",
        "P(a) = 0 znači da je x − a činilac polinoma P(x), pa se pri deljenju sa x − a znak u deliocu ne sme pobrkati: za a = −1 delilac je x + 1.",
      ],
      keyPoints: [
        "Ostatak deljenja P(x) polinomom x − a je P(a).",
        "P(a) = 0 ⇔ (x − a) je činilac polinoma P(x).",
        "Hornerova šema daje količnik i ostatak, uz nule za članove koji nedostaju.",
        "Deljenjem se stepen polinoma smanjuje za 1 i olakšava rešavanje jednačine.",
      ],
      quiz: [
        {
          prompt: "Neka je P(x) = x³ − 2x² + 3x − 5. Koliko je P(2)?",
          answer: "1",
          kind: "integer",
          explanation: "P(2) = 2³ − 2 · 2² + 3 · 2 − 5 = 8 − 8 + 6 − 5 = 1.",
          steps: ["Uvrsti x = 2: 8 − 2 · 4 + 6 − 5.", "Izračunaj: 8 − 8 + 6 − 5 = 1."],
        },
        {
          prompt: "Koliki je ostatak deljenja polinoma P(x) = x⁴ + 3x² − 2 polinomom x + 1?",
          answer: "2",
          options: ["2", "0", "−2", "−4"],
          explanation: "Ostatak je P(−1) = (−1)⁴ + 3(−1)² − 2 = 1 + 3 − 2 = 2.",
          steps: ["Polinom x + 1 je oblika x − a sa a = −1.", "P(−1) = 1 + 3 · 1 − 2 = 2."],
        },
        {
          prompt: "Pomoću Hornerove šeme podeli P(x) = 2x³ + x² − 5x + 2 polinomom x − 1. Koliki je količnik?",
          answer: "2x² + 3x − 2",
          options: ["2x² − x − 4", "2x² + 3x − 2", "2x² + 3x + 2", "x² + 3x − 2"],
          explanation: "Horner sa a = 1: donji red 2, 3, −2, 0, pa je količnik 2x² + 3x − 2, a ostatak 0.",
          steps: ["Koeficijenti 2, 1, −5, 2; spusti 2, zatim 2 · 1 + 1 = 3, 3 · 1 − 5 = −2, −2 · 1 + 2 = 0.", "Poslednji broj je ostatak 0, a prethodni daju količnik 2x² + 3x − 2."],
        },
        {
          prompt: "Za koje a je P(x) = x² + ax − 6 deljiv polinomom x − 2? Koliko je a?",
          answer: "1",
          kind: "integer",
          explanation: "Polinom je deljiv sa x − 2 ako je P(2) = 0: 4 + 2a − 6 = 0, pa je 2a = 2 i a = 1.",
          steps: ["Uslov deljivosti: P(2) = 0.", "4 + 2a − 6 = 0 ⇒ 2a = 2 ⇒ a = 1."],
        },
        {
          prompt: "Ako je P(3) = 0, koja tvrdnja je sigurno tačna?",
          answer: "x − 3 deli P(x)",
          options: ["x + 3 deli P(x)", "P(0) = 3", "x − 3 deli P(x)", "Ostatak deljenja sa x − 3 je 3"],
          explanation: "Po Bezuovoj teoremi P(3) = 0 znači da je ostatak deljenja sa x − 3 nula, pa x − 3 deli P(x).",
          steps: ["Ostatak deljenja sa x − 3 je P(3).", "Pošto je P(3) = 0, deljenje je bez ostatka, pa x − 3 deli P(x)."],
        },
      ],
    },
    {
      slug: "rastavljanje-polinoma-na-cinioce",
      unitId: "s1-polonomi",
      title: "Rastavljanje polinoma na činioce",
      summary: "Naučićeš da rastavljaš polinome izdvajanjem zajedničkog činioca, formulama, grupisanjem i korišćenjem nula polinoma.",
      plainTalk:
        "Rastavljanje na činioce znači zapisati polinom kao proizvod jednostavnijih polinoma, baš kao što broj 12 zapisujemo kao 3 · 4. Najpre uvek proveri da li svi članovi imaju zajednički činilac i izdvoj ga. Zatim traži prepoznatljive oblike: razliku kvadrata, kvadrat zbira ili razlike, zbir ili razliku kubova, ili pokušaj grupisanjem da napraviš zajedničke zagrade. Ako polinom ima poznatu nulu a, tada je x − a sigurno jedan od činilaca.",
      why: "Rastavljanje na činioce je glavni alat za rešavanje jednačina višeg stepena, određivanje znaka racionalnih izraza i uprošćavanje razlomaka sa polinomima.",
      uses: [
        "Rešavanje kvadratnih i jednačina višeg stepena",
        "Skraćivanje racionalnih izraza i određivanje domena",
        "Ispitivanje znaka funkcije i rešavanje nejednačina",
      ],
      notes: [
        {
          title: "Izdvajanje zajedničkog činioca",
          text: "Ako svi članovi polinoma imaju zajednički broj ili stepen iste nepoznate, izdvajamo ga ispred zagrade, a u zagradi ostaje količnik svakog člana tim činiocem. Ovo je uvek prvi korak u rastavljanju.",
          formula: "ab + ac = a(b + c) · 6x³ − 4x² = 2x²(3x − 2)",
        },
        {
          title: "Razlika kvadrata",
          text: "Razlika kvadrata rastavlja se kao proizvod zbira i razlike osnova. Obrazac važi za svaki izraz koji je razlika dva potpuna kvadrata, uključujući i stepene i brojeve.",
          formula: "a² − b² = (a − b)(a + b) · 9x² − 25 = (3x − 5)(3x + 5)",
        },
        {
          title: "Kvadrat trinoma",
          text: "Trinom oblika a² + 2ab + b² ili a² − 2ab + b² je potpun kvadrat, odnosno kvadrat zbira ili razlike. Prepoznajemo ga po tome što su prvi i treći član potpuni kvadrati, a srednji član je dvostruki proizvod njihovih osnova.",
          formula: "a² ± 2ab + b² = (a ± b)² · x² + 6x + 9 = (x + 3)²",
        },
        {
          title: "Grupisanje",
          text: "Kod polinoma sa četiri člana često pomaže grupisanje: članove podelimo u dve grupe, iz svake izdvojimo zajednički činilac, a zatim izdvojimo zajedničku zagradu koja se pojavljuje u obe grupe.",
          formula: "ax + ay + bx + by = a(x + y) + b(x + y) = (x + y)(a + b)",
        },
        {
          title: "Kubovi i nule",
          text: "Zbir i razlika kubova rastavljaju se po poznatim obrascima. Takođe, ako je a nula polinoma P(x), tada Bezuova teorema garantuje činilac x − a, pa deljenjem ili Hornerovom šemom dobijamo ostatak rastavljanja.",
          formula: "a³ ± b³ = (a ± b)(a² ∓ ab + b²) · P(a) = 0 ⇒ (x − a) | P(x)",
        },
      ],
      examples: [
        {
          problem: "Rastavi na činioce 2x³ − 18x.",
          steps: [
            { work: "Izvuci zajednički činilac 2x: 2x(x² − 9).", note: "Oba člana sadrže 2x." },
            { work: "x² − 9 = (x − 3)(x + 3).", note: "Razlika kvadrata." },
            { work: "2x³ − 18x = 2x(x − 3)(x + 3).", note: "Potpuno rastavljen oblik." },
          ],
          answer: "2x(x − 3)(x + 3)",
        },
        {
          problem: "Rastavi na činioce x³ + 2x² − 9x − 18.",
          steps: [
            { work: "Grupisanje: (x³ + 2x²) − (9x + 18) = x²(x + 2) − 9(x + 2).", note: "Izvuci zajednički činilac iz svake grupe." },
            { work: "Izvuci zajedničku zagradu: (x + 2)(x² − 9).", note: "Obe grupe sadrže x + 2." },
            { work: "(x + 2)(x − 3)(x + 3).", note: "Rastavi razliku kvadrata." },
          ],
          answer: "(x + 2)(x − 3)(x + 3)",
        },
        {
          problem: "Rastavi na činioce x⁴ − 16.",
          steps: [
            { work: "Razlika kvadrata: x⁴ − 16 = (x² − 4)(x² + 4).", note: "x⁴ = (x²)² i 16 = 4²." },
            { work: "x² − 4 = (x − 2)(x + 2).", note: "Još jedna razlika kvadrata." },
            { work: "x² + 4 se ne rastavlja nad realnim brojevima.", note: "Nema realnih nula (x² = −4)." },
            { work: "Konačno: (x − 2)(x + 2)(x² + 4).", note: "Proizvod je potpuno rastavljen." },
          ],
          answer: "(x − 2)(x + 2)(x² + 4)",
        },
        {
          problem: "Rastavi na činioce x³ − 6x² + 11x − 6.",
          steps: [
            { work: "Probaj delitelje slobodnog člana: P(1) = 1 − 6 + 11 − 6 = 0, pa je x − 1 činilac.", note: "Bezuova teorema." },
            { work: "Hornerovom šemom sa a = 1 koeficijenti 1, −6, 11, −6 daju količnik x² − 5x + 6.", note: "Donji red: 1, −5, 6, 0." },
            { work: "x² − 5x + 6 = (x − 2)(x − 3).", note: "Zbir je 5, proizvod 6." },
            { work: "(x − 1)(x − 2)(x − 3).", note: "Provera: P(2) = P(3) = 0." },
          ],
          answer: "(x − 1)(x − 2)(x − 3)",
        },
      ],
      watchOut: [
        "Rastavljanje nije potpuno dok god se neki činilac može dalje rastaviti: x⁴ − 1 = (x² − 1)(x² + 1) = (x − 1)(x + 1)(x² + 1).",
        "x² + 4 se ne može rastaviti kao (x + 2)²: (x + 2)² = x² + 4x + 4, a ne x² + 4.",
        "Kod grupisanja pazi na znak ispred zagrade: −(9x + 18) = −9(x + 2), a ne −9(x − 2).",
      ],
      keyPoints: [
        "Prvi korak: izdvoj zajednički činilac.",
        "Obrasci: a² − b² = (a − b)(a + b), a² ± 2ab + b² = (a ± b)².",
        "Grupisanjem se izdvaja zajednička zagrada.",
        "Ako je P(a) = 0, tada je x − a činilac polinoma.",
      ],
      quiz: [
        {
          prompt: "Rastavljeno na činioce, x² − 7x iznosi:",
          answer: "x(x − 7)",
          options: ["x(x + 7)", "(x − 7)²", "x²(1 − 7)", "x(x − 7)"],
          explanation: "Zajednički činilac je x, pa je x² − 7x = x(x − 7).",
          steps: ["Prepoznaj zajednički činilac x u oba člana.", "Izdvoji ga: x² − 7x = x(x − 7)."],
        },
        {
          prompt: "Koji je potpuno rastavljen oblik izraza x² − 16?",
          answer: "(x − 4)(x + 4)",
          options: ["(x − 4)(x + 4)", "(x − 4)²", "(x + 4)²", "(x − 16)(x + 1)"],
          explanation: "Razlika kvadrata: x² − 16 = x² − 4² = (x − 4)(x + 4).",
          steps: ["Prepoznaj razliku kvadrata a² − b² sa a = x i b = 4.", "Zapiši (x − 4)(x + 4) — to je potpuno rastavljen oblik."],
        },
        {
          prompt: "Polinom x² + kx + 12 rastavlja se kao (x + 3)(x + 4). Koliko je k?",
          answer: "7",
          kind: "integer",
          explanation: "(x + 3)(x + 4) = x² + 7x + 12, pa je k = 7.",
          steps: ["Pomnoži zagrade: x² + 4x + 3x + 12 = x² + 7x + 12.", "Uporedi sa x² + kx + 12: k = 7."],
        },
        {
          prompt: "Polinom P(x) = x³ − 3x² − 4x + 12 ima nulu x = 3. Koliki je zbir svih nula ovog polinoma?",
          answer: "3",
          kind: "integer",
          explanation: "P(x) = (x − 3)(x² − 4) = (x − 3)(x − 2)(x + 2), pa su nule 3, 2 i −2, a njihov zbir je 3.",
          steps: ["Podeli P(x) sa x − 3 (npr. Hornerovom šemom): količnik je x² − 4.", "Rastavi x² − 4 = (x − 2)(x + 2), pa su nule 3, 2 i −2.", "Zbir nula: 3 + 2 + (−2) = 3."],
        },
        {
          prompt: "Rastavljanje izraza x³ + 2x² − x − 2 na činioce je:",
          answer: "(x + 2)(x − 1)(x + 1)",
          options: ["(x − 2)(x − 1)(x + 1)", "(x + 2)(x − 1)(x + 1)", "(x + 2)(x + 1)²", "(x + 2)(x² + 1)"],
          explanation: "Grupisanjem: x²(x + 2) − (x + 2) = (x + 2)(x² − 1) = (x + 2)(x − 1)(x + 1).",
          steps: ["Grupiši: (x³ + 2x²) − (x + 2) = x²(x + 2) − (x + 2).", "Izvuci x + 2: (x + 2)(x² − 1), a zatim x² − 1 = (x − 1)(x + 1)."],
        },
      ],
    },
    {
      slug: "racionalni-izrazi-i-njihov-domen",
      unitId: "s1-polonomi",
      title: "Racionalni izrazi i njihov domen",
      summary: "Naučićeš šta je racionalni izraz, kako se određuje njegov domen i kada se dva racionalna izraza mogu skratiti.",
      plainTalk:
        "Racionalni izraz je razlomak čiji su brojilac i imenilac polinomi, na primer [[x + 1/x − 3]]. Kao ni kod brojevnih razlomaka, imenilac ne sme biti nula, pa pre svega određujemo domen — skup svih vrednosti nepoznate za koje izraz ima smisla. Kada imenilac rastavimo na činioce, lako vidimo koje vrednosti treba isključiti. Skraćivanjem zajedničkih činilaca izraz uprošćavamo, ali domen se pritom ne menja.",
      why: "Racionalni izrazi opisuju odnose veličina u fizici, ekonomiji i tehnici, a tačno određivanje domena i skraćivanje neophodni su za rešavanje racionalnih jednačina i ispitivanje funkcija.",
      uses: [
        "Određivanje domena funkcija sa razlomkom",
        "Računanje otpornosti i drugih odnosa u elektrotehnici",
        "Uprošćavanje algebrajskih izraza pre rešavanja jednačina",
      ],
      notes: [
        {
          title: "Racionalni izraz",
          text: "Racionalni izraz je količnik dva polinoma P(x) i Q(x), zapisan kao P(x)/Q(x), pri čemu imenilac Q(x) nije nula-polinom. Brojilac i imenilac mogu biti monomi, binomi ili složeniji polinomi.",
          formula: "[[P(x)/Q(x)]], Q(x) ≠ 0",
        },
        {
          title: "Domen racionalnog izraza",
          text: "Domen racionalnog izraza je skup svih realnih brojeva x za koje je imenilac različit od nule. Da bismo ga odredili, rešavamo uslov Q(x) ≠ 0, odnosno izbacujemo iz skupa ℝ sve nule imenioca.",
          formula: "D = {x ∈ ℝ | Q(x) ≠ 0}",
        },
        {
          title: "Skraćivanje razlomaka",
          text: "Racionalni izraz skraćujemo tako što brojilac i imenilac najpre rastavimo na činioce, a zatim podelimo zajedničkim činiocem različitim od nule. Skraćivanje važi samo za vrednosti x iz domena, pa se domen prvobitnog izraza čuva.",
          formula: "[[A · C/B · C]] = [[A/B]] za C ≠ 0",
        },
        {
          title: "Proširivanje razlomaka",
          text: "Razlomak proširujemo množenjem brojioca i imenioca istim izrazom različitim od nule. To koristimo da razlomke dovedemo na zajednički imenilac pri sabiranju i oduzimanju.",
          formula: "[[A/B]] = [[A · C/B · C]] (C ≠ 0)",
        },
        {
          title: "Zabranjene vrednosti",
          text: "Vrednosti nepoznate za koje je imenilac jednak nuli nazivamo zabranjenim ili nedozvoljenim vrednostima. Čak i ako se posle skraćivanja činilac sa tom vrednošću izgubi iz imenioca, ta vrednost ostaje isključena iz domena polaznog izraza.",
          formula: "Q(a) = 0 ⇒ a ∉ D, bez obzira na skraćivanje",
        },
      ],
      examples: [
        {
          problem: "Odredi domen racionalnog izraza [[x + 2/x² − 9]].",
          steps: [
            { work: "Imenilac ne sme biti nula: x² − 9 ≠ 0.", note: "Uslov za domen." },
            { work: "(x − 3)(x + 3) ≠ 0 ⇒ x ≠ 3 i x ≠ −3.", note: "Rastavi razliku kvadrata." },
            { work: "Domen je ℝ \\ {−3, 3}.", note: "Svi realni brojevi osim −3 i 3." },
          ],
          answer: "D = ℝ \\ {−3, 3}",
        },
        {
          problem: "Skrati racionalni izraz [[x² − 4x + 4/x² − 4]] i odredi domen.",
          steps: [
            { work: "x² − 4x + 4 = (x − 2)².", note: "Potpun kvadrat u brojiocu." },
            { work: "x² − 4 = (x − 2)(x + 2).", note: "Razlika kvadrata u imeniocu." },
            { work: "Domen: x ≠ 2 i x ≠ −2.", note: "Imenilac (x − 2)(x + 2) ≠ 0." },
            { work: "Skraćivanjem činioca (x − 2) dobijamo [[x − 2/x + 2]] za x ≠ ±2.", note: "Domen se ne menja skraćivanjem." },
          ],
          answer: "[[x − 2/x + 2]], D = ℝ \\ {−2, 2}",
        },
        {
          problem: "Odredi domen izraza [[√(x + 3)/x − 1]].",
          steps: [
            { work: "Koren zahteva nenegativan argument: x + 3 ≥ 0 ⇒ x ≥ −3.", note: "Uslov iz brojioca." },
            { work: "Imenilac ne sme biti nula: x − 1 ≠ 0 ⇒ x ≠ 1.", note: "Uslov iz imenioca." },
            { work: "Presek uslova je [−3, ∞) bez broja 1: [−3, 1) ∪ (1, ∞).", note: "Spoji oba uslova." },
          ],
          answer: "D = [−3, 1) ∪ (1, ∞)",
        },
      ],
      watchOut: [
        "Domen se određuje pre skraćivanja: izraz (x² − 4)/(x − 2) jednak je x + 2 samo za x ≠ 2, jer je za x = 2 polazni izraz nedefinisan.",
        "Imenilac se izjednačava sa nulom da bi se te vrednosti isključile — domen nije skup rešenja jednačine Q(x) = 0, već njegov komplement u skupu ℝ.",
        "Kod izraza sa korenom u brojiocu uslov x ≥ −3 ne sme se zaboraviti, iako koren nije u imeniocu.",
      ],
      keyPoints: [
        "Racionalni izraz je količnik dva polinoma.",
        "Domen: svi realni x za koje imenilac nije nula.",
        "Skraćivanje: rastavi na činioce i podeli zajedničkim činiocem.",
        "Skraćivanjem se domen polaznog izraza ne menja.",
      ],
      quiz: [
        {
          prompt: "Za koje vrednosti x je izraz [[5/x − 4]] definisan?",
          answer: "x ≠ 4",
          options: ["x ≠ −4", "x ≠ 0", "x ≠ 4", "x ≠ 5"],
          explanation: "Imenilac x − 4 mora biti različit od nule, pa je x ≠ 4.",
          steps: ["Postavi uslov: x − 4 ≠ 0.", "Dobijamo x ≠ 4, pa je domen ℝ \\ {4}."],
        },
        {
          prompt: "Domen izraza [[x + 1/x² − 1]] je:",
          answer: "ℝ \\ {−1, 1}",
          options: ["ℝ \\ {1}", "ℝ \\ {−1}", "ℝ", "ℝ \\ {−1, 1}"],
          explanation: "Imenilac x² − 1 = (x − 1)(x + 1) je nula za x = 1 i x = −1, pa su te dve vrednosti isključene.",
          steps: ["Postavi x² − 1 ≠ 0.", "(x − 1)(x + 1) ≠ 0 ⇒ x ≠ 1 i x ≠ −1."],
        },
        {
          prompt: "Skrati izraz [[x² − 9/x + 3]] i izračunaj njegovu vrednost za x = 4.",
          answer: "1",
          kind: "integer",
          explanation: "x² − 9 = (x − 3)(x + 3), pa je izraz za x ≠ −3 jednak x − 3; za x = 4 vrednost je 1.",
          steps: ["Rastavi brojilac: x² − 9 = (x − 3)(x + 3).", "Skrati sa x + 3 (x ≠ −3): dobijamo x − 3.", "Za x = 4: 4 − 3 = 1."],
        },
        {
          prompt: "Koliko realnih brojeva NE pripada domenu izraza [[2x + 1/x² − 5x + 6]]?",
          answer: "2",
          kind: "integer",
          explanation: "Imenilac x² − 5x + 6 = (x − 2)(x − 3) jednak je nuli za x = 2 i x = 3, pa dve vrednosti nisu u domenu.",
          steps: ["Rastavi imenilac: x² − 5x + 6 = (x − 2)(x − 3).", "Imenilac je nula za x = 2 i x = 3, pa su to dve zabranjene vrednosti."],
        },
        {
          prompt: "Izraz [[x² − 4/x − 2]] jednak je x + 2 za:",
          answer: "svako x ≠ 2",
          options: ["svako x ≠ 2", "svako realno x", "svako x ≠ −2", "svako x ≠ 0"],
          explanation: "Imenilac x − 2 je nula za x = 2, pa polazni izraz postoji samo za x ≠ 2; tada važi (x² − 4)/(x − 2) = x + 2.",
          steps: ["Uslov domena: x − 2 ≠ 0, dakle x ≠ 2.", "Za x ≠ 2 skraćivanjem dobijamo x + 2."],
        },
      ],
    },
    {
      slug: "slozeni-racionalni-izrazi",
      unitId: "s1-polonomi",
      title: "Složeni racionalni izrazi",
      summary: "Naučićeš da sabiraš, oduzimaš, množiš i deliš racionalne izraze i da uprošćavaš složene razlomke uz tačno određivanje domena.",
      plainTalk:
        "Složeni racionalni izrazi su razlomci čiji su brojilac ili imenilac i sami razlomci, ili izrazi sa više razlomaka. Sa njima radimo kao sa običnim razlomcima: sabiranje i oduzimanje zahtevaju zajednički imenilac, množenje ide brojilac puta brojilac i imenilac puta imenilac, a deljenje je množenje recipročnom vrednošću. Pre svake operacije korisno je rastaviti sve polinome na činioce, jer se tako odmah vide zajednički činioci i skraćivanja, ali i zabranjene vrednosti.",
      why: "Složeni racionalni izrazi se pojavljuju u fizici, elektrotehnici i ekonomiji kada se kombinuje više odnosa veličina, a njihovo uprošćavanje je neizbežno u računu sa funkcijama i granicama.",
      uses: [
        "Uprošćavanje izraza sa paralelnim i rednim otpornicima",
        "Računanje složenih odnosa u finansijama i statistici",
        "Priprema izraza za izračunavanje granica i izvoda",
      ],
      notes: [
        {
          title: "Sabiranje i oduzimanje",
          text: "Racionalne izraze sabiramo i oduzimamo tako što ih proširimo na zajednički imenilac, a zatim saberemo ili oduzmemo brojioce. Zajednički imenilac najlakše dobijamo rastavljanjem imenilaca na činioce.",
          formula: "[[a/b]] ± [[c/d]] = [[ad ± bc/bd]]",
        },
        {
          title: "Množenje i deljenje",
          text: "Razlomke množimo brojilac sa brojiocem i imenilac sa imeniocem, a delimo tako što prvi razlomak pomnožimo recipročnom vrednošću drugog. Pre množenja treba skratiti sve zajedničke činioce brojioca i imenioca.",
          formula: "[[a/b]] · [[c/d]] = [[ac/bd]] · [[a/b]] : [[c/d]] = [[ad/bc]] (c ≠ 0)",
        },
        {
          title: "Složeni razlomak",
          text: "Složeni razlomak je količnik dva razlomka. Najsigurnije ga je zapisati kao deljenje, pa podeliti množenjem recipročnom vrednošću delioca; glavna razlomna crta određuje šta je brojilac, a šta imenilac.",
          formula: "[[a/b]] : [[c/d]] = [[ad/bc]] (c ≠ 0)",
        },
        {
          title: "Domen složenog izraza",
          text: "Domen složenog izraza određuje se iz polaznog zapisa: nijedan imenilac koji se u njemu pojavljuje ne sme biti nula, a kod deljenja ni delilac ne sme biti nula. Tek kada zapamtimo sve zabranjene vrednosti možemo skraćivati i uprošćavati.",
          formula: "svi imenioci ≠ 0 i delilac ≠ 0",
        },
        {
          title: "Postupak uprošćavanja",
          text: "Pouzdan redosled rada je: rastavi sve polinome na činioce, zapiši uslove domena, izvedi operacije po prioritetu (zagrade, množenje i deljenje, pa sabiranje i oduzimanje) i na kraju skrati zajedničke činioce.",
          formula: "činioci → domen → operacije → skraćivanje",
        },
      ],
      examples: [
        {
          problem: "Uprosti izraz [[x² − 1/x² + 2x + 1]] · [[x + 1/x − 1]].",
          steps: [
            { work: "x² − 1 = (x − 1)(x + 1), a x² + 2x + 1 = (x + 1)², pa je prvi razlomak [[x − 1/x + 1]] za x ≠ −1.", note: "Rastavi na činioce i skrati x + 1." },
            { work: "Pomnoži: [[(x − 1)(x + 1)/(x + 1)(x − 1)]].", note: "Brojilac puta brojilac, imenilac puta imenilac." },
            { work: "Skrati sve činioce: rezultat je 1, za x ≠ ±1.", note: "Uslovi: x ≠ −1 i x ≠ 1." },
          ],
          answer: "1 (za x ≠ −1 i x ≠ 1)",
        },
        {
          problem: "Uprosti izraz [[1/x − 1]] − [[2/x² − 1]].",
          steps: [
            { work: "x² − 1 = (x − 1)(x + 1).", note: "Rastavi imenilac drugog razlomka." },
            { work: "Zajednički imenilac je (x − 1)(x + 1), pa je [[1/x − 1]] = [[x + 1/x² − 1]].", note: "Proširi prvi razlomak sa x + 1." },
            { work: "[[x + 1 − 2/x² − 1]] = [[x − 1/(x − 1)(x + 1)]].", note: "Oduzmi brojioce i rastavi imenilac." },
            { work: "Skrati x − 1: rezultat je [[1/x + 1]], za x ≠ −1 i x ≠ 1.", note: "Domen se ne menja." },
          ],
          answer: "[[1/x + 1]] (za x ≠ −1 i x ≠ 1)",
        },
        {
          problem: "Uprosti izraz ([[1/a]] + [[1/b]]) : ([[1/a]] − [[1/b]]) za a ≠ 0, b ≠ 0 i a ≠ b.",
          steps: [
            { work: "[[1/a]] + [[1/b]] = [[a + b/ab]], a [[1/a]] − [[1/b]] = [[b − a/ab]].", note: "Zajednički imenilac je ab." },
            { work: "[[a + b/ab]] : [[b − a/ab]] = [[a + b/ab]] · [[ab/b − a]].", note: "Deljenje je množenje recipročnom vrednošću." },
            { work: "Skrati ab: rezultat je [[a + b/b − a]], za a ≠ 0, b ≠ 0 i a ≠ b.", note: "Uslov a ≠ b obezbeđuje da delilac nije nula." },
          ],
          answer: "[[a + b/b − a]] (za a ≠ 0, b ≠ 0, a ≠ b)",
        },
      ],
      watchOut: [
        "Kod sabiranja razlomaka ne sabiraju se imenioci: 1/x + 1/y = (x + y)/(xy), a ne 1/(x + y).",
        "Kod deljenja razlomaka množimo recipročnom vrednošću delioca i pazimo na redosled: (a/b) : (c/d) = ad/(bc), a ne bc/(ad).",
        "Skraćuju se samo činioci, nikada sabirci: (x + 2)/2 ≠ x, jer se brojilac ne može skratiti sa 2 ako nije ceo proizvod.",
      ],
      keyPoints: [
        "Sabiranje i oduzimanje: zajednički imenilac, pa saberi ili oduzmi brojioce.",
        "(a/b) · (c/d) = ac/(bd); (a/b) : (c/d) = ad/(bc).",
        "Pre rada rastavi na činioce i zapiši zabranjene vrednosti.",
        "Skraćuju se samo zajednički činioci, ne sabirci.",
      ],
      quiz: [
        {
          prompt: "Koliko je [[1/x]] + [[1/y]] za x, y ≠ 0?",
          answer: "[[x + y/xy]]",
          options: ["[[2/x + y]]", "[[x + y/xy]]", "[[1/xy]]", "[[x + y/2xy]]"],
          explanation: "Zajednički imenilac je xy: 1/x + 1/y = y/(xy) + x/(xy) = (x + y)/(xy).",
          steps: ["Proširi prvi razlomak sa y, drugi sa x.", "Saberi brojioce: (y + x)/(xy)."],
        },
        {
          prompt: "Koliko je [[a/b]] : [[c/d]] za b, c, d ≠ 0?",
          answer: "[[ad/bc]]",
          options: ["[[ac/bd]]", "[[bc/ad]]", "[[ad/bc]]", "[[bd/ac]]"],
          explanation: "Deljenje razlomkom je množenje recipročnom vrednošću: (a/b) · (d/c) = (ad)/(bc).",
          steps: ["Zapiši deljenje kao množenje: (a/b) · (d/c).", "Pomnoži brojioce i imenioce: (a · d)/(b · c)."],
        },
        {
          prompt: "Izračunaj vrednost izraza [[1/x − 1]] − [[2/x² − 1]] za x = 4. (Rezultat upiši kao decimalni broj.)",
          answer: "0.2",
          kind: "decimal",
          explanation: "Rastavljanjem i skraćivanjem izraz je 1/(x + 1) za x ≠ ±1, pa je za x = 4 vrednost 1/5 = 0,2.",
          steps: ["1/(x − 1) − 2/((x − 1)(x + 1)) = (x + 1 − 2)/((x − 1)(x + 1)) = (x − 1)/((x − 1)(x + 1)).", "Skrati: 1/(x + 1); za x = 4: 1/5 = 0,2."],
        },
        {
          prompt: "Uprosti [[x²/x + 1]] · [[x + 1/x]] (x ≠ −1, x ≠ 0) i izračunaj vrednost za x = 3/4. Rezultat upiši kao skraćeni razlomak.",
          answer: "3/4",
          kind: "fraction",
          explanation: "Proizvod se skraćivanjem svodi na x, pa je za x = 3/4 vrednost 3/4.",
          steps: ["x²/(x + 1) · (x + 1)/x = x² · (x + 1)/((x + 1) · x) = x.", "Za x = 3/4: vrednost je 3/4."],
        },
        {
          prompt: "Za koje vrednosti x je izraz [[x/x − 1]] + [[1/x]] definisan?",
          answer: "x ≠ 0 i x ≠ 1",
          options: ["x ≠ 1", "x ≠ 0", "svako realno x", "x ≠ 0 i x ≠ 1"],
          explanation: "Imenilac prvog razlomka x − 1 ne sme biti nula (x ≠ 1), a imenilac drugog x ne sme biti nula (x ≠ 0).",
          steps: ["Iz prvog razlomka: x − 1 ≠ 0 ⇒ x ≠ 1.", "Iz drugog razlomka: x ≠ 0, pa je domen ℝ \\ {0, 1}."],
        },
      ],
    },
    {
      slug: "linearne-jednacine-i-nejednacine",
      unitId: "s1-jednacine",
      title: "Linearne jednačine i nejednačine",
      summary: "Naučićeš da rešavaš linearne jednačine i nejednačine sa zagradama i razlomcima, parametarske jednačine i da zapisuješ rešenja intervalima.",
      plainTalk:
        "Linearna jednačina je oblika ax + b = 0 i ima najviše jedno rešenje: ako je a ≠ 0, rešenje je x = −b/a. Kada se u jednačini pojave zagrade i razlomci, prvo oslobodiš zagrada i pomnožiš sve zajedničkim imeniocem, pa središ slične članove. Linearna nejednačina se rešava gotovo isto, ali kada obe strane podeliš ili pomnožiš negativnim brojem, znak nejednakosti se okreće. Zato je rešenje nejednačine obično interval, a ne jedan broj.",
      why: "Linearne jednačine i nejednačine su najčešći matematički alat za rešavanje praktičnih problema — od obračuna cena i smesa do uslova i ograničenja u tehničkim zadacima.",
      uses: [
        "Računanje nepoznate količine u tekstualnim zadacima",
        "Određivanje dozvoljenih opsega u tehničkim uslovima",
        "Rešavanje problema sa smesama, brzinama i procentima",
      ],
      notes: [
        {
          title: "Linearna jednačina",
          text: "Linearna jednačina sa jednom nepoznatom je oblika ax + b = 0. Ako je a ≠ 0, ona ima tačno jedno rešenje x = −b/a. Ako je a = 0, jednačina je ili identički zadovoljena (b = 0) ili nema rešenja (b ≠ 0).",
          formula: "ax + b = 0 ⇒ x = −[[b/a]] (a ≠ 0)",
        },
        {
          title: "Jednačine sa razlomcima",
          text: "Kod jednačina sa razlomcima pomnožimo obe strane najmanjim zajedničkim sadržaocem svih imenilaca, čime se razlomci uklanjaju. Nakon toga raširimo zagrade i sredimo slične članove.",
          formula: "[[x/2]] + [[x/3]] = 5 → ×6: 3x + 2x = 30 → x = 6",
        },
        {
          title: "Linearna nejednačina",
          text: "Kod linearne nejednačine iste operacije primenjujemo na obe strane, kao kod jednačine. Ključno pravilo: množenje ili deljenje negativnim brojem menja smer znaka nejednakosti.",
          formula: "−2x + 3 ≥ 9 ⇒ −2x ≥ 6 ⇒ x ≤ −3",
        },
        {
          title: "Zapis rešenja",
          text: "Rešenje linearne nejednačine je interval na brojevnoj pravi. Granica sa znakom < ili > piše se otvorenom zagradom, a sa ≤ ili ≥ zatvorenom; beskonačnost uvek ide sa otvorenom zagradom.",
          formula: "x < 4 → (−∞, 4) · x ≥ −2 → [−2, ∞)",
        },
        {
          title: "Parametarska jednačina",
          text: "Kod jednačine ax = b u kojoj je a parametar, rešenje x = b/a važi za a ≠ 0. Ako je a = 0, ispitujemo posebno: za b = 0 svako x je rešenje, a za b ≠ 0 jednačina nema rešenja.",
          formula: "ax = b: a ≠ 0 → x = [[b/a]]; a = 0, b = 0 → x ∈ ℝ; a = 0, b ≠ 0 → ∅",
        },
      ],
      examples: [
        {
          problem: "Reši jednačinu [[x − 1/2]] − [[x − 2/3]] = 1.",
          steps: [
            { work: "Pomnoži obe strane sa 6: 3(x − 1) − 2(x − 2) = 6.", note: "Najmanji zajednički sadržalac imenilaca 2 i 3 je 6." },
            { work: "Raširi zagrade: 3x − 3 − 2x + 4 = 6.", note: "Pazi na znak ispred druge zagrade." },
            { work: "Sredi: x + 1 = 6, pa je x = 5.", note: "Slični članovi: 3x − 2x = x i −3 + 4 = 1." },
            { work: "Provera: (5 − 1)/2 − (5 − 2)/3 = 2 − 1 = 1.", note: "Rešenje zadovoljava jednačinu." },
          ],
          answer: "x = 5",
        },
        {
          problem: "Reši nejednačinu [[2x − 1/3]] ≥ x − 2 i zapiši rešenje intervalom.",
          steps: [
            { work: "Pomnoži obe strane sa 3: 2x − 1 ≥ 3x − 6.", note: "Množimo pozitivnim brojem, znak ostaje." },
            { work: "Prebaci: 2x − 3x ≥ −6 + 1, pa je −x ≥ −5.", note: "Slični članovi." },
            { work: "Podeli sa −1 i okreni znak: x ≤ 5.", note: "Deljenje negativnim brojem menja smer nejednakosti." },
            { work: "Rešenje je interval (−∞, 5].", note: "Granica 5 je uključena." },
          ],
          answer: "x ≤ 5, odnosno (−∞, 5]",
        },
        {
          problem: "Za koje vrednosti parametra a jednačina (a − 2)x = 6 nema rešenja?",
          steps: [
            { work: "Ako je a − 2 ≠ 0, jednačina ima rešenje x = 6/(a − 2).", note: "Delimo koeficijentom različitim od nule." },
            { work: "Ako je a − 2 = 0, tj. a = 2, jednačina postaje 0 · x = 6.", note: "Slučaj a = 2 razmatramo posebno." },
            { work: "0 · x = 6 nema rešenja, pa jednačina nema rešenja za a = 2.", note: "Nijedno x ne zadovoljava jednakost." },
          ],
          answer: "a = 2",
        },
        {
          problem: "Zbir dva broja je 45, a jedan je za 9 veći od drugog. Koji su to brojevi?",
          steps: [
            { work: "Neka je manji broj x, tada je veći x + 9.", note: "Uvedi nepoznatu." },
            { work: "Jednačina: x + (x + 9) = 45.", note: "Zbir je 45." },
            { work: "2x + 9 = 45 ⇒ 2x = 36 ⇒ x = 18.", note: "Reši linearnu jednačinu." },
            { work: "Veći broj: 18 + 9 = 27. Provera: 18 + 27 = 45.", note: "Rezultat zadovoljava uslove." },
          ],
          answer: "18 i 27",
        },
      ],
      watchOut: [
        "Kod nejednačine deljenje negativnim brojem okreće znak: −2x > 6 ⇒ x < −3, a ne x > −3.",
        "Kada množimo jednačinu zajedničkim imeniocem, množimo ceo izraz, uključujući i članove koji nemaju razlomak: kod (x − 1)/2 − (x − 2)/3 = 1 sa 6 dobija se 3(x − 1) − 2(x − 2) = 6.",
        "Kod parametarske jednačine ne sme se deliti parametrom koji može biti nula: slučaj a = 0 razmatra se posebno.",
      ],
      keyPoints: [
        "ax + b = 0 ⇒ x = −b/a za a ≠ 0; slučaj a = 0 ispituje se posebno.",
        "Razlomci: pomnoži celu jednačinu zajedničkim imeniocem.",
        "Kod nejednačine deljenje ili množenje negativnim brojem okreće znak.",
        "Rešenje nejednačine zapisujemo intervalom; ∞ uvek sa otvorenom zagradom.",
      ],
      quiz: [
        {
          prompt: "Reši jednačinu 5x − 7 = 3x + 9. Koliko je x?",
          answer: "8",
          kind: "integer",
          explanation: "5x − 3x = 9 + 7, pa je 2x = 16 i x = 8.",
          steps: ["Prebaci nepoznate levo, poznate desno: 5x − 3x = 9 + 7.", "2x = 16 ⇒ x = 8."],
        },
        {
          prompt: "Reši nejednačinu −3x + 4 > 19. Koje je najveće celo rešenje?",
          answer: "-6",
          kind: "integer",
          explanation: "−3x > 15 ⇒ x < −5 (znak se okreće), pa je najveće celo rešenje −6.",
          steps: ["Oduzmi 4: −3x > 15.", "Podeli sa −3 i okreni znak: x < −5.", "Celi brojevi manji od −5 su −6, −7, … pa je najveći −6."],
        },
        {
          prompt: "Rešenje nejednačine 2x + 1 ≤ 7 je:",
          answer: "x ≤ 3",
          options: ["x ≤ 3", "x ≥ 3", "x ≤ 4", "x ≥ 4"],
          explanation: "2x ≤ 6, pa je x ≤ 3; deljenje pozitivnim brojem ne menja znak.",
          steps: ["Oduzmi 1: 2x ≤ 6.", "Podeli sa 2: x ≤ 3, odnosno (−∞, 3]."],
        },
        {
          prompt: "Za koje a jednačina ax = 0 ima svako realno x kao rešenje?",
          answer: "a = 0",
          options: ["a = 5", "a = 0", "a = −5", "ni za jedno a"],
          explanation: "Za a = 0 jednačina glasi 0 · x = 0, što je tačno za svako x.",
          steps: ["Ako je a ≠ 0, jedino rešenje je x = 0.", "Za a = 0 dobijamo 0 = 0, pa svako x zadovoljava jednačinu."],
        },
        {
          prompt: "Reši jednačinu [[x + 2/3]] = [[2x − 1/5]].",
          answer: "x = 13",
          options: ["x = 7", "x = −13", "x = 13", "x = 1"],
          explanation: "Unakrsno: 5(x + 2) = 3(2x − 1) ⇒ 5x + 10 = 6x − 3 ⇒ x = 13.",
          steps: ["Pomnoži unakrsno: 5(x + 2) = 3(2x − 1).", "5x + 10 = 6x − 3 ⇒ 10 + 3 = 6x − 5x ⇒ x = 13.", "Provera: (13 + 2)/3 = 5 i (2 · 13 − 1)/5 = 25/5 = 5."],
        },
      ],
    },
    {
      slug: "kvadratne-jednacine-i-vietove-formule",
      unitId: "s1-jednacine",
      title: "Kvadratne jednačine i Vietove formule",
      summary: "Naučićeš da rešavaš kvadratne jednačine diskriminantom i preko Vietovih formula povezuješ rešenja sa koeficijentima.",
      plainTalk:
        "Kvadratna jednačina je oblika ax² + bx + c = 0, gde je a ≠ 0. Njena rešenja najlakše nalazimo preko diskriminante D = b² − 4ac: ako je D > 0, postoje dva različita realna rešenja, ako je D = 0, postoji jedno dvostruko rešenje, a ako je D < 0, realnih rešenja nema. Vietove formule daju zbir i proizvod rešenja bez njihovog računanja: x₁ + x₂ = −b/a i x₁x₂ = c/a, što je često brži put do odgovora.",
      why: "Kvadratne jednačine modeluju putanju projektila, površine i optimizaciju, a Vietove formule omogućavaju brzo proveravanje i sastavljanje jednačina sa zadatim rešenjima.",
      uses: [
        "Računanje preseka parabole sa x-osom",
        "Rešavanje problema o površinama i dimenzijama figura",
        "Određivanje dometa i visine u kinematici",
      ],
      notes: [
        {
          title: "Kvadratna jednačina i diskriminanta",
          text: "Kvadratna jednačina je ax² + bx + c = 0, a ≠ 0. Diskriminanta D = b² − 4ac određuje prirodu rešenja: D > 0 daje dva različita realna rešenja, D = 0 jedno dvostruko realno rešenje, a D < 0 nema realnih rešenja.",
          formula: "D = b² − 4ac",
        },
        {
          title: "Formula za rešenja",
          text: "Rešenja kvadratne jednačine računamo po formuli x = (−b ± √D)/(2a). Kod D = 0 znak ± ne menja vrednost, pa se oba rešenja poklapaju.",
          formula: "x₁,₂ = [[−b ± √D/2a]]",
        },
        {
          title: "Vietove formule",
          text: "Zbir rešenja kvadratne jednačine jednak je −b/a, a njihov proizvod c/a. Ove veze važe i kada su rešenja realna i jednaka, a korisne su za proveru rešenja i za sastavljanje jednačine iz rešenja.",
          formula: "x₁ + x₂ = −[[b/a]] · x₁ · x₂ = [[c/a]]",
        },
        {
          title: "Sastavljanje jednačine iz rešenja",
          text: "Ako su poznata rešenja x₁ i x₂, kvadratna jednačina se zapisuje kao (x − x₁)(x − x₂) = 0, odnosno x² − (x₁ + x₂)x + x₁x₂ = 0. Ova druga forma je monična, sa vodećim koeficijentom 1.",
          formula: "x² − (x₁ + x₂)x + x₁x₂ = 0",
        },
        {
          title: "Nepotpune kvadratne jednačine",
          text: "Kada je b = 0, jednačina ax² + c = 0 rešava se vađenjem korena, uz uslov da desna strana bude nenegativna. Kada je c = 0, izdvajamo x: ax² + bx = x(ax + b) = 0, pa su rešenja 0 i −b/a.",
          formula: "ax² + c = 0 ⇒ x² = −[[c/a]] · ax² + bx = 0 ⇒ x(ax + b) = 0",
        },
      ],
      examples: [
        {
          problem: "Reši jednačinu 2x² − 7x + 3 = 0.",
          steps: [
            { work: "D = (−7)² − 4 · 2 · 3 = 49 − 24 = 25.", note: "Diskriminanta je potpun kvadrat." },
            { work: "√D = 5, pa je x₁,₂ = (7 ± 5)/(2 · 2) = (7 ± 5)/4.", note: "Uvrsti u formulu sa a = 2, b = −7." },
            { work: "x₁ = 12/4 = 3, x₂ = 2/4 = 1/2.", note: "Dva različita realna rešenja." },
            { work: "Provera Vietovim formulama: x₁ + x₂ = 3 + 1/2 = 7/2 = −b/a, x₁x₂ = 3/2 = c/a.", note: "Zbir je 7/2, proizvod 3/2." },
          ],
          answer: "x₁ = 3, x₂ = 1/2",
        },
        {
          problem: "Odredi parametar k tako da jednačina x² + kx + 9 = 0 ima tačno jedno realno rešenje.",
          steps: [
            { work: "Jednačina ima jedno dvostruko rešenje kada je D = 0.", note: "Uslov za dvostruko rešenje." },
            { work: "D = k² − 4 · 1 · 9 = k² − 36.", note: "Uvrsti a = 1, b = k, c = 9." },
            { work: "k² − 36 = 0 ⇒ k = 6 ili k = −6.", note: "Oba parametra daju isto rešenje x = −k/2, tj. −3 odnosno 3." },
          ],
          answer: "k = 6 ili k = −6",
        },
        {
          problem: "Data su rešenja x₁ = −2 i x₂ = 5. Sastavi kvadratnu jednačinu sa celobrojnim koeficijentima.",
          steps: [
            { work: "Zbir: x₁ + x₂ = −2 + 5 = 3.", note: "Prva Vietova veza." },
            { work: "Proizvod: x₁x₂ = −2 · 5 = −10.", note: "Druga Vietova veza." },
            { work: "Jednačina: x² − 3x − 10 = 0.", note: "x² − (x₁ + x₂)x + x₁x₂ = 0." },
            { work: "Provera: (x + 2)(x − 5) = x² − 3x − 10.", note: "Zaista važi." },
          ],
          answer: "x² − 3x − 10 = 0",
        },
        {
          problem: "Reši jednačinu 3x² + 2x + 5 = 0 u skupu ℝ.",
          steps: [
            { work: "D = 2² − 4 · 3 · 5 = 4 − 60 = −56.", note: "Izračunaj diskriminantu." },
            { work: "Pošto je D < 0, kvadratna jednačina nema realnih rešenja.", note: "Koren negativnog broja nije realan." },
            { work: "Skup rešenja u ℝ je prazan skup ∅.", note: "Nema realnih rešenja." },
          ],
          answer: "Nema realnih rešenja (∅)",
        },
      ],
      watchOut: [
        "U formuli x = (−b ± √D)/(2a) imenilac je 2a, a ne samo 2: kod 2x² − 7x + 3 = 0 delimo sa 4.",
        "Kada je b negativan, −b je pozitivan: za 2x² − 7x + 3 = 0 važi −b = 7, pa je D = (−7)² − 4ac.",
        "D = 0 znači jedno dvostruko rešenje, a ne dva različita rešenja; D < 0 znači da nema realnih rešenja.",
      ],
      keyPoints: [
        "ax² + bx + c = 0, a ≠ 0; D = b² − 4ac.",
        "D > 0: dva rešenja; D = 0: jedno dvostruko; D < 0: nema realnih.",
        "x₁,₂ = (−b ± √D)/(2a).",
        "Vietove formule: x₁ + x₂ = −b/a, x₁x₂ = c/a.",
      ],
      quiz: [
        {
          prompt: "Kolika je diskriminanta jednačine 2x² − 5x + 2 = 0?",
          answer: "9",
          kind: "integer",
          explanation: "D = (−5)² − 4 · 2 · 2 = 25 − 16 = 9.",
          steps: ["Uvrsti a = 2, b = −5, c = 2 u D = b² − 4ac.", "D = 25 − 16 = 9."],
        },
        {
          prompt: "Koliko realnih rešenja ima jednačina x² + 6x + 10 = 0?",
          answer: "0",
          options: ["1", "2", "beskonačno mnogo", "0"],
          explanation: "D = 36 − 40 = −4 < 0, pa jednačina nema realnih rešenja.",
          steps: ["Izračunaj D = 6² − 4 · 1 · 10 = 36 − 40 = −4.", "D < 0 ⇒ nema realnih rešenja."],
        },
        {
          prompt: "Koliko iznosi zbir rešenja x₁ + x₂ jednačine 3x² − 12x + 7 = 0?",
          answer: "4",
          kind: "integer",
          explanation: "Po Vietovoj formuli x₁ + x₂ = −b/a = −(−12)/3 = 4.",
          steps: ["Pročitaj koeficijente: a = 3, b = −12.", "x₁ + x₂ = −b/a = 12/3 = 4."],
        },
        {
          prompt: "Koliki je proizvod rešenja jednačine 5x² + 3x − 2 = 0? (Zapiši kao skraćeni razlomak.)",
          answer: "-2/5",
          kind: "fraction",
          explanation: "Po Vietovoj formuli x₁ · x₂ = c/a = −2/5.",
          steps: ["Pročitaj: a = 5, c = −2.", "x₁ · x₂ = c/a = −2/5."],
        },
        {
          prompt: "Reši jednačinu x² − 5x + 6 = 0.",
          answer: "x = 2 ili x = 3",
          options: ["x = 2 ili x = 3", "x = −2 ili x = −3", "x = 1 ili x = 6", "x = −1 ili x = −6"],
          explanation: "Diskriminanta je D = 25 − 24 = 1, pa je x = (5 ± 1)/2, odnosno x = 3 ili x = 2.",
          steps: ["D = (−5)² − 4 · 1 · 6 = 1, √D = 1.", "x₁,₂ = (5 ± 1)/2 ⇒ x₁ = 3, x₂ = 2."],
        },
      ],
    },
    {
      slug: "kvadratne-nejednacine-i-znak-kvadratne-funkcije",
      unitId: "s1-jednacine",
      title: "Kvadratne nejednačine i znak kvadratne funkcije",
      summary: "Naučićeš da odrediš znak kvadratne funkcije pomoću nula i vodećeg koeficijenta i da rešavaš kvadratne nejednačine.",
      plainTalk:
        "Znak kvadratne funkcije f(x) = ax² + bx + c najlakše čitamo sa grafika: parabola seče x-osu u nulama, rešenjima jednačine f(x) = 0. Ako je a > 0, parabola je okrenuta nagore, pa je funkcija negativna samo između nula, a pozitivna izvan njih. Ako je a < 0, parabola je okrenuta nadole i sve je obrnuto. Kvadratnu nejednačinu rešavamo tako što nađemo nule, skiciramo parabolu i iz nje očitamo intervale u kojima je izraz pozitivan ili negativan.",
      why: "Kvadratne nejednačine opisuju uslove kao što su dozvoljena visina, opseg brzine ili pozitivan profit, pa su neophodne u optimizaciji i analizi funkcija.",
      uses: [
        "Određivanje intervala u kojima je profit pozitivan",
        "Rešavanje uslova za realnost korena i domen funkcija",
        "Analiza putanje projektila iznad ili ispod zadate visine",
      ],
      notes: [
        {
          title: "Znak kvadratne funkcije",
          text: "Nule kvadratne funkcije su tačke u kojima ona menja znak (osim kada je nula dvostruka). Ako je vodeći koeficijent a > 0, vrednosti su negativne između nula, a pozitivne izvan intervala između nula. Za a < 0 znak je obrnut.",
          formula: "a > 0: f(x) < 0 za x ∈ (x₁, x₂), f(x) > 0 za x < x₁ ∨ x > x₂",
        },
        {
          title: "Bez realnih nula (D < 0)",
          text: "Ako kvadratna funkcija nema realnih nula, ona ne seče x-osu i ima stalni znak jednak znaku vodećeg koeficijenta a. Za a > 0 uvek je pozitivna, a za a < 0 uvek negativna.",
          formula: "D < 0: a > 0 ⇒ f(x) > 0 ∀x; a < 0 ⇒ f(x) < 0 ∀x",
        },
        {
          title: "Dvostruka nula (D = 0)",
          text: "Kada je diskriminanta nula, parabola dodiruje x-osu u jednoj tački x = −b/(2a). Tada funkcija ne menja znak: za a > 0 važi f(x) ≥ 0 za svako x, a jednakost je moguća samo u toj tački.",
          formula: "D = 0: f(x) = a(x − x₀)², x₀ = −[[b/2a]]",
        },
        {
          title: "Postupak rešavanja nejednačine",
          text: "Kvadratnu nejednačinu rešavamo u četiri koraka: prebacimo sve na jednu stranu, odredimo nule i diskriminantu, skiciramo parabolu koristeći znak koeficijenta a i očitamo intervale sa grafika.",
          formula: "ax² + bx + c > 0 (ili <, ≥, ≤) → nule → skica → intervali",
        },
        {
          title: "Intervali i zagrade",
          text: "Kod stroge nejednakosti (< ili >) nule se ne uključuju u rešenje, pa idu otvorene zagrade. Kod neprecizne nejednakosti (≤ ili ≥) nule se uključuju, pa idu zatvorene zagrade, osim kada nula ne postoji.",
          formula: "f(x) ≥ 0, a > 0, D > 0 ⇒ (−∞, x₁] ∪ [x₂, ∞)",
        },
      ],
      examples: [
        {
          problem: "Reši nejednačinu x² − 5x + 6 > 0.",
          steps: [
            { work: "x² − 5x + 6 = 0 ⇒ (x − 2)(x − 3) = 0, pa su x₁ = 2 i x₂ = 3.", note: "Odredi nule." },
            { work: "a = 1 > 0, pa je parabola okrenuta nagore i pozitivna izvan intervala između nula.", note: "Skiciraj parabolu." },
            { work: "Rešenje: x < 2 ili x > 3, odnosno (−∞, 2) ∪ (3, ∞).", note: "Nule se ne uključuju jer je znak >." },
          ],
          answer: "(−∞, 2) ∪ (3, ∞)",
        },
        {
          problem: "Reši nejednačinu −x² + 4x − 3 ≥ 0.",
          steps: [
            { work: "Nule: −x² + 4x − 3 = 0 ⇔ x² − 4x + 3 = 0.", note: "Pomnoži jednačinu sa −1 radi lakšeg računa." },
            { work: "x² − 4x + 3 = (x − 1)(x − 3), pa su nule 1 i 3.", note: "Rastavi trinom." },
            { work: "Za originalnu funkciju a = −1 < 0, pa je parabola okrenuta nadole i nenegativna je između nula.", note: "Uključujemo i nule jer je znak ≥." },
            { work: "Rešenje: 1 ≤ x ≤ 3, odnosno [1, 3].", note: "Provera: za x = 2 važi −4 + 8 − 3 = 1 ≥ 0." },
          ],
          answer: "[1, 3]",
        },
        {
          problem: "Reši nejednačinu x² + 2x + 5 > 0.",
          steps: [
            { work: "D = 2² − 4 · 1 · 5 = 4 − 20 = −16 < 0.", note: "Nema realnih nula." },
            { work: "Parabola ne seče x-osu; pošto je a = 1 > 0, cela je iznad x-ose.", note: "Stalni znak jednak znaku broja a." },
            { work: "Rešenje je svako realno x, odnosno ℝ.", note: "Nejednakost važi za sve x." },
          ],
          answer: "x ∈ ℝ",
        },
        {
          problem: "Reši nejednačinu x² − 6x + 9 ≤ 0.",
          steps: [
            { work: "x² − 6x + 9 = (x − 3)², pa je x = 3 dvostruka nula (D = 0).", note: "Potpun kvadrat." },
            { work: "Parabola dodiruje x-osu u 3 i svuda je iznad ili na njoj, pa je (x − 3)² ≥ 0 za svako x.", note: "Nema promene znaka." },
            { work: "Nejednakost (x − 3)² ≤ 0 važi samo kada je (x − 3)² = 0, tj. x = 3.", note: "Rešenje je samo dvostruka nula." },
          ],
          answer: "x = 3",
        },
      ],
      watchOut: [
        "Kod nejednačine sa negativnim vodećim koeficijentom lako se pobrka smer: −x² + 4x − 3 ≥ 0 daje [1, 3], a ne x ≤ 1 ili x ≥ 3.",
        "Kada je D < 0, znak izraza je svuda isti kao znak koeficijenta a: x² + 2x + 5 > 0 važi za svako x, dok −x² + 2x − 5 > 0 nema rešenja.",
        "Kod D = 0 i stroge nejednakosti tipa (x − 3)² < 0 rešenje je ∅, dok je za (x − 3)² ≤ 0 rešenje samo x = 3.",
      ],
      keyPoints: [
        "Nule dele brojevnu pravu na intervale stalnog znaka.",
        "a > 0: pozitivna izvan nula, negativna između; a < 0 obrnuto.",
        "D < 0: znak je svuda jednak znaku koeficijenta a.",
        "D = 0: funkcija ne menja znak, dodiruje x-osu u x = −b/(2a).",
      ],
      quiz: [
        {
          prompt: "Rešenje nejednačine x² − 4 < 0 je:",
          answer: "−2 < x < 2",
          options: ["x < −2 ili x > 2", "−2 < x < 2", "x < 2", "−2 ≤ x ≤ 2"],
          explanation: "Nule su x = −2 i x = 2, a pošto je a = 1 > 0, izraz je negativan između nula: (−2, 2).",
          steps: ["x² − 4 = (x − 2)(x + 2), nule su −2 i 2.", "a > 0 ⇒ negativno između nula: −2 < x < 2."],
        },
        {
          prompt: "Koliko celih brojeva zadovoljava nejednačinu x² − 3x ≤ 0?",
          answer: "4",
          kind: "integer",
          explanation: "x² − 3x = x(x − 3) ≤ 0 važi za 0 ≤ x ≤ 3; celi brojevi su 0, 1, 2, 3, ukupno 4.",
          steps: ["Nule su x = 0 i x = 3, a a = 1 > 0, pa je izraz negativan između nula.", "Rešenje je [0, 3]; celi brojevi u njemu su 0, 1, 2, 3 — četiri broja."],
        },
        {
          prompt: "Za koje x je izraz −x² + 6x − 5 > 0?",
          answer: "1 < x < 5",
          options: ["x < 1 ili x > 5", "1 ≤ x ≤ 5", "1 < x < 5", "−5 < x < −1"],
          explanation: "Nule su x = 1 i x = 5; pošto je a = −1 < 0, parabola je okrenuta nadole i pozitivna je između nula.",
          steps: ["Reši −x² + 6x − 5 = 0 ⇔ x² − 6x + 5 = 0 ⇒ (x − 1)(x − 5) = 0, nule 1 i 5.", "a < 0 ⇒ pozitivno između nula: 1 < x < 5."],
        },
        {
          prompt: "Rešenje nejednačine x² + 4x + 5 < 0 je:",
          answer: "∅",
          options: ["ℝ", "(−∞, −1)", "(−1, ∞)", "∅"],
          explanation: "D = 16 − 20 = −4 < 0, a a = 1 > 0, pa je izraz pozitivan za svako x i nejednačina nema rešenja.",
          steps: ["D = 4² − 4 · 1 · 5 = −4 < 0.", "a > 0 ⇒ izraz je uvek pozitivan, pa je skup rešenja ∅."],
        },
        {
          prompt: "Reši nejednačinu 2x² + x − 1 ≤ 0. Koliko je najveće rešenje? (Zapiši kao skraćeni razlomak.)",
          answer: "1/2",
          kind: "fraction",
          explanation: "2x² + x − 1 = (2x − 1)(x + 1), nule su −1 i 1/2; a = 2 > 0 pa je rešenje [−1, 1/2], a najveće rešenje 1/2.",
          steps: ["Rastavi: 2x² + x − 1 = (2x − 1)(x + 1), nule x = 1/2 i x = −1.", "a > 0 ⇒ izraz je ≤ 0 između nula: [−1, 1/2].", "Najveće rešenje je desna granica intervala: 1/2."],
        },
      ],
    },
    {
      slug: "sistemi-linearnih-i-kvadratnih-jednacina",
      unitId: "s1-jednacine",
      title: "Sistemi linearnih i kvadratnih jednačina",
      summary: "Naučićeš da rešavaš sisteme linearnih jednačina, sisteme sa jednom kvadratnom jednačinom i da geometrijski tumačiš broj rešenja.",
      plainTalk:
        "Sistem jednačina znači da tražimo par brojeva (x, y) koji istovremeno zadovoljava obe jednačine. Kod sistema dve linearne jednačine najčešće koristimo metodu zamene ili sabiranja: iz jedne jednačine izrazimo jednu nepoznatu i uvrstimo u drugu. Kada je jedna jednačina kvadratna, a druga linearna, iz linearne izrazimo y preko x i uvrstimo u kvadratnu — tako dobijamo kvadratnu jednačinu po x. Geometrijski, rešenja su preseci pravih, odnosno prave i parabole, pa sistem može imati nula, jedno ili dva rešenja.",
      why: "Sistemi jednačina rešavaju probleme sa više povezanih nepoznatih — od mešavina i cena do preseka putanja i ekonomske ravnoteže ponude i potražnje.",
      uses: [
        "Rešavanje problema sa dve vrste proizvoda i ukupnom cenom",
        "Nalaženje preseka prave i parabole u geometriji",
        "Analiza ponude i potražnje u ekonomiji",
      ],
      notes: [
        {
          title: "Sistem linearnih jednačina",
          text: "Sistem dve linearne jednačine sa dve nepoznate je oblika ax + by = e i cx + dy = f. Rešavamo ga metodom zamene (izrazimo jednu nepoznatu iz jedne jednačine) ili metodom sabiranja (jednačine množimo brojevima tako da se jedna nepoznata skrati).",
          formula: "a₁x + b₁y = c₁ · a₂x + b₂y = c₂",
        },
        {
          title: "Broj rešenja linearnog sistema",
          text: "Prave koje predstavljaju jednačine sistema mogu se seći u jednoj tački (jedinstveno rešenje), biti paralelne (nema rešenja) ili se poklapati (beskonačno mnogo rešenja). Determinanta sistema Δ = a₁b₂ − a₂b₁ pomaže da se razlikuju ovi slučajevi.",
          formula: "Δ ≠ 0 → jedinstveno rešenje · Δ = 0 → nema rešenja ili beskonačno mnogo",
        },
        {
          title: "Sistem sa kvadratnom jednačinom",
          text: "Kada je jedna jednačina kvadratna (često oblika y = ax² + bx + c), a druga linearna, iz linearne izrazimo jednu nepoznatu i uvrstimo u kvadratnu. Dobijamo kvadratnu jednačinu sa jednom nepoznatom, čija rešenja zatim vraćamo u linearnu vezu.",
          formula: "y = kx + n i y = ax² + bx + c ⇒ ax² + (b − k)x + (c − n) = 0",
        },
        {
          title: "Broj rešenja iz diskriminante",
          text: "Diskriminanta dobijene kvadratne jednačine određuje broj rešenja sistema: D > 0 daje dva različita rešenja (prava seče parabolu u dve tačke), D = 0 jedno rešenje (prava dodiruje parabolu), a D < 0 nema realnih rešenja (prava ne seče parabolu).",
          formula: "D > 0 → 2 rešenja · D = 0 → 1 rešenje · D < 0 → 0 rešenja",
        },
        {
          title: "Provera rešenja",
          text: "Svako dobijeno rešenje (x, y) treba proveriti u obe polazne jednačine, jer uvrstavanjem u izvedenu kvadratnu jednačinu možemo dobiti vrednost koja ne zadovoljava polazni sistem, posebno ako je bilo kvadriranja ili deljenja.",
          formula: "(x, y) je rešenje ⇔ zadovoljava obe jednačine sistema",
        },
      ],
      examples: [
        {
          problem: "Reši sistem 2x + y = 7 i x − 3y = −7.",
          steps: [
            { work: "Iz prve jednačine: y = 7 − 2x.", note: "Metoda zamene." },
            { work: "Uvrsti u drugu: x − 3(7 − 2x) = −7.", note: "Zameni y izrazom 7 − 2x." },
            { work: "x − 21 + 6x = −7 ⇒ 7x = 14 ⇒ x = 2.", note: "Sredi i reši po x." },
            { work: "y = 7 − 2 · 2 = 3. Provera: 2 · 2 + 3 = 7 i 2 − 3 · 3 = −7.", note: "Rešenje zadovoljava obe jednačine." },
          ],
          answer: "(x, y) = (2, 3)",
        },
        {
          problem: "Reši sistem y = x² − 2x + 1 i y = x + 1.",
          steps: [
            { work: "Izjednači desne strane: x² − 2x + 1 = x + 1.", note: "Obe jednačine izražavaju y preko x." },
            { work: "Sredi: x² − 3x = 0, odnosno x(x − 3) = 0, pa je x = 0 ili x = 3.", note: "Faktorisanjem, bez diskriminante." },
            { work: "Za x = 0: y = 0 + 1 = 1. Za x = 3: y = 3 + 1 = 4.", note: "Vrati u linearnu jednačinu y = x + 1." },
            { work: "Rešenja su (0, 1) i (3, 4).", note: "Provera: 0² − 0 + 1 = 1 i 9 − 6 + 1 = 4." },
          ],
          answer: "(0, 1) i (3, 4)",
        },
        {
          problem: "Odredi broj rešenja sistema y = x² − 3x + 5 i y = x + 1.",
          steps: [
            { work: "x² − 3x + 5 = x + 1 ⇒ x² − 4x + 4 = 0.", note: "Svedi na jednu kvadratnu jednačinu." },
            { work: "D = 16 − 16 = 0, pa je x = 2 dvostruko rešenje.", note: "D = 0 znači jednu tačku dodira." },
            { work: "y = 2 + 1 = 3; prava dodiruje parabolu u tački (2, 3), pa sistem ima jedno rešenje.", note: "Rešenje je (2, 3)." },
          ],
          answer: "Jedno rešenje: (2, 3)",
        },
        {
          problem: "U prodavnici 2 sveske i 3 olovke koštaju ukupno 540 dinara, a 1 sveska i 2 olovke 310 dinara. Koliko košta sveska, a koliko olovka?",
          steps: [
            { work: "Neka je cena sveske x, a olovke y. Sistem: 2x + 3y = 540 i x + 2y = 310.", note: "Prevedi uslove u jednačine." },
            { work: "Iz druge jednačine: x = 310 − 2y.", note: "Izrazi x." },
            { work: "Uvrsti u prvu: 2(310 − 2y) + 3y = 540 ⇒ 620 − y = 540 ⇒ y = 80.", note: "Reši po y." },
            { work: "x = 310 − 2 · 80 = 150. Provera: 2 · 150 + 3 · 80 = 540.", note: "Sveska 150, olovka 80 dinara." },
          ],
          answer: "Sveska 150 dinara, olovka 80 dinara.",
        },
      ],
      watchOut: [
        "Kod sistema sa kvadratnom jednačinom broj rešenja nije uvek dva: D = 0 daje jedno, a D < 0 nema realnih rešenja.",
        "Rešenje sistema je uređen par (x, y); ako se traži samo x, ipak izračunaj i y i proveri u obe jednačine.",
        "Kod metode sabiranja jednačine se množe, ali se sabiraju ili oduzimaju celi izrazi, a ne samo pojedini članovi.",
      ],
      keyPoints: [
        "Linearne sisteme rešavamo zamenom ili sabiranjem.",
        "Kvadratni sistem: iz linearne izrazi nepoznatu i uvrsti u kvadratnu.",
        "D > 0: 2 rešenja, D = 0: 1, D < 0: nema realnih rešenja.",
        "Rešenje uvek proveri u obe polazne jednačine.",
      ],
      quiz: [
        {
          prompt: "Reši sistem x + y = 10 i x − y = 4. Koliko je x?",
          answer: "7",
          kind: "integer",
          explanation: "Sabiranjem jednačina dobijamo 2x = 14, pa je x = 7 (i y = 3).",
          steps: ["Saberi jednačine: (x + y) + (x − y) = 10 + 4 ⇒ 2x = 14.", "x = 7, a iz x + y = 10 sledi y = 3."],
        },
        {
          prompt: "Koliko rešenja ima sistem y = x² i y = x − 1?",
          answer: "0",
          options: ["0", "1", "2", "beskonačno mnogo"],
          explanation: "x² = x − 1 ⇒ x² − x + 1 = 0, D = 1 − 4 = −3 < 0, pa nema realnih rešenja.",
          steps: ["Izjednači: x² = x − 1 ⇒ x² − x + 1 = 0.", "D = (−1)² − 4 · 1 · 1 = −3 < 0 ⇒ sistem nema realnih rešenja."],
        },
        {
          prompt: "Sistem y = x² − 1 i y = 3 ima dva rešenja. Za rešenje sa x > 0 izračunaj x + y.",
          answer: "5",
          kind: "integer",
          explanation: "x² − 1 = 3 ⇒ x² = 4; za x > 0 je x = 2, a y = 3, pa je x + y = 5.",
          steps: ["Izjednači: x² − 1 = 3 ⇒ x² = 4 ⇒ x = 2 ili x = −2.", "Za x > 0 uzimamo x = 2, a y = 3, pa je x + y = 5."],
        },
        {
          prompt: "Koliko rešenja ima sistem y = x² − 4x + 5 i y = 1?",
          answer: "1",
          options: ["0", "1", "2", "3"],
          explanation: "x² − 4x + 4 = 0 ⇒ (x − 2)² = 0 ⇒ D = 0, pa sistem ima jedno rešenje (2, 1).",
          steps: ["x² − 4x + 5 = 1 ⇒ x² − 4x + 4 = 0.", "D = 16 − 16 = 0 ⇒ jedno rešenje x = 2, y = 1."],
        },
        {
          prompt: "Sistem 2x + y = 5 i 4x + 2y = 10 ima:",
          answer: "beskonačno mnogo rešenja",
          options: ["nema rešenja", "jedinstveno rešenje", "beskonačno mnogo rešenja", "tačno dva rešenja"],
          explanation: "Druga jednačina je prva pomnožena sa 2, pa se prave poklapaju i svaka tačka na pravoj 2x + y = 5 je rešenje.",
          steps: ["Pomnoži prvu jednačinu sa 2: 4x + 2y = 10, što je identično drugoj.", "Prave se poklapaju, pa sistem ima beskonačno mnogo rešenja."],
        },
      ],
    },
    {
      slug: "jednacine-sa-apsolutnom-vrednoscu",
      unitId: "s1-jednacine",
      title: "Jednačine sa apsolutnom vrednošću",
      summary: "Naučićeš da rešavaš jednačine sa apsolutnom vrednošću korišćenjem definicije, rastojanja i razmatranja slučajeva.",
      plainTalk:
        "Jednačina sa apsolutnom vrednošću može imati izraz sa nepoznatom unutar | |, kao |x − 3| = 5. Pošto apsolutna vrednost meri rastojanje od nule, jednačina |x − 3| = 5 pita koji su brojevi udaljeni 5 od broja 3 — to su 3 + 5 = 8 i 3 − 5 = −2. Opštije, |A| = b za b > 0 daje dve mogućnosti: A = b ili A = −b, dok za b < 0 jednačina nema rešenja jer apsolutna vrednost nikada nije negativna. Kod složenijih izraza sa više apsolutnih vrednosti koristimo znak izraza na intervalima ili definiciju.",
      why: "Jednačine sa apsolutnom vrednošću modeluju dozvoljena odstupanja, rastojanja i probleme u kojima je važna samo veličina razlike, bez smera.",
      uses: [
        "Rešavanje problema o rastojanju na brojevnoj pravi",
        "Određivanje dozvoljenog odstupanja dimenzija od zadate mere",
        "Analiza kretanja kada je važna apsolutna vrednost pomeraja",
      ],
      notes: [
        {
          title: "Definicija apsolutne vrednosti",
          text: "Apsolutna vrednost izraza jednaka je samom izrazu kada je on nenegativan, a njegovoj suprotnoj vrednosti kada je negativan. Zato izraz unutar apsolutne vrednosti posmatramo po intervalima na kojima je njegov znak stalan.",
          formula: "|x| = x za x ≥ 0 · |x| = −x za x < 0",
        },
        {
          title: "Osnovni tip |A| = b",
          text: "Za b > 0, jednačina |A| = b ekvivalentna je sa A = b ili A = −b, pa rešavamo dve zasebne jednačine. Za b = 0 rešenje je A = 0, a za b < 0 jednačina nema rešenja.",
          formula: "|A| = b, b > 0 ⇔ A = b ∨ A = −b · |A| = 0 ⇔ A = 0",
        },
        {
          title: "Apsolutna vrednost kao rastojanje",
          text: "Izraz |x − a| predstavlja rastojanje broja x od broja a na brojevnoj pravi. Zato jednačina |x − a| = d (d > 0) ima rešenja x = a + d i x = a − d, simetrična u odnosu na a.",
          formula: "|x − a| = d ⇔ x = a + d ∨ x = a − d",
        },
        {
          title: "Jednačine oblika |A| = |B|",
          text: "Dve apsolutne vrednosti su jednake ako su izrazi unutar njih jednaki ili suprotni. Zato |A| = |B| rešavamo kao A = B ili A = −B, čime izbegavamo razmatranje više intervala.",
          formula: "|A| = |B| ⇔ A = B ∨ A = −B",
        },
        {
          title: "Provera rešenja",
          text: "Rešenja dobijena razmatranjem slučajeva ne moraju sva da zadovolje polaznu jednačinu, posebno kod izraza sa više apsolutnih vrednosti ili kada se koriste uslovi za znak. Zato je obavezan korak uvrštavanje kandidata u originalnu jednačinu.",
          formula: "kandidat x₀ je rešenje ⇔ zamenom u polaznu jednačinu dobija se tačna jednakost",
        },
      ],
      examples: [
        {
          problem: "Reši jednačinu |x − 3| = 5.",
          steps: [
            { work: "x − 3 = 5 ili x − 3 = −5.", note: "Dva slučaja jer je 5 > 0." },
            { work: "Iz prve: x = 8. Iz druge: x = −2.", note: "Reši obe linearne jednačine." },
            { work: "Provera: |8 − 3| = 5 i |−2 − 3| = |−5| = 5.", note: "Oba rešenja važe." },
          ],
          answer: "x = 8 ili x = −2",
        },
        {
          problem: "Reši jednačinu |2x − 1| = |x + 4|.",
          steps: [
            { work: "2x − 1 = x + 4 ili 2x − 1 = −(x + 4).", note: "Izjednači izraze ili njihove suprotne vrednosti." },
            { work: "Prvi slučaj: 2x − x = 4 + 1 ⇒ x = 5.", note: "Reši prvu linearnu jednačinu." },
            { work: "Drugi slučaj: 2x − 1 = −x − 4 ⇒ 3x = −3 ⇒ x = −1.", note: "Reši drugu linearnu jednačinu." },
            { work: "Provera: za x = 5, |9| = |9|; za x = −1, |−3| = |3|.", note: "Oba rešenja važe." },
          ],
          answer: "x = 5 ili x = −1",
        },
        {
          problem: "Reši jednačinu |x − 1| + |x − 3| = 4.",
          steps: [
            { work: "Nule izraza pod apsolutnim vrednostima su x = 1 i x = 3, pa brojevnu pravu delimo na tri intervala.", note: "Na svakom intervalu znak je stalan." },
            { work: "Za x ≤ 1: (1 − x) + (3 − x) = 4 ⇒ 4 − 2x = 4 ⇒ x = 0, što pripada intervalu.", note: "0 ≤ 1, pa je 0 rešenje." },
            { work: "Za 1 ≤ x ≤ 3: (x − 1) + (3 − x) = 2 ≠ 4, pa nema rešenja u ovom intervalu.", note: "Zbir je stalno 2." },
            { work: "Za x ≥ 3: (x − 1) + (x − 3) = 4 ⇒ 2x − 4 = 4 ⇒ x = 4, što pripada intervalu.", note: "4 ≥ 3, pa je 4 rešenje." },
            { work: "Provera: |0 − 1| + |0 − 3| = 1 + 3 = 4 i |4 − 1| + |4 − 3| = 3 + 1 = 4.", note: "Oba rešenja važe." },
          ],
          answer: "x = 0 ili x = 4",
        },
      ],
      watchOut: [
        "|A| = b sa negativnim b nema rešenja: |x + 1| = −3 nije moguće, jer je apsolutna vrednost uvek ≥ 0.",
        "Kod |x − 3| = 5 rešenja su x = 8 i x = −2; nije rešenje samo x = 8, jer apsolutna vrednost briše znak.",
        "Kada razmatraš interval, dobijeno rešenje mora pripadati tom intervalu: kod |x − 1| + |x − 3| = 4 rešenje x = 0 važi samo u intervalu x ≤ 1.",
      ],
      keyPoints: [
        "|A| = b (b > 0) ⇔ A = b ili A = −b; za b < 0 nema rešenja.",
        "|x − a| je rastojanje od a; |x − a| = d daje x = a ± d.",
        "|A| = |B| ⇔ A = B ili A = −B.",
        "Više apsolutnih vrednosti: podeli na intervale po nulama izraza i proveri kandidate.",
      ],
      quiz: [
        {
          prompt: "Reši jednačinu |x − 4| = 7. Koliko je najmanje rešenje?",
          answer: "-3",
          kind: "integer",
          explanation: "x − 4 = 7 ili x − 4 = −7, pa je x = 11 ili x = −3; najmanje rešenje je −3.",
          steps: ["x − 4 = 7 ⇒ x = 11.", "x − 4 = −7 ⇒ x = −3, što je najmanje rešenje."],
        },
        {
          prompt: "Koliko rešenja ima jednačina |2x + 1| = −4?",
          answer: "0",
          options: ["1", "2", "beskonačno mnogo", "0"],
          explanation: "Apsolutna vrednost ne može biti negativna, pa jednačina nema rešenja.",
          steps: ["Za svako x važi |2x + 1| ≥ 0.", "Ne može biti jednako −4, pa je skup rešenja ∅."],
        },
        {
          prompt: "Reši jednačinu |x + 2| = |x − 6|. Koliko je x?",
          answer: "2",
          kind: "integer",
          explanation: "x + 2 = −(x − 6) ⇒ 2x = 4 ⇒ x = 2; drugi slučaj x + 2 = x − 6 nema rešenja.",
          steps: ["|A| = |B| ⇔ A = B ili A = −B.", "x + 2 = x − 6 daje 2 = −6, nemoguće; x + 2 = −x + 6 daje 2x = 4, x = 2.", "Provera: |4| = |−4| = 4."],
        },
        {
          prompt: "Skup rešenja jednačine |x + 3| = 2 je:",
          answer: "{−1, −5}",
          options: ["{−1, −5}", "{−1, 5}", "{1, −5}", "{1, 5}"],
          explanation: "x + 3 = 2 ⇒ x = −1 ili x + 3 = −2 ⇒ x = −5.",
          steps: ["x + 3 = 2 ⇒ x = −1.", "x + 3 = −2 ⇒ x = −5, pa je skup rešenja {−1, −5}."],
        },
        {
          prompt: "Za koje x važi |x| = x?",
          answer: "za svako x ≥ 0",
          options: ["samo za x = 0", "za svako x ≥ 0", "za svako x ≤ 0", "ni za jedno x"],
          explanation: "Apsolutna vrednost broja jednaka je samom broju upravo kada je broj nenegativan, dakle za x ≥ 0.",
          steps: ["Po definiciji |x| = x za x ≥ 0.", "Za x < 0 važi |x| = −x ≠ x, pa uslov važi samo za x ≥ 0."],
        },
      ],
    },
    {
      slug: "iracionalne-jednacine",
      unitId: "s1-jednacine",
      title: "Iracionalne jednačine",
      summary: "Naučićeš da rešavaš iracionalne jednačine kvadriranjem, uz obavezno proveravanje zbog mogućih stranih rešenja.",
      plainTalk:
        "Iracionalna jednačina je jednačina u kojoj se nepoznata nalazi pod korenom, na primer √(x + 3) = x − 1. Rešavamo je tako što koren ostavimo na jednoj strani, a ostale članove prebacimo na drugu, pa obe strane kvadriramo. Kvadriranje može da „stvori“ lažna rešenja koja ne zadovoljavaju polaznu jednačinu, pa je provera uvrštavanjem obavezan deo postupka. Kod jednačina sa dva korena jedan koren izolujemo i kvadriramo, sredimo, pa po potrebi ponovimo postupak.",
      why: "Iracionalne jednačine se javljaju u geometriji, fizici i inženjerstvu, na primer pri izračunavanju rastojanja, brzine ili vremena iz formula sa korenom.",
      uses: [
        "Rešavanje geometrijskih zadataka sa korenima dužina",
        "Izračunavanje vremena i brzine iz formula sa korenom",
        "Rešavanje jednačina u analizi i numeričkim metodama",
      ],
      notes: [
        {
          title: "Iracionalna jednačina",
          text: "Iracionalna jednačina je jednačina u kojoj se nepoznata pojavljuje pod korenom, najčešće kvadratnim. Domen jednačine određuju uslovi da su svi izrazi pod parnim korenima nenegativni.",
          formula: "√(A(x)) = B(x) · uslov: A(x) ≥ 0",
        },
        {
          title: "Kvadriranje jednačine",
          text: "Kada je jedna strana jednačine oblik √A, a druga B, kvadriramo obe strane i dobijamo A = B². Kvadriranje nije ekvivalentna transformacija u opštem slučaju, jer mogu nastati rešenja koja ne zadovoljavaju polaznu jednačinu.",
          formula: "√A = B ⇒ A = B²",
        },
        {
          title: "Strana rešenja (ekstrane)",
          text: "Rešenja dobijena kvadriranjem koja ne zadovoljavaju polaznu jednačinu nazivamo stranim rešenjima. Zato svako kandidatsko rešenje moramo uvrstiti u originalnu jednačinu i zadržati samo ona koja je zadovoljavaju.",
          formula: "kandidat x₀: uvrsti u √A(x) = B(x); zadrži samo ako je jednakost tačna",
        },
        {
          title: "Uslovi i provera",
          text: "Ponekad možemo unapred zapisati uslove: izraz pod korenom mora biti nenegativan, a desna strana jednačine √A = B mora biti nenegativna. Ipak, provera uvrštavanjem ostaje najsigurniji način da se otklone strana rešenja.",
          formula: "√A = B ⇒ A ≥ 0, B ≥ 0 i A = B²",
        },
        {
          title: "Dva korena",
          text: "Kod jednačine sa dva korena, √A + √B = C, jedan koren prebacimo na drugu stranu, kvadriramo, sredimo i po potrebi još jednom kvadriramo. Posle svakog kvadriranja obavezno proveravamo kandidate u polaznoj jednačini.",
          formula: "√A + √B = C ⇒ √A = C − √B ⇒ A = (C − √B)² ⇒ …",
        },
      ],
      examples: [
        {
          problem: "Reši jednačinu √(2x + 3) = x.",
          steps: [
            { work: "Kvadriraj obe strane: 2x + 3 = x².", note: "Koren je već izolovan." },
            { work: "x² − 2x − 3 = 0 ⇒ (x − 3)(x + 1) = 0, pa je x = 3 ili x = −1.", note: "Sredi i rastavi kvadratnu jednačinu." },
            { work: "Provera za x = 3: √(2 · 3 + 3) = √9 = 3 = x, važi.", note: "Prvo rešenje je pravo." },
            { work: "Provera za x = −1: √(2 · (−1) + 3) = √1 = 1 ≠ −1, ne važi.", note: "x = −1 je strano rešenje." },
          ],
          answer: "x = 3 (x = −1 je strano rešenje)",
        },
        {
          problem: "Reši jednačinu √(x + 7) − 1 = x.",
          steps: [
            { work: "Izoluj koren: √(x + 7) = x + 1.", note: "Prebaci −1 na desnu stranu." },
            { work: "Kvadriraj: x + 7 = x² + 2x + 1.", note: "Kvadrat zbira na desnoj strani." },
            { work: "x² + x − 6 = 0 ⇒ (x + 3)(x − 2) = 0, pa je x = −3 ili x = 2.", note: "Sredi na nulu." },
            { work: "Provera: za x = −3, √4 − 1 = 1 ≠ −3 (strano); za x = 2, √9 − 1 = 2, važi.", note: "Odbaci strano rešenje." },
          ],
          answer: "x = 2",
        },
        {
          problem: "Reši jednačinu √(x + 10) + √(x + 3) = 7.",
          steps: [
            { work: "Prebaci drugi koren: √(x + 10) = 7 − √(x + 3).", note: "Izoluj jedan koren." },
            { work: "Kvadriraj: x + 10 = 49 − 14√(x + 3) + x + 3.", note: "Kvadrat razlike na desnoj strani." },
            { work: "Sredi: 14√(x + 3) = 42, pa je √(x + 3) = 3.", note: "Ostao je još jedan koren." },
            { work: "Kvadriraj još jednom: x + 3 = 9 ⇒ x = 6.", note: "Reši linearnu jednačinu." },
            { work: "Provera: √16 + √9 = 4 + 3 = 7, važi.", note: "Rešenje je pravo." },
          ],
          answer: "x = 6",
        },
      ],
      watchOut: [
        "Kvadriranjem se mogu dobiti strana rešenja, pa provera nije opciona: √(2x + 3) = x daje x = −1, ali √1 = 1 ≠ −1.",
        "(a + b)² nije a² + b²: kod kvadriranja √(x + 10) = 7 − √(x + 3) dobija se 49 − 14√(x + 3) + (x + 3).",
        "Pre kvadriranja koren treba izolovati na jednoj strani; ako na obe strane ima po jedan koren, jedan prebaci na drugu stranu.",
      ],
      keyPoints: [
        "Iracionalna jednačina: nepoznata je pod korenom.",
        "Izoluj koren, pa kvadriraj obe strane (po potrebi više puta).",
        "Kvadriranje može dati strana rešenja — provera je obavezna.",
        "Kod √A = B mora biti A ≥ 0 i B ≥ 0.",
      ],
      quiz: [
        {
          prompt: "Jednačina √(x + 2) = x ima realno rešenje. Koliko je x?",
          answer: "2",
          kind: "integer",
          explanation: "Kvadriraj: x + 2 = x² ⇒ x² − x − 2 = 0 ⇒ x = 2 ili x = −1; provera odbacuje x = −1, pa je x = 2.",
          steps: ["x² − x − 2 = 0 ⇒ (x − 2)(x + 1) = 0 ⇒ x = 2 ili x = −1.", "Provera: √(2 + 2) = 2 važi; √(−1 + 2) = 1 ≠ −1, pa je x = 2."],
        },
        {
          prompt: "Reši jednačinu √(3x + 1) = x − 1.",
          answer: "x = 5",
          options: ["x = 0", "x = 0 ili x = 5", "x = 5", "nema rešenja"],
          explanation: "Kvadriranjem: 3x + 1 = x² − 2x + 1 ⇒ x² − 5x = 0 ⇒ x = 0 ili x = 5; provera pokazuje da x = 0 ne važi, pa je rešenje samo x = 5.",
          steps: ["Kvadriraj: 3x + 1 = (x − 1)² = x² − 2x + 1.", "x² − 5x = 0 ⇒ x(x − 5) = 0 ⇒ x = 0 ili x = 5.", "Provera: x = 0 daje 1 = −1 (ne važi); x = 5 daje √16 = 4 (važi)."],
        },
        {
          prompt: "Koliko rešenja ima jednačina √(x + 4) = −2?",
          answer: "0",
          options: ["1", "2", "beskonačno mnogo", "0"],
          explanation: "Kvadratni koren je uvek nenegativan, pa ne može biti jednak −2; jednačina nema rešenja.",
          steps: ["√(x + 4) ≥ 0 za svako x iz domena.", "Ne može biti −2, pa je skup rešenja prazan."],
        },
        {
          prompt: "Reši jednačinu √(2x − 1) = 3. Koliko je x?",
          answer: "5",
          kind: "integer",
          explanation: "Kvadriraj: 2x − 1 = 9 ⇒ 2x = 10 ⇒ x = 5; provera √9 = 3.",
          steps: ["Kvadriraj: 2x − 1 = 3² = 9.", "2x = 10 ⇒ x = 5; provera √(10 − 1) = 3."],
        },
        {
          prompt: "Šta je obavezno uraditi nakon kvadriranja iracionalne jednačine?",
          answer: "Proveriti kandidate uvrštavanjem u polaznu jednačinu",
          options: ["Proveriti kandidate uvrštavanjem u polaznu jednačinu", "Odrediti diskriminantu", "Podeliti jednačinu nepoznatom", "Pomnožiti jednačinu imeniocem"],
          explanation: "Kvadriranje može stvoriti strana rešenja, pa se svaki kandidat mora proveriti u polaznoj jednačini.",
          steps: ["Kvadriranje nije ekvivalentna transformacija: može dovesti do lažnih rešenja.", "Zato se dobijena rešenja uvrštavaju u originalnu jednačinu i zadržavaju samo prava."],
        },
      ],
    },
    {
      slug: "pojam-funkcije-domen-i-kodomen",
      unitId: "s1-funkcije",
      title: "Pojam funkcije, domen i kodomen",
      summary: "Naučićeš šta je funkcija, kako se zapisuju domen, kodomen i slika, kako se čita grafik i proverava da li relacija jeste funkcija.",
      plainTalk:
        "Funkcija je pravilo koje svakom elementu iz jednog skupa, domena, pridružuje tačno jedan element iz drugog skupa, kodomena. Domen je skup svih dozvoljenih ulaza, a slika funkcije je skup svih izlaza koji se zaista dobijaju. Grafik funkcije u ravni čine sve tačke (x, f(x)); pomoću testa vertikalne prave lako proverimo da li je neka kriva grafik funkcije — svaka vertikalna prava sme da je seče u najviše jednoj tački. Funkcije možemo zadavati formulom, tabelom, grafikom ili opisno.",
      why: "Pojam funkcije je jezik kojim opisujemo zavisnosti u prirodi, tehnici i ekonomiji, pa je razumevanje domena, kodomena i grafika osnova za sve dalje lekcije o funkcijama.",
      uses: [
        "Modelovanje zavisnosti cene od količine robe",
        "Čitanje grafika temperature i drugih podataka kroz vreme",
        "Programiranje funkcija koje mapiraju ulaze u izlaze",
      ],
      notes: [
        {
          title: "Definicija funkcije",
          text: "Funkcija f iz skupa A u skup B pridružuje svakom elementu x iz A tačno jedan element f(x) iz B. Skup A je domen, skup B je kodomen, a skup svih vrednosti f(x) koje se zaista dobijaju naziva se slika funkcije.",
          formula: "f: A → B · x ↦ f(x) · slika = {f(x) | x ∈ A} ⊆ B",
        },
        {
          title: "Jednakost funkcija i nule",
          text: "Dve funkcije su jednake ako imaju isti domen i ako za svako x iz domena daju istu vrednost. Nula funkcije je broj x iz domena za koji je f(x) = 0; na grafiku je to presek sa x-osom.",
          formula: "f = g ⇔ D(f) = D(g) ∧ f(x) = g(x) ∀x · f(x₀) = 0 ⇔ x₀ je nula",
        },
        {
          title: "Grafik i test vertikalne prave",
          text: "Grafik funkcije je skup tačaka (x, f(x)) u koordinatnoj ravni. Kriva je grafik neke funkcije ako svaka vertikalna prava seče krivu u najviše jednoj tački, jer svakom x odgovara najviše jedna vrednost f(x).",
          formula: "(x, y) ∈ grafik ⇔ y = f(x)",
        },
        {
          title: "Domen funkcije zadate formulom",
          text: "Kod funkcije zadate formulom domen je najširi skup realnih brojeva za koje izraz ima smisla. Imenilac mora biti različit od nule, a izraz pod parnim korenom mora biti nenegativan.",
          formula: "D(f) = {x ∈ ℝ | izraz f(x) je definisan}",
        },
        {
          title: "Kodomen i slika",
          text: "Kodomen je skup u koji funkcija sme da slika, a slika je njegov podskup koji se zaista postiže. Na primer, za f(x) = x² sa kodomenom ℝ, slika je [0, ∞) jer kvadrat nikada nije negativan.",
          formula: "f(x) = x²: D = ℝ, kodomen = ℝ, slika = [0, ∞)",
        },
      ],
      examples: [
        {
          problem: "Data je funkcija f(x) = (x − 1)/(x + 2). Odredi domen i izračunaj f(0) i f(4).",
          steps: [
            { work: "Imenilac ne sme biti nula: x + 2 ≠ 0 ⇒ x ≠ −2, pa je D = ℝ \\ {−2}.", note: "Najširi realan domen." },
            { work: "f(0) = (0 − 1)/(0 + 2) = −1/2.", note: "Uvrsti x = 0." },
            { work: "f(4) = (4 − 1)/(4 + 2) = 3/6 = 1/2.", note: "Uvrsti x = 4." },
          ],
          answer: "D = ℝ \\ {−2}, f(0) = −1/2, f(4) = 1/2",
        },
        {
          problem: "Odredi domen funkcije f(x) = √(5 − x) i izračunaj f(1).",
          steps: [
            { work: "5 − x ≥ 0 ⇒ x ≤ 5.", note: "Izraz pod korenom mora biti nenegativan." },
            { work: "Domen je (−∞, 5].", note: "Svi realni brojevi do 5, uključujući 5." },
            { work: "f(1) = √(5 − 1) = √4 = 2.", note: "Uvrsti x = 1." },
          ],
          answer: "D = (−∞, 5], f(1) = 2",
        },
        {
          problem: "Data je relacija sa skupa {1, 2, 3} u skup {2, 5, 7}: elementu 1 pridruženi su 2 i 5, elementu 2 pridruženo je 7, a elementu 3 ništa. Da li je ova relacija funkcija?",
          steps: [
            { work: "Elementu 1 pridružena su dva različita elementa (2 i 5), pa krši pravilo da svakom elementu domena odgovara tačno jedan.", note: "Prvi razlog." },
            { work: "Elementu 3 nije pridružen nijedan element, što takođe krši definiciju funkcije sa domenom {1, 2, 3}.", note: "Drugi razlog." },
            { work: "Zaključak: relacija nije funkcija.", note: "Moraju biti ispunjena oba uslova." },
          ],
          answer: "Nije funkcija.",
        },
      ],
      watchOut: [
        "Funkcija ne mora biti „formula“: važno je samo da svakom elementu domena odgovara tačno jedan element kodomena; dva različita x mogu imati istu sliku.",
        "Kod domena ne zaboravi nijedan uslov: imenilac ≠ 0, izraz pod parnim korenom ≥ 0, a kod logaritma argument > 0.",
        "Kod f(x) = (x² − 1)/(x − 1) domen je ℝ \\ {1}, iako se izraz može skratiti na x + 1; domen se čita iz polaznog zapisa.",
      ],
      keyPoints: [
        "Funkcija: svakom x iz domena odgovara tačno jedan f(x).",
        "Domen = dozvoljeni ulazi; kodomen = ciljni skup; slika ⊆ kodomen.",
        "Test vertikalne prave: svaka vertikalna prava seče grafik najviše jednom.",
        "Domen formule: imenilac ≠ 0, koren ≥ 0.",
      ],
      quiz: [
        {
          prompt: "Koja relacija predstavlja funkciju sa skupa {1, 2} u skup {3, 4, 5}?",
          answer: "(1, 4), (2, 5)",
          options: ["(1, 3), (1, 4), (2, 5)", "(1, 4), (2, 5)", "(1, 3), (2, 3), (2, 4)", "(1, 3), (2, 4), (2, 5)"],
          explanation: "Samo relacija (1, 4), (2, 5) svakom elementu domena (1 i 2) pridružuje tačno jedan element; ostale nekom elementu daju više slika.",
          steps: ["Proveri svaki element domena: mora imati tačno jednu sliku.", "U (1, 4), (2, 5) elementi 1 i 2 imaju po jednu sliku, pa je to funkcija."],
        },
        {
          prompt: "Data je funkcija f(x) = 2x² − 3x + 1. Koliko je f(2)?",
          answer: "3",
          kind: "integer",
          explanation: "f(2) = 2 · 4 − 3 · 2 + 1 = 8 − 6 + 1 = 3.",
          steps: ["Uvrsti x = 2: f(2) = 2 · 2² − 3 · 2 + 1.", "Izračunaj: 8 − 6 + 1 = 3."],
        },
        {
          prompt: "Domen funkcije f(x) = √(x + 3) je:",
          answer: "[−3, ∞)",
          options: ["(−3, ∞)", "(−∞, −3]", "[−3, ∞)", "[3, ∞)"],
          explanation: "Izraz pod korenom mora biti nenegativan: x + 3 ≥ 0 ⇒ x ≥ −3, pa je domen [−3, ∞).",
          steps: ["Postavi uslov x + 3 ≥ 0.", "x ≥ −3, dakle D = [−3, ∞)."],
        },
        {
          prompt: "Koliko nula ima funkcija f(x) = x² − 5x + 6?",
          answer: "2",
          kind: "integer",
          explanation: "f(x) = 0 ⇒ x² − 5x + 6 = 0 ⇒ (x − 2)(x − 3) = 0, pa su nule x = 2 i x = 3, ukupno dve.",
          steps: ["Reši x² − 5x + 6 = 0.", "Rastavi (x − 2)(x − 3) = 0 ⇒ x = 2 ili x = 3, dakle dve nule."],
        },
        {
          prompt: "Za funkciju f(x) = x² sa domenom ℝ i kodomenom ℝ, slika je:",
          answer: "[0, ∞)",
          options: ["ℝ", "(−∞, 0]", "(0, ∞)", "[0, ∞)"],
          explanation: "Kvadrat realnog broja uvek je nenegativan i svaki nenegativan broj y je y = (√y)², pa je slika [0, ∞).",
          steps: ["Za svako realno x važi x² ≥ 0, pa je slika podskup skupa [0, ∞).", "Za svako y ≥ 0 važi y = (√y)², pa se svaki nenegativan broj postiže; slika je [0, ∞)."],
        },
      ],
    },
    {
      slug: "linearna-funkcija-i-nagib-prave",
      unitId: "s1-funkcije",
      title: "Linearna funkcija i nagib prave",
      summary: "Naučićeš linearnu funkciju y = kx + n, značenje nagiba i odsečka, jednačinu prave kroz dve tačke i uslove za paralelnost i normalnost.",
      plainTalk:
        "Linearna funkcija ima oblik y = kx + n, a njen grafik je prava linija. Broj n je y-odsečak — vrednost u kojoj prava seče y-osu — dok je k nagib: govori koliko se y promeni kada se x poveća za 1. Ako je k > 0, prava raste, ako je k < 0 opada, a ako je k = 0, horizontalna je. Kroz dve zadata tačke prolazi tačno jedna prava, a njen nagib računamo kao k = (y₂ − y₁)/(x₂ − x₁), dok su dve prave paralelne ako imaju jednake nagibe, odnosno normalne ako je proizvod njihovih nagiba −1.",
      why: "Linearne funkcije opisuju ravnomernu promenu — cenu po kilometru, brzinu, temperaturu — a nagib prave je osnovni pojam za razumevanje izvoda u višim razredima.",
      uses: [
        "Izračunavanje troškova vožnje taksijem ili potrošnje interneta",
        "Određivanje nagiba terena i krovne ravni u građevini",
        "Linearna interpolacija između dve poznate tačke",
      ],
      notes: [
        {
          title: "Linearna funkcija",
          text: "Linearna funkcija je funkcija oblika f(x) = kx + n, gde su k i n realni brojevi. Njen grafik je prava linija, a za crtanje je dovoljno naći dve tačke, na primer preseke sa koordinatnim osama.",
          formula: "f(x) = kx + n · f(0) = n · nula: x = −[[n/k]] (k ≠ 0)",
        },
        {
          title: "Nagib i značenje",
          text: "Koeficijent k je nagib prave i jednak je promeni vrednosti y kada se x poveća za 1. Ako je k > 0 funkcija raste, ako je k < 0 opada, a za k = 0 funkcija je konstantna. Koeficijent n je vrednost funkcije za x = 0, pa prava seče y-osu u tački (0, n).",
          formula: "k = [[y₂ − y₁/x₂ − x₁]] = [[Δy/Δx]]",
        },
        {
          title: "Jednačina prave kroz dve tačke",
          text: "Prava kroz tačke A(x₁, y₁) i B(x₂, y₂) ima nagib k = (y₂ − y₁)/(x₂ − x₁), uz x₁ ≠ x₂. Zatim iz y = kx + n odredimo n uvrštavanjem koordinata jedne tačke. Ako je x₁ = x₂, prava je vertikalna i nije grafik funkcije.",
          formula: "k = [[y₂ − y₁/x₂ − x₁]], n = y₁ − kx₁",
        },
        {
          title: "Paralelne i normalne prave",
          text: "Dve prave sa jednačinama y = k₁x + n₁ i y = k₂x + n₂ su paralelne ako su im nagibi jednaki, a normalne (upravne) ako je proizvod njihovih nagiba jednak −1.",
          formula: "p ∥ q ⇔ k₁ = k₂ · p ⊥ q ⇔ k₁ · k₂ = −1",
        },
        {
          title: "Presek dve prave",
          text: "Presek dve prave nalazimo rešavanjem sistema njihovih jednačina. Ako je presek sa x-osom (nula funkcije), rešavamo f(x) = 0, a presek sa y-osom je uvek tačka (0, n).",
          formula: "f(x) = 0 ⇒ x = −[[n/k]]; f(0) = n",
        },
      ],
      examples: [
        {
          problem: "Odredi jednačinu prave koja prolazi kroz tačke A(1, 2) i B(3, 8).",
          steps: [
            { work: "Nagib: k = (8 − 2)/(3 − 1) = 6/2 = 3.", note: "Razlika y-koordinata kroz razliku x-koordinata." },
            { work: "Iz y = kx + n i tačke A(1, 2): 2 = 3 · 1 + n ⇒ n = −1.", note: "Uvrsti koordinate tačke A." },
            { work: "Prava je y = 3x − 1; provera za B: 3 · 3 − 1 = 8.", note: "Tačka B zadovoljava jednačinu." },
          ],
          answer: "y = 3x − 1",
        },
        {
          problem: "Data je prava p: y = 2x + 3. Odredi jednačinu prave q koja je normalna na p i prolazi kroz tačku M(4, 1).",
          steps: [
            { work: "2 · k_q = −1 ⇒ k_q = −1/2.", note: "Uslov normalnosti k_p · k_q = −1." },
            { work: "1 = (−1/2) · 4 + n ⇒ 1 = −2 + n ⇒ n = 3.", note: "Uvrsti koordinate tačke M." },
            { work: "Prava q je y = −x/2 + 3, odnosno y = −0,5x + 3.", note: "Provera: (−1/2) · 2 = −1." },
          ],
          answer: "y = −x/2 + 3",
        },
        {
          problem: "Opiši grafik funkcije f(x) = −2x + 4 i odredi njenu nulu i presek sa y-osom.",
          steps: [
            { work: "Presek sa y-osom: f(0) = 4, tačka (0, 4).", note: "n = 4." },
            { work: "Nula: −2x + 4 = 0 ⇒ x = 2, tačka (2, 0).", note: "Reši f(x) = 0." },
            { work: "Pošto je k = −2 < 0, funkcija opada; prava kroz (0, 4) i (2, 0) je grafik.", note: "Dve tačke određuju pravu." },
          ],
          answer: "Nula x = 2, presek sa y-osom (0, 4), funkcija opada.",
        },
      ],
      watchOut: [
        "Nagib je (y₂ − y₁)/(x₂ − x₁), a ne obrnuto: za A(1, 2) i B(3, 8) nagib je (8 − 2)/(3 − 1) = 3.",
        "Uslov normalnosti je proizvod nagiba −1, a ne njihov zbir ili jednakost: prava normalna na y = 2x + 3 ima nagib −1/2.",
        "Vertikalna prava x = c nije grafik linearne funkcije y = kx + n, jer nema oblik funkcije i njen nagib nije definisan.",
      ],
      keyPoints: [
        "f(x) = kx + n; grafik je prava, n je y-odsečak.",
        "k > 0 raste, k < 0 opada, k = 0 konstantna.",
        "k = (y₂ − y₁)/(x₂ − x₁), n = y₁ − kx₁.",
        "Paralelne: k₁ = k₂; normalne: k₁k₂ = −1.",
      ],
      quiz: [
        {
          prompt: "Data je funkcija f(x) = 3x − 12. Kolika je njena nula?",
          answer: "4",
          kind: "integer",
          explanation: "Nula je rešenje 3x − 12 = 0, pa je x = 4.",
          steps: ["Postavi f(x) = 0: 3x − 12 = 0.", "3x = 12 ⇒ x = 4."],
        },
        {
          prompt: "Nagib prave kroz tačke A(−1, 2) i B(3, 10) je:",
          answer: "2",
          options: ["2", "−2", "1/2", "8"],
          explanation: "k = (10 − 2)/(3 − (−1)) = 8/4 = 2.",
          steps: ["Primeni k = (y₂ − y₁)/(x₂ − x₁).", "k = (10 − 2)/(3 + 1) = 8/4 = 2."],
        },
        {
          prompt: "Prava normalna na pravu y = (1/2)x + 1 ima nagib:",
          answer: "−2",
          options: ["1/2", "−2", "−1/2", "2"],
          explanation: "Proizvod nagiba normalnih pravih je −1: (1/2) · k = −1 ⇒ k = −2.",
          steps: ["Uslov normalnosti: k₁ · k₂ = −1.", "(1/2) · k₂ = −1 ⇒ k₂ = −2."],
        },
        {
          prompt: "Prava y = kx + 3 prolazi kroz tačku (2, 11). Koliko je k?",
          answer: "4",
          kind: "integer",
          explanation: "Uvrsti (2, 11): 11 = 2k + 3 ⇒ 2k = 8 ⇒ k = 4.",
          steps: ["Zameni x = 2, y = 11: 11 = k · 2 + 3.", "2k = 8 ⇒ k = 4."],
        },
        {
          prompt: "Koja je jednačina prave paralelne sa y = −3x + 2 koja prolazi kroz tačku (0, 5)?",
          answer: "y = −3x + 5",
          options: ["y = 3x + 5", "y = −3x − 5", "y = −3x + 5", "y = (1/3)x + 5"],
          explanation: "Paralelna prava ima isti nagib k = −3, a pošto prolazi kroz (0, 5), y-odsečak je n = 5, pa je y = −3x + 5.",
          steps: ["Paralelnost ⇒ k = −3, pa je y = −3x + n.", "Tačka (0, 5) daje n = 5, pa je y = −3x + 5."],
        },
      ],
    },
    {
      slug: "kvadratna-funkcija-i-teme-parabole",
      unitId: "s1-funkcije",
      title: "Kvadratna funkcija i teme parabole",
      summary: "Naučićeš osobine kvadratne funkcije f(x) = ax² + bx + c, koordinate temena parabole, oblik i položaj grafika.",
      plainTalk:
        "Kvadratna funkcija je oblika f(x) = ax² + bx + c, gde je a ≠ 0, a njen grafik je parabola. Ako je a > 0 parabola je okrenuta nagore i ima najnižu tačku — teme, dok je za a < 0 okrenuta nadole i teme je najviša tačka. Teme se najlakše nalazi iz oblika f(x) = a(x − p)² + q, jer je teme u tački (p, q), a može i formulom x₀ = −b/(2a), y₀ = f(x₀). Nule funkcije su preseci parabole sa x-osom i nalazimo ih rešavanjem jednačine f(x) = 0.",
      why: "Kvadratna funkcija opisuje putanju projektila, oblik mostova i antena, ali i ekonomičnost proizvodnje, pa je poznavanje temena i nula osnova za optimizaciju i analizu.",
      uses: [
        "Određivanje maksimalne visine projektila ili loptice",
        "Nalaženje najmanjeg troška ili najvećeg profita",
        "Projektovanje paraboličnih lukova, mostova i reflektora",
      ],
      notes: [
        {
          title: "Kvadratna funkcija i parabola",
          text: "Kvadratna funkcija je oblika f(x) = ax² + bx + c, gde je a ≠ 0. Njen grafik je parabola koja je nadole okrenuta ako je a < 0, a nagore ako je a > 0. Što je |a| veći, parabola je uža.",
          formula: "f(x) = ax² + bx + c, a ≠ 0",
        },
        {
          title: "Teme parabole",
          text: "Teme parabole je tačka u kojoj parabola menja smer i u kojoj funkcija dostiže minimum (a > 0) ili maksimum (a < 0). X-koordinata temena je x₀ = −b/(2a), a y-koordinata je y₀ = f(x₀).",
          formula: "T = (−[[b/2a]], f(−[[b/2a]])) = (−[[b/2a]], [[4ac − b²/4a]])",
        },
        {
          title: "Oblici kvadratne funkcije",
          text: "Pored opšteg oblika, koristimo i temeni oblik f(x) = a(x − p)² + q, u kome se koordinate temena (p, q) čitaju direktno, i faktorisani oblik f(x) = a(x − x₁)(x − x₂) kada su poznate nule x₁ i x₂. Sva tri oblika opisuju istu funkciju.",
          formula: "f(x) = a(x − p)² + q · f(x) = a(x − x₁)(x − x₂)",
        },
        {
          title: "Nule i presek sa y-osom",
          text: "Nule funkcije su rešenja jednačine ax² + bx + c = 0 i presesi grafika sa x-osom, a ima ih dva, jedan ili nijedan u zavisnosti od diskriminante. Presek sa y-osom uvek je tačka (0, c), jer je f(0) = c.",
          formula: "f(0) = c · D = b² − 4ac",
        },
        {
          title: "Osa simetrije",
          text: "Parabola je simetrična u odnosu na pravu x = x₀ koja prolazi kroz teme. Ako funkcija ima dve nule x₁ i x₂, one su simetrične u odnosu na tu pravu, pa je njihov zbir −b/a i važi x₀ = (x₁ + x₂)/2.",
          formula: "x = −[[b/2a]] = [[x₁ + x₂/2]]",
        },
      ],
      examples: [
        {
          problem: "Za funkciju f(x) = x² − 4x + 3 odredi teme, osu simetrije i nule.",
          steps: [
            { work: "x₀ = −b/(2a) = 4/2 = 2.", note: "a = 1, b = −4." },
            { work: "y₀ = f(2) = 4 − 8 + 3 = −1, pa je teme T(2, −1).", note: "Uvrsti x₀ u formulu funkcije." },
            { work: "x² − 4x + 3 = 0 ⇒ (x − 1)(x − 3) = 0 ⇒ x₁ = 1, x₂ = 3.", note: "Nule su presesi sa x-osom." },
            { work: "Osa simetrije je x = 2, a pošto je a = 1 > 0 parabola je okrenuta nagore.", note: "Nule su simetrične u odnosu na x = 2." },
          ],
          answer: "Teme T(2, −1), osa x = 2, nule x₁ = 1 i x₂ = 3",
        },
        {
          problem: "Dat je temeni oblik f(x) = −(x + 1)² + 4. Odredi teme, nule i presek sa y-osom.",
          steps: [
            { work: "Iz oblika a(x − p)² + q čitamo p = −1, q = 4, pa je teme T(−1, 4).", note: "x + 1 = x − (−1)." },
            { work: "−(x + 1)² + 4 = 0 ⇒ (x + 1)² = 4 ⇒ x + 1 = ±2, pa je x = 1 ili x = −3.", note: "Reši jednačinu f(x) = 0." },
            { work: "f(0) = −(1)² + 4 = 3, pa je presek sa y-osom (0, 3).", note: "Uvrsti x = 0." },
            { work: "a = −1 < 0, pa je parabola okrenuta nadole i u temenu je maksimum 4.", note: "Teme je najviša tačka." },
          ],
          answer: "Teme T(−1, 4), nule −3 i 1, presek sa y-osom (0, 3)",
        },
        {
          problem: "Odredi koeficijente b i c tako da parabola y = x² + bx + c ima teme u tački T(1, −4).",
          steps: [
            { work: "x₀ = −b/(2a) = 1 ⇒ −b/2 = 1 ⇒ b = −2.", note: "a = 1." },
            { work: "y₀ = f(1) = 1 + b + c = −4; sa b = −2: 1 − 2 + c = −4 ⇒ c = −3.", note: "Uvrsti teme u formulu." },
            { work: "Provera: f(x) = x² − 2x − 3 = (x − 1)² − 4, pa je teme zaista (1, −4).", note: "Kompletan kvadrat potvrđuje rezultat." },
          ],
          answer: "b = −2, c = −3",
        },
        {
          problem: "Loptica je izbačena sa visine i njena visina u metrima posle t sekundi data je sa h(t) = −5t² + 20t + 1. Kada loptica dostiže najveću visinu i kolika je ta visina?",
          steps: [
            { work: "t₀ = −b/(2a) = −20/(2 · (−5)) = 2 sekunde.", note: "Teme po vremenu." },
            { work: "h(2) = −5 · 4 + 20 · 2 + 1 = −20 + 40 + 1 = 21 metar.", note: "Uvrsti t = 2." },
            { work: "Pošto je a = −5 < 0, parabola je okrenuta nadole, pa je vrednost u temenu zaista maksimum.", note: "Maksimalna visina je 21 m." },
          ],
          answer: "Posle 2 sekunde, maksimalna visina 21 m",
        },
      ],
      watchOut: [
        "Koordinate temena su T(−b/(2a), f(−b/(2a))); znak minus ispred b ne sme se izgubiti: za f(x) = x² − 4x + 3 važi x₀ = −(−4)/2 = 2.",
        "Iz temenog oblika f(x) = a(x − p)² + q teme je (p, q), pa za f(x) = −(x + 1)² + 4 važi p = −1 (jer je x + 1 = x − (−1)), a ne +1.",
        "a > 0 daje minimum, a a < 0 maksimum u temenu; nemoj mešati smer parabole sa znakom koordinata temena.",
      ],
      keyPoints: [
        "f(x) = ax² + bx + c; a > 0 nagore, a < 0 nadole.",
        "Teme: x₀ = −b/(2a), y₀ = f(x₀); temeni oblik f(x) = a(x − p)² + q.",
        "Nule: rešenja f(x) = 0 (0, 1 ili 2 u zavisnosti od D).",
        "Presek sa y-osom je (0, c), osa simetrije je x = x₀.",
      ],
      quiz: [
        {
          prompt: "Data je funkcija f(x) = x² − 6x + 5. Kolika je x-koordinata temena parabole?",
          answer: "3",
          kind: "integer",
          explanation: "x₀ = −b/(2a) = −(−6)/(2 · 1) = 3.",
          steps: ["Pročitaj a = 1, b = −6.", "x₀ = −b/(2a) = 6/2 = 3."],
        },
        {
          prompt: "Teme parabole y = x² + 4x + 1 je:",
          answer: "(−2, −3)",
          options: ["(2, −3)", "(−2, 3)", "(−4, 1)", "(−2, −3)"],
          explanation: "x₀ = −4/2 = −2, y₀ = (−2)² + 4(−2) + 1 = 4 − 8 + 1 = −3, pa je teme (−2, −3).",
          steps: ["x₀ = −b/(2a) = −4/2 = −2.", "y₀ = f(−2) = 4 − 8 + 1 = −3 ⇒ T(−2, −3)."],
        },
        {
          prompt: "Funkcija f(x) = −2(x − 3)² + 8 dostiže maksimum:",
          answer: "8, za x = 3",
          options: ["8, za x = 3", "8, za x = −3", "3, za x = 8", "−8, za x = 3"],
          explanation: "Iz temenog oblika f(x) = a(x − p)² + q sa a = −2 < 0, p = 3, q = 8, teme je (3, 8) i to je maksimum.",
          steps: ["Prepoznaj temeni oblik: a = −2, p = 3, q = 8.", "a < 0 ⇒ parabola okrenuta nadole ⇒ maksimum je q = 8 u x = p = 3."],
        },
        {
          prompt: "Koliki je zbir nula funkcije f(x) = x² − 7x + 10?",
          answer: "7",
          kind: "integer",
          explanation: "x² − 7x + 10 = (x − 2)(x − 5), nule su 2 i 5, a njihov zbir je 7.",
          steps: ["Rastavi: (x − 2)(x − 5) = 0 ⇒ x₁ = 2, x₂ = 5.", "Zbir: 2 + 5 = 7 (ili Vietova formula −b/a = 7)."],
        },
        {
          prompt: "Parabola y = 2x² − 4x + 5 seče y-osu u tački:",
          answer: "(0, 5)",
          options: ["(0, −4)", "(0, 5)", "(5, 0)", "(0, 2)"],
          explanation: "Presek sa y-osom dobija se za x = 0: f(0) = 2 · 0² − 4 · 0 + 5 = 5, pa je tačka (0, 5).",
          steps: ["Uvrsti x = 0 u f(x) = 2x² − 4x + 5.", "f(0) = 5 ⇒ presek je (0, 5), tj. (0, c)."],
        },
      ],
    },
    {
      slug: "transformacije-grafika",
      unitId: "s1-funkcije",
      title: "Transformacije grafika",
      summary: "Naučićeš kako pomeranje, istezanje i preslikavanje menjaju grafik funkcije i kako iz osnovnog grafika skiciraš složenije funkcije.",
      plainTalk:
        "Grafike možemo praviti od poznatih osnovnih grafika, poput prave, parabole ili apsolutne vrednosti, pomoću nekoliko poteza. Ako funkciji dodamo broj unutar zagrade, f(x − p), grafik se pomera levo ili desno — i to u suprotnom smeru od znaka: f(x − 3) je pomeraj udesno za 3, dok dodavanje broja spolja, f(x) + q, pomera grafik gore ili dole. Množenje spolja, a · f(x), isteže ili sabija grafik po y-osi, a negativno ga preslikava preko x-ose, dok množenje unutra, f(bx), sabija ili isteže po x-osi. Redosled transformacija je važan, pa kod složenijih primera pratimo tačke ključne za osnovni grafik.",
      why: "Transformacije grafika omogućavaju da bez tabela i računanja skiciraš veliki broj funkcija i razumeš kako promena formule utiče na oblik i položaj grafika.",
      uses: [
        "Brzo skiciranje grafika funkcija na ispitu bez tabela",
        "Modelovanje pomeranja i skaliranja signala u inženjerstvu",
        "Analiza uticaja promene parametara u fizičkim zakonima",
      ],
      notes: [
        {
          title: "Translacija (pomeranje)",
          text: "Grafik funkcije y = f(x − p) + q dobija se pomeranjem grafika y = f(x) za p jedinica po x-osi (udesno za p > 0, ulevo za p < 0) i za q jedinica po y-osi (gore za q > 0, dole za q < 0). Ključne tačke (x, y) postaju (x + p, y + q).",
          formula: "y = f(x − p) + q: (x, y) ↦ (x + p, y + q)",
        },
        {
          title: "Istezanje i sabijanje po y-osi",
          text: "Grafik funkcije y = a · f(x) za a > 0 istegnut je po y-osi ako je a > 1, a sabijen ako je 0 < a < 1. Ako je a < 0, grafik se prvo preslika preko x-ose, a zatim istegne ili sabije faktorom |a|. Ključne tačke (x, y) postaju (x, a · y).",
          formula: "y = a · f(x): (x, y) ↦ (x, a · y)",
        },
        {
          title: "Istezanje i sabijanje po x-osi",
          text: "Grafik funkcije y = f(bx) za b > 0 sabijen je po x-osi ako je b > 1, a istegnut ako je 0 < b < 1. Ako je b < 0, vrši se i preslikavanje preko y-ose. Ključne tačke (x, y) postaju (x/b, y).",
          formula: "y = f(bx): (x, y) ↦ ([[x/b]], y)",
        },
        {
          title: "Preslikavanje preko osa",
          text: "Množenje cele funkcije sa −1, odnosno y = −f(x), preslikava grafik preko x-ose (menja znak y-koordinata). Zamena x sa −x, odnosno y = f(−x), preslikava grafik preko y-ose (menja znak x-koordinata).",
          formula: "y = −f(x): (x, y) ↦ (x, −y) · y = f(−x): (x, y) ↦ (−x, y)",
        },
        {
          title: "Apsolutna vrednost u funkciji",
          text: "Grafik y = |f(x)| dobija se tako što se deo grafika y = f(x) iznad x-ose zadrži, a deo ispod x-ose preslika preko x-ose. Kod y = f(|x|) desni deo grafika (za x ≥ 0) se zadržava, a levi se dobija njegovim preslikavanjem preko y-ose.",
          formula: "y = |f(x)|: deo ispod x-ose ↦ iznad · y = f(|x|): f(−x) = f(x)",
        },
      ],
      examples: [
        {
          problem: "Skiciraj grafik funkcije y = (x − 2)² + 3 polazeći od grafika y = x².",
          steps: [
            { work: "Osnovni grafik y = x² je parabola sa temenom u (0, 0).", note: "Polazni grafik." },
            { work: "Zamena x sa x − 2 pomera grafik udesno za 2, pa teme ide u (2, 0).", note: "Translacija po x-osi." },
            { work: "Dodavanje 3 spolja pomera grafik gore za 3, pa je novo teme (2, 3).", note: "Translacija po y-osi." },
            { work: "Grafik je ista parabola okrenuta nagore, sa temenom T(2, 3).", note: "Oblik se ne menja, samo položaj." },
          ],
          answer: "Parabola y = x² pomerena udesno za 2 i gore za 3; teme je T(2, 3).",
        },
        {
          problem: "Opiši kako iz grafika y = |x| nastaje grafik y = −2|x + 1| + 4.",
          steps: [
            { work: "Polazni grafik y = |x| ima teme u (0, 0).", note: "Osnovni grafik." },
            { work: "Zamena x sa x + 1 pomera grafik ulevo za 1: y = |x + 1|, teme u (−1, 0).", note: "Translacija ulevo za 1." },
            { work: "Množenje sa −2 preslikava grafik preko x-ose i isteže ga faktorom 2 po y-osi: y = −2|x + 1|, teme ostaje (−1, 0), a kraci se otvaraju nadole.", note: "Preslikavanje i istezanje po y-osi." },
            { work: "Dodavanje 4 pomera grafik gore za 4, pa je teme (−1, 4).", note: "Konačna translacija." },
          ],
          answer: "Teme je T(−1, 4); kraci su dvostruko strmiji i otvaraju se nadole (preslikana i istegnuta apsolutna vrednost, pomerena ulevo 1 i gore 4).",
        },
        {
          problem: "Data je funkcija f(x) = x² − 2x. Odredi jednačinu grafika g(x) = f(x − 1) + 3.",
          steps: [
            { work: "f(x − 1) = (x − 1)² − 2(x − 1) = x² − 4x + 3.", note: "Zameni x sa x − 1 i sredi." },
            { work: "g(x) = x² − 4x + 3 + 3 = x² − 4x + 6.", note: "Dodaj 3." },
            { work: "Provera: f(1) = −1, pa je g(2) = −1 + 3 = 2; iz formule g(2) = 4 − 8 + 6 = 2.", note: "Rezultat je konzistentan." },
          ],
          answer: "g(x) = x² − 4x + 6",
        },
      ],
      watchOut: [
        "Kod pomeranja po x-osi znak je obrnut od očekivanog: f(x − 3) je pomeraj udesno za 3, a f(x + 3) ulevo za 3.",
        "Kod y = a · f(x) sa a = 2 grafik se isteže po y-osi (množe se y-koordinate), a ne po x-osi; po x-osi menja oblik samo f(bx).",
        "Redosled pomeranja i istezanja nije proizvoljan: kod 2(x − 1)² pomeraj udesno je za 1, a ne za 2, jer je pomeraj unutar zagrade.",
      ],
      keyPoints: [
        "f(x − p) + q: pomeraj (p, q), tj. (x, y) → (x + p, y + q).",
        "a · f(x): množi y-koordinate; a < 0 preslikava preko x-ose.",
        "f(bx): deli x-koordinate sa b (b > 1 sabija, 0 < b < 1 isteže).",
        "−f(x) je preslikavanje preko x-ose, f(−x) preko y-ose.",
      ],
      quiz: [
        {
          prompt: "Grafik funkcije y = f(x) + 3 dobija se od grafika y = f(x) pomeranjem:",
          answer: "gore za 3",
          options: ["udesno za 3", "ulevo za 3", "gore za 3", "dole za 3"],
          explanation: "Dodavanje broja spolja, f(x) + 3, pomera grafik po y-osi naviše za 3.",
          steps: ["Promena je izvan zagrade funkcije: f(x) + 3.", "Svaka y-koordinata se povećava za 3, pa je pomeraj gore za 3."],
        },
        {
          prompt: "Grafik funkcije y = f(x − 4) dobija se od grafika y = f(x) pomeranjem:",
          answer: "udesno za 4",
          options: ["ulevo za 4", "gore za 4", "dole za 4", "udesno za 4"],
          explanation: "Zamena x sa x − 4 znači pomeraj udesno za 4, jer se vrednost f(0) sada javlja za x = 4.",
          steps: ["f(x − 4) je translacija po x-osi za p = 4.", "Za p > 0 grafik se pomera udesno za 4."],
        },
        {
          prompt: "Funkcija f ima teme u tački (1, 2). Teme grafika g(x) = f(x + 2) − 5 je u tački (x₀, y₀). Koliko je x₀?",
          answer: "-1",
          kind: "integer",
          explanation: "g(x) = f(x + 2) − 5 pomera grafik ulevo za 2 i dole za 5, pa teme (1, 2) prelazi u (−1, −3); x-koordinata je −1.",
          steps: ["Translacija po x: x + 2 znači ulevo za 2, pa 1 − 2 = −1.", "Translacija po y: −5 znači dole za 5, pa 2 − 5 = −3; teme je (−1, −3), x = −1."],
        },
        {
          prompt: "Data je funkcija f(x) = x². Tačka (4, 16) pripada grafiku y = f(x). Kolika je x-koordinata odgovarajuće tačke na grafiku y = f(2x)?",
          answer: "2",
          kind: "integer",
          explanation: "Kod y = f(2x) x-koordinate se dele sa 2: (4, 16) prelazi u (4/2, 16) = (2, 16), pa je x-koordinata 2.",
          steps: ["Za y = f(bx) ključne tačke (x, y) postaju (x/b, y).", "Ovde je b = 2, pa (4, 16) → (4/2, 16) = (2, 16); x-koordinata je 2."],
        },
        {
          prompt: "Grafik funkcije y = −f(x) dobija se od grafika y = f(x):",
          answer: "preslikavanjem preko x-ose",
          options: ["preslikavanjem preko x-ose", "preslikavanjem preko y-ose", "pomeranjem dole za 1", "istezanjem po x-osi"],
          explanation: "Množenje cele funkcije sa −1 menja znak svake y-koordinate, pa se grafik preslikava preko x-ose.",
          steps: ["y = −f(x) znači da tačka (x, y) prelazi u (x, −y).", "Promena znaka y-koordinate je preslikavanje preko x-ose."],
        },
      ],
    },
    {
      slug: "kompozicija-i-inverzna-funkcija",
      unitId: "s1-funkcije",
      title: "Kompozicija i inverzna funkcija",
      summary: "Naučićeš kompoziciju funkcija, pojam inverzne funkcije, uslov postojanja inverza i kako se grafik inverzne funkcije odnosi prema grafiku polazne.",
      plainTalk:
        "Kompozicija funkcija znači da rezultat jedne funkcije odmah ubacimo u drugu: (f ∘ g)(x) = f(g(x)), pri čemu prvo računamo g(x), pa taj rezultat stavljamo u f, pa redosled nije proizvoljan. Inverzna funkcija f⁻¹ „poništava“ dejstvo funkcije f: ako je f(x) = y, onda je f⁻¹(y) = x. Inverzna funkcija postoji samo za funkciju koja je injekcija, odnosno bijekcija na svom domenu i kodomenu, a najlakše je nalazimo tako što u jednakosti y = f(x) zamenimo uloge x i y, pa rešimo za y. Grafik inverzne funkcije je osno simetričan grafiku polazne u odnosu na pravu y = x.",
      why: "Kompozicija i inverzna funkcija su osnova za razumevanje složenih funkcija, izvoda sa smenom i rešavanje jednačina pomoću inverznih operacija.",
      uses: [
        "Računanje složenih funkcija u nizu (npr. porez pa popust)",
        "Rešavanje jednačina „poništavanjem“ funkcije",
        "Kriptografija i kodiranje gde inverzna funkcija dekodira poruku",
      ],
      notes: [
        {
          title: "Kompozicija funkcija",
          text: "Kompozicija funkcija f i g, u oznaci f ∘ g, definisana je sa (f ∘ g)(x) = f(g(x)). Domen kompozicije čine svi x iz domena g za koje g(x) pripada domenu f. Kompozicija nije komutativna u opštem slučaju.",
          formula: "(f ∘ g)(x) = f(g(x)) · D(f ∘ g) = {x ∈ D(g) | g(x) ∈ D(f)}",
        },
        {
          title: "Injektivnost i sirjektivnost",
          text: "Funkcija je injektivna (1–1) ako različitim elementima domena odgovaraju različite slike: f(x₁) = f(x₂) povlači x₁ = x₂. Surjektivna je kada je njena slika jednaka kodomenu, a bijektivna ako je i injektivna i surjektivna.",
          formula: "injekcija: f(x₁) = f(x₂) ⇒ x₁ = x₂ · bijekcija = injekcija + surjekcija",
        },
        {
          title: "Inverzna funkcija",
          text: "Ako je f bijektivna funkcija sa domena A u kodomen B, njena inverzna funkcija f⁻¹ ide iz B u A i važi f⁻¹(f(x)) = x za svako x ∈ A i f(f⁻¹(y)) = y za svako y ∈ B. Inverzna funkcija je jedinstvena i poništava dejstvo polazne.",
          formula: "f(x) = y ⇔ f⁻¹(y) = x · f⁻¹ ∘ f = id, f ∘ f⁻¹ = id",
        },
        {
          title: "Nalaženje inverzne funkcije",
          text: "Inverznu funkciju nalazimo tako što u jednačini y = f(x) zamenimo uloge x i y (dobijamo x = f(y)), a zatim rešimo tu jednačinu po y. Dobijeni izraz je f⁻¹(x), a njegov domen je slika polazne funkcije f.",
          formula: "y = f(x) → x = f(y) → y = f⁻¹(x)",
        },
        {
          title: "Grafik inverzne funkcije",
          text: "Grafik inverzne funkcije f⁻¹ dobija se preslikavanjem grafika funkcije f preko prave y = x. Zato tačka (a, b) pripada grafiku f ako i samo ako tačka (b, a) pripada grafiku f⁻¹. Ovo preslikavanje menja uloge x i y koordinata.",
          formula: "(a, b) ∈ G_f ⇔ (b, a) ∈ G(f⁻¹)",
        },
      ],
      examples: [
        {
          problem: "Date su funkcije f(x) = 2x + 3 i g(x) = x² − 1. Odredi (f ∘ g)(x) i (g ∘ f)(x).",
          steps: [
            { work: "(f ∘ g)(x) = f(g(x)) = f(x² − 1) = 2(x² − 1) + 3 = 2x² + 1.", note: "Prvo g(x), pa f od tog rezultata." },
            { work: "(g ∘ f)(x) = g(f(x)) = g(2x + 3) = (2x + 3)² − 1.", note: "Obrnut redosled." },
            { work: "Raširi: 4x² + 12x + 9 − 1 = 4x² + 12x + 8.", note: "Kvadrat zbira." },
            { work: "Rezultati se razlikuju, što pokazuje da kompozicija nije komutativna.", note: "Zato je važan redosled." },
          ],
          answer: "(f ∘ g)(x) = 2x² + 1, (g ∘ f)(x) = 4x² + 12x + 8",
        },
        {
          problem: "Odredi inverznu funkciju funkcije f(x) = 3x − 5.",
          steps: [
            { work: "Zapiši y = 3x − 5, pa zameni uloge: x = 3y − 5.", note: "Zamena x i y." },
            { work: "Reši po y: 3y = x + 5 ⇒ y = (x + 5)/3.", note: "Dobijena je inverzna funkcija." },
            { work: "f⁻¹(x) = (x + 5)/3. Provera: f⁻¹(f(x)) = (3x − 5 + 5)/3 = x.", note: "Inverzna funkcija poništava f." },
          ],
          answer: "f⁻¹(x) = (x + 5)/3",
        },
        {
          problem: "Funkcija f(x) = x² nije injektivna na ℝ. Odredi domen na kome je injektivna i inverznu funkciju za taj domen.",
          steps: [
            { work: "Na ℝ važi f(2) = f(−2) = 4, pa f nije injektivna.", note: "Dva različita ulaza daju isti izlaz." },
            { work: "Ako domen suzimo na [0, ∞), funkcija je strogo rastuća i injektivna, a slika je [0, ∞).", note: "Sužavanje domena." },
            { work: "Zameni uloge: x = y², a pošto je y ≥ 0, y = √x.", note: "Pozitivan koren." },
            { work: "Inverzna funkcija je f⁻¹(x) = √x, sa domenom [0, ∞).", note: "Grafik je desna grana parabole preslikana preko y = x." },
          ],
          answer: "Na domenu [0, ∞): f⁻¹(x) = √x",
        },
      ],
      watchOut: [
        "Kompozicija nije komutativna: (f ∘ g)(x) = f(g(x)) obično nije isto što i (g ∘ f)(x) = g(f(x)); prati koji se izraz prvi računa.",
        "Ako rešiš y = 3x − 5 po x, dobio si x = (y + 5)/3, tj. x = f⁻¹(y); tek zamena slova daje standardni zapis f⁻¹(x) = (x + 5)/3.",
        "Funkcija f(x) = x² nema inverznu funkciju na celom ℝ, jer nije injektivna; inverz postoji samo na suženom domenu, na primer [0, ∞).",
      ],
      keyPoints: [
        "(f ∘ g)(x) = f(g(x)); voditi računa o domenu i redosledu.",
        "Inverzna funkcija f⁻¹ poništava f: f⁻¹(f(x)) = x i f(f⁻¹(y)) = y.",
        "Inverz postoji za bijektivne (injektivne uz odgovarajući kodomen) funkcije.",
        "f⁻¹(x): zameni x i y u y = f(x), pa reši po y; grafici su simetrični u odnosu na y = x.",
      ],
      quiz: [
        {
          prompt: "Date su f(x) = 2x + 1 i g(x) = x − 3. Koliko je (f ∘ g)(5)?",
          answer: "5",
          kind: "integer",
          explanation: "(f ∘ g)(5) = f(g(5)) = f(2) = 2 · 2 + 1 = 5.",
          steps: ["Izračunaj g(5) = 5 − 3 = 2.", "Uvrsti u f: f(2) = 2 · 2 + 1 = 5."],
        },
        {
          prompt: "Ako je f(x) = 3x − 2, koliko je f⁻¹(7)?",
          answer: "3",
          options: ["19", "3", "1/3", "7"],
          explanation: "f⁻¹(7) je broj x za koji je f(x) = 7: 3x − 2 = 7 ⇒ 3x = 9 ⇒ x = 3.",
          steps: ["Postavi f(x) = 7: 3x − 2 = 7.", "3x = 9 ⇒ x = 3, pa je f⁻¹(7) = 3."],
        },
        {
          prompt: "Inverzna funkcija funkcije f(x) = 2x + 6 je:",
          answer: "f⁻¹(x) = (x − 6)/2",
          options: ["f⁻¹(x) = (x + 6)/2", "f⁻¹(x) = 2x − 6", "f⁻¹(x) = (x − 6)/2", "f⁻¹(x) = 6 − 2x"],
          explanation: "Iz y = 2x + 6 sledi 2x = y − 6, pa x = (y − 6)/2; zamenom slova dobijamo f⁻¹(x) = (x − 6)/2.",
          steps: ["Zameni uloge: x = 2y + 6.", "Reši po y: 2y = x − 6 ⇒ y = (x − 6)/2."],
        },
        {
          prompt: "Date su f(x) = x² (za x ≥ 0) i g(x) = x + 1. Koliko je (f ∘ g)(3)?",
          answer: "16",
          kind: "integer",
          explanation: "(f ∘ g)(3) = f(g(3)) = f(4) = 4² = 16.",
          steps: ["g(3) = 3 + 1 = 4.", "f(4) = 4² = 16."],
        },
        {
          prompt: "Grafik inverzne funkcije f⁻¹ dobija se od grafika funkcije f:",
          answer: "preslikavanjem preko prave y = x",
          options: ["pomeranjem gore za 1", "preslikavanjem preko y-ose", "preslikavanjem preko x-ose", "preslikavanjem preko prave y = x"],
          explanation: "Tačka (a, b) sa grafika f prelazi u tačku (b, a) na grafiku f⁻¹, što je osna simetrija u odnosu na pravu y = x.",
          steps: ["Ako je f(a) = b, tada je f⁻¹(b) = a.", "Tačke (a, b) i (b, a) simetrične su u odnosu na pravu y = x, pa se ceo grafik preslikava tom simetrijom."],
        },
      ],
    },
    {
      slug: "trougao-uglovi-i-znacajne-tacke",
      unitId: "s1-planimetrija",
      title: "Trougao: uglovi i značajne tačke",
      summary: "Naučićeš osobine uglova i stranica trougla, nejednakost trougla i četiri značajne tačke: težište, centar upisanog i opisanog kruga i ortocentar.",
      plainTalk:
        "Trougao je najjednostavniji mnogougao, sa tri stranice i tri ugla. Zbir uglova u svakom trouglu je 180°, a svaki spoljašnji ugao jednak je zbiru dva nesusedna unutrašnja ugla. Stranice trougla moraju da zadovolje nejednakost trougla: zbir bilo koje dve stranice veći je od treće. Posebno su važne četiri tačke: težište (presek težišnica), centar upisanog kruga (presek simetrala uglova), centar opisanog kruga (presek simetrala stranica) i ortocentar (presek visina).",
      why: "Osobine trougla su temelj planimetrije i koriste se u konstrukcijama, arhitekturi, triangulaciji i rešavanju geometrijskih zadataka sa dokazivanjem.",
      uses: [
        "Konstrukcija i analiza nosećih konstrukcija od trouglastih elemenata",
        "Geodezija i triangulacija terena za mapiranje",
        "Računanje rastojanja do nedostupnih tačaka",
      ],
      notes: [
        {
          title: "Zbir uglova trougla",
          text: "Zbir unutrašnjih uglova svakog trougla jednak je 180° (opruženom uglu). Spoljašnji ugao trougla jednak je zbiru dva nesusedna unutrašnja ugla, a zbir sva tri spoljašnja ugla je 360°.",
          formula: "α + β + γ = 180° · α′ = β + γ",
        },
        {
          title: "Nejednakost trougla",
          text: "Za stranice a, b i c trougla važi da je svaka stranica manja od zbira druge dve, odnosno veća od njihove razlike. Najveća stranica leži naspram najvećeg ugla, a najmanja naspram najmanjeg.",
          formula: "|b − c| < a < b + c",
        },
        {
          title: "Težišnica i težište",
          text: "Težišnica je duž koja spaja teme sa središtem naspramne stranice. Sve tri težišnice seku se u težištu T, koje svaku težišnicu deli u odnosu 2 : 1, računajući od temena.",
          formula: "AT : TA₁ = 2 : 1",
        },
        {
          title: "Centri upisanog i opisanog kruga",
          text: "Simetrale uglova trougla seku se u centru upisanog kruga, koji je jednako udaljen od svih stranica i poluprečnik mu je r = P/s, gde je s poluobim. Simetrale stranica seku se u centru opisanog kruga, jednako udaljenom od svih temena, sa poluprečnikom R = abc/(4P).",
          formula: "r = [[P/s]], s = [[a + b + c/2]] · R = [[abc/4P]]",
        },
        {
          title: "Ortocentar i vrste trougla",
          text: "Visine trougla seku se u ortocentru H. Kod oštrouglog trougla sve značajne tačke su unutar trougla, kod pravouglog se ortocentar nalazi u temenu pravog ugla, a kod tupouglog ortocentar i centar opisanog kruga su van trougla.",
          formula: "H = presek visina · kod pravouglog: H = teme pravog ugla",
        },
      ],
      examples: [
        {
          problem: "U trouglu su dva ugla 48° i 67°. Koliki je treći ugao i koliki je spoljašnji ugao kod trećeg temena?",
          steps: [
            { work: "γ = 180° − 48° − 67° = 65°.", note: "Zbir unutrašnjih uglova je 180°." },
            { work: "Spoljašnji ugao kod trećeg temena je 180° − 65° = 115°.", note: "Spoljašnji i unutrašnji ugao su suplementni." },
            { work: "Provera: 48° + 67° = 115°, što je zbir dva nesusedna unutrašnja ugla.", note: "Spoljašnji ugao = zbir nesusednih unutrašnjih." },
          ],
          answer: "γ = 65°, spoljašnji ugao 115°",
        },
        {
          problem: "Da li trougao može imati stranice 4 cm, 7 cm i 12 cm?",
          steps: [
            { work: "Proveri nejednakost trougla za najdužu stranicu: 4 + 7 = 11 < 12.", note: "Zbir dve manje stranice mora biti veći od najveće." },
            { work: "Zbir dve manje stranice manji je od najveće, pa se krajevi duži od 4 i 7 ne mogu sastaviti.", note: "Nejednakost trougla nije zadovoljena." },
            { work: "Trougao sa tim stranicama ne postoji.", note: "Zaključak." },
          ],
          answer: "Ne, jer 4 + 7 < 12.",
        },
        {
          problem: "U pravouglom trouglu katete su 6 cm i 8 cm, a hipotenuza 10 cm. Odredi poluprečnik upisanog i opisanog kruga.",
          steps: [
            { work: "Površina: P = (a · b)/2 = (6 · 8)/2 = 24 cm².", note: "Pravougli trougao, katete su visine." },
            { work: "Poluobim: s = (6 + 8 + 10)/2 = 12 cm, pa je r = P/s = 24/12 = 2 cm.", note: "Poluprečnik upisanog kruga." },
            { work: "Centar opisanog kruga je središte hipotenuze, pa je R = c/2 = 10/2 = 5 cm.", note: "Provera: R = abc/(4P) = 480/96 = 5 cm." },
          ],
          answer: "r = 2 cm, R = 5 cm",
        },
        {
          problem: "Težišnica AA₁ ima dužinu 12 cm. Koliko je rastojanje težišta T od temena A, a koliko od središta A₁?",
          steps: [
            { work: "Težište deli težišnicu u odnosu 2 : 1, računajući od temena ka središtu stranice.", note: "AT : TA₁ = 2 : 1." },
            { work: "AT = (2/3) · 12 = 8 cm.", note: "Deo od temena je dve trećine." },
            { work: "TA₁ = (1/3) · 12 = 4 cm; provera: 8 + 4 = 12 cm i 8 : 4 = 2 : 1.", note: "Deo do stranice je jedna trećina." },
          ],
          answer: "AT = 8 cm, TA₁ = 4 cm",
        },
      ],
      watchOut: [
        "Nejednakost trougla proverava se za svaku stranicu, ali je dovoljno proveriti najdužu: zbir dve manje mora biti veći od najveće (4 + 7 = 11 < 12 ⇒ trougao ne postoji).",
        "Težište deli težišnicu u odnosu 2 : 1 računajući od temena, pa je deo do temena 2/3 težišnice, a deo do stranice 1/3.",
        "Kod pravouglog trougla ortocentar je u temenu pravog ugla, a centar opisanog kruga u središtu hipotenuze — nemoj ih tražiti unutar trougla kao kod oštrouglog.",
      ],
      keyPoints: [
        "α + β + γ = 180°; spoljašnji ugao = zbir dva nesusedna unutrašnja.",
        "Nejednakost trougla: |b − c| < a < b + c.",
        "Težište deli težišnicu u odnosu 2 : 1 od temena; r = P/s, R = abc/(4P).",
        "Četiri značajne tačke: težište, centar upisanog i opisanog kruga, ortocentar.",
      ],
      quiz: [
        {
          prompt: "U trouglu su dva ugla 35° i 72°. Koliko stepeni ima treći ugao?",
          answer: "73",
          kind: "integer",
          explanation: "γ = 180° − 35° − 72° = 73°.",
          steps: ["Zbir uglova trougla je 180°.", "γ = 180° − 35° − 72° = 73°."],
        },
        {
          prompt: "Koje dužine mogu biti stranice trougla?",
          answer: "5 cm, 6 cm, 9 cm",
          options: ["5 cm, 6 cm, 9 cm", "2 cm, 3 cm, 5 cm", "3 cm, 4 cm, 8 cm", "4 cm, 4 cm, 9 cm"],
          explanation: "Za 5, 6 i 9 važi 5 + 6 = 11 > 9, pa nejednakost trougla važi; ostale trojke je krše (2 + 3 = 5, 3 + 4 = 7 < 8, 4 + 4 = 8 < 9).",
          steps: ["Proveri zbir dve manje stranice za svaku trojku.", "2 + 3 = 5 nije > 5; 3 + 4 = 7 < 8; 4 + 4 = 8 < 9; samo 5 + 6 = 11 > 9 zadovoljava."],
        },
        {
          prompt: "U kom odnosu težište T deli težišnicu, računajući od temena?",
          answer: "2 : 1",
          options: ["1 : 2", "2 : 1", "1 : 1", "3 : 1"],
          explanation: "Težište deli svaku težišnicu u odnosu 2 : 1, deo od temena je dvostruko duži od dela do središta stranice.",
          steps: ["Po definiciji težišta, AT : TA₁ = 2 : 1.", "Deo od temena je 2/3, a deo do stranice 1/3 težišnice."],
        },
        {
          prompt: "U pravouglom trouglu katete su 5 cm i 12 cm, a hipotenuza 13 cm. Koliki je poluprečnik upisanog kruga (u cm)?",
          answer: "2",
          kind: "integer",
          explanation: "P = (5 · 12)/2 = 30 cm², s = (5 + 12 + 13)/2 = 15 cm, pa je r = P/s = 30/15 = 2 cm.",
          steps: ["Izračunaj P = 5 · 12/2 = 30 cm² i s = 30/2 = 15 cm.", "r = P/s = 30/15 = 2 cm."],
        },
        {
          prompt: "Centar opisanog kruga trougla je presek:",
          answer: "simetrala stranica",
          options: ["težišnica", "visina", "simetrala stranica", "simetrala uglova"],
          explanation: "Centar opisanog kruga je presek simetrala stranica i jednako je udaljen od svih temena; presek simetrala uglova je centar upisanog kruga.",
          steps: ["Simetrala stranice je skup tačaka jednako udaljenih od njenih krajeva.", "Tačka koja je jednako udaljena od sva tri temena je presek simetrala stranica — centar opisanog kruga."],
        },
      ],
    },
    {
      slug: "slicnost-i-talesova-teorema",
      unitId: "s1-planimetrija",
      title: "Sličnost i Talesova teorema",
      summary: "Naučićeš Talesovu teoremu, stavove sličnosti trouglova (UU, SUS, SSS) i odnos obima, površina i drugih duži sličnih figura.",
      plainTalk:
        "Slične figure imaju isti oblik, ali ne moraju istu veličinu — kao karta i teren koji predstavlja. Dva trougla su slična ako su im odgovarajući uglovi jednaki i odgovarajuće stranice proporcionalne; dovoljno je da važi jedan od stavova sličnosti: UU (dva ugla), SUS (stranice oko jednakog ugla proporcionalne) ili SSS (sve tri stranice proporcionalne). Talesova teorema kaže da paralelne prave na dve prave koje seku odsecaju proporcionalne duži. Kod sličnih figura sa koeficijentom k dužine se uvećavaju k puta, obimi takođe k puta, a površine k² puta.",
      why: "Sličnost omogućava da izračunaš nepoznate dužine i visine koje ne možeš direktno izmeriti, a Talesova teorema je osnova za razmeru, projekcije i trigonometriju.",
      uses: [
        "Izračunavanje visine zgrade ili drveta pomoću senke",
        "Izrada planova i maketa u razmeri 1 : 100",
        "Određivanje udaljenosti u geodeziji i astronomiji",
      ],
      notes: [
        {
          title: "Sličnost trouglova",
          text: "Trouglovi △ABC i △A₁B₁C₁ su slični ako su im odgovarajući uglovi jednaki i odgovarajuće stranice proporcionalne sa istim koeficijentom sličnosti k. Pišemo △ABC ~ △A₁B₁C₁, pri čemu redosled temena pokazuje koja temena odgovaraju.",
          formula: "a₁/a = b₁/b = c₁/c = k · α₁ = α, β₁ = β, γ₁ = γ",
        },
        {
          title: "Stavovi sličnosti",
          text: "Dovoljno je da važi jedan od tri stava: UU — dva ugla jednaka; SUS — dva para stranica proporcionalna i ugao između njih jednak; SSS — sve tri odgovarajuće stranice proporcionalne. Ovi stavovi važe i za prave figure, pa i za pravougli trougao.",
          formula: "UU: α = α₁, β = β₁ · SUS: b₁/b = c₁/c, α = α₁ · SSS: a₁/a = b₁/b = c₁/c",
        },
        {
          title: "Talesova teorema",
          text: "Ako paralelne prave seku dve prave koje se seku u tački O, tada su odsečci na tim pravama proporcionalni. Odnos duži na jednoj pravoj jednak je odnosu odgovarajućih duži na drugoj pravoj.",
          formula: "a ∥ b ⇒ OA/OB = OC/OD ⇔ OA/AB = OC/CD",
        },
        {
          title: "Obimi, površine i druge duži",
          text: "Kod sličnih figura sa koeficijentom sličnosti k sve odgovarajuće dužine (stranice, visine, težišnice, poluprečnici upisanog i opisanog kruga) odnose se kao k, obimi kao k, a površine kao k². Ako je k odnos manje ka većoj figuri, površina veće je k² puta veća.",
          formula: "O₁/O = k · P₁/P = k² · h₁/h = k",
        },
        {
          title: "Primena sličnosti",
          text: "Sličnost koristimo za merenje nedostupnih dužina: ako poznajemo dužinu senke i visinu jednog predmeta, iz proporcije sličnih trouglova dobijamo visinu drugog predmeta. Takođe, sličnost je osnova Talesove teoreme i definicije trigonometrijskih funkcija.",
          formula: "[[H/h]] = [[L/l]] ⇒ H = [[h · L/l]]",
        },
      ],
      examples: [
        {
          problem: "Trouglovi su slični sa k = 2,5. U manjem trouglu je a = 6 cm, b = 8 cm, c = 10 cm, a površina 24 cm². Odredi stranice, obim i površinu većeg trougla.",
          steps: [
            { work: "a₁ = 2,5 · 6 = 15 cm, b₁ = 2,5 · 8 = 20 cm, c₁ = 2,5 · 10 = 25 cm.", note: "Stranice se uvećavaju k puta." },
            { work: "O = 6 + 8 + 10 = 24 cm, pa je O₁ = 2,5 · 24 = 60 cm.", note: "Provera: 15 + 20 + 25 = 60." },
            { work: "P₁ = k² · P = 6,25 · 24 = 150 cm².", note: "Površine se uvećavaju k² puta." },
          ],
          answer: "a₁ = 15 cm, b₁ = 20 cm, c₁ = 25 cm, O₁ = 60 cm, P₁ = 150 cm²",
        },
        {
          problem: "Paralelne prave seku dve prave koje se seku u tački O tako da je OA = 4 cm, AB = 6 cm i OC = 5 cm. Koliko je CD?",
          steps: [
            { work: "Po Talesovoj teoremi: OA/AB = OC/CD.", note: "Odsečci na jednoj pravoj odgovaraju odsečcima na drugoj." },
            { work: "4/6 = 5/CD ⇒ 4 · CD = 6 · 5 = 30.", note: "Unakrsno množenje." },
            { work: "CD = 30/4 = 7,5 cm.", note: "Traženi odsečak je 7,5 cm." },
          ],
          answer: "CD = 7,5 cm",
        },
        {
          problem: "Drvo baca senku dugu 6 m, a u isto vreme stub visok 2 m baca senku od 1,5 m. Kolika je visina drveta?",
          steps: [
            { work: "Zraci sunca su paralelni, pa su trouglovi koje formiraju drvo i njegova senka, odnosno stub i njegova senka, slični.", note: "Isti ugao sunčevih zraka." },
            { work: "Proporcija: H/2 = 6/1,5.", note: "Visina prema senci mora biti ista." },
            { work: "H = 2 · 6/1,5 = 12/1,5 = 8 m.", note: "Drvo je visoko 8 m." },
          ],
          answer: "8 m",
        },
      ],
      watchOut: [
        "Koeficijent sličnosti se odnosi na dužine, pa su površine u razmeri k², a ne k: za k = 2,5 površina je 6,25 puta veća.",
        "Kod sličnosti redosled temena je važan: △ABC ~ △A₁B₁C₁ znači da ugao A odgovara uglu A₁, stranica a stranici a₁, a ne proizvoljno.",
        "Kod Talesove teoreme odsečci sa iste prave ostaju u istoj razmeri: OA/AB = OC/CD, a ne OA/CD = OC/AB.",
      ],
      keyPoints: [
        "Slični trouglovi: jednaki uglovi i proporcionalne odgovarajuće stranice (faktor k).",
        "Stavovi sličnosti: UU, SUS, SSS.",
        "Tales: paralelne prave odsecaju proporcionalne odsečke.",
        "Dužine i obimi u razmeri k, površine u razmeri k².",
      ],
      quiz: [
        {
          prompt: "Trouglovi su slični sa koeficijentom k = 3. Ako je stranica manjeg trougla 4 cm, kolika je odgovarajuća stranica većeg (u cm)?",
          answer: "12",
          kind: "integer",
          explanation: "a₁ = k · a = 3 · 4 = 12 cm.",
          steps: ["Odgovarajuće stranice sličnih trouglova proporcionalne su koeficijentom k.", "a₁ = 3 · 4 = 12 cm."],
        },
        {
          prompt: "Površina manjeg trougla je 5 cm², a koeficijent sličnosti većeg prema manjem je k = 4. Kolika je površina većeg trougla?",
          answer: "80 cm²",
          options: ["20 cm²", "40 cm²", "25 cm²", "80 cm²"],
          explanation: "Površine se odnose kao k²: P₁ = k² · P = 16 · 5 = 80 cm².",
          steps: ["Koeficijent za površine je k² = 4² = 16.", "P₁ = 16 · 5 = 80 cm²."],
        },
        {
          prompt: "Ako su dva ugla jednog trougla jednaka dvama uglovima drugog trougla, trouglovi su:",
          answer: "slični (stav UU)",
          options: ["slični (stav UU)", "podudarni", "jednakih površina", "pravougli"],
          explanation: "Jednakost dva para uglova znači i jednakost trećeg para (zbir je 180°), pa su trouglovi slični po stavu UU.",
          steps: ["Dva ugla prvog trougla jednaka su odgovarajućim uglovima drugog.", "Treći uglovi su takođe jednaki jer je zbir 180°, pa važi stav UU i trouglovi su slični."],
        },
        {
          prompt: "Stub visok 1,8 m baca senku od 1,5 m. U isto vreme senka drveta duga je 4,5 m. Kolika je visina drveta (u metrima)?",
          answer: "5.4",
          kind: "decimal",
          explanation: "Trouglovi su slični: H/1,8 = 4,5/1,5 = 3, pa je H = 1,8 · 3 = 5,4 m.",
          steps: ["Zapiši proporciju: H/1,8 = 4,5/1,5.", "4,5/1,5 = 3, pa je H = 1,8 · 3 = 5,4 m."],
        },
        {
          prompt: "U trouglu ABC duž DE je paralelna sa BC, pri čemu je AD = 2 cm, DB = 4 cm i AE = 3 cm. Koliko je EC?",
          answer: "6 cm",
          options: ["1,5 cm", "6 cm", "4 cm", "9 cm"],
          explanation: "Po Talesovoj teoremi AD/DB = AE/EC, pa je 2/4 = 3/EC i EC = 3 · 4/2 = 6 cm.",
          steps: ["DE ∥ BC ⇒ AD/DB = AE/EC.", "2/4 = 3/EC ⇒ 2 · EC = 12 ⇒ EC = 6 cm."],
        },
      ],
    },
    {
      slug: "pitagorina-teorema-i-primene",
      unitId: "s1-planimetrija",
      title: "Pitagorina teorema i primene",
      summary: "Naučićeš Pitagorinu teoremu, njene dokaze i primene u pravouglom trouglu, koordinatnoj ravni, krugu i prostoru.",
      plainTalk:
        "Pitagorina teorema kaže da je u pravouglom trouglu kvadrat hipotenuze jednak zbiru kvadrata kateta: c² = a² + b². Hipotenuza je najduža stranica, naspram pravog ugla. Iz te jednakosti možemo izračunati bilo koju stranicu ako znamo druge dve: c = √(a² + b²), a = √(c² − b²). Teorema važi i u koordinatnoj ravni — rastojanje između tačaka računamo kao hipotenuzu pravouglog trougla — a koristi se i za dijagonalu kvadrata, pravougaonika, kocke i dužinu tetive kruga.",
      why: "Pitagorina teorema je jedna od najčešće primenjivanih teorema u matematici i tehnici: koristi se u geometriji, fizici, građevini, navigaciji i računarskoj grafici.",
      uses: [
        "Računanje rastojanja između tačaka u koordinatnoj ravni",
        "Određivanje dijagonale prostorije, ekrana ili prostorne dijagonale kocke",
        "Računanje dužine lestvice, rampe ili kose krovne ravni",
      ],
      notes: [
        {
          title: "Pitagorina teorema",
          text: "U svakom pravouglom trouglu kvadrat hipotenuze jednak je zbiru kvadrata kateta. Hipotenuza c je stranica naspram pravog ugla i najduža je stranica trougla; katete a i b su stranice koje obrazuju pravi ugao.",
          formula: "c² = a² + b²",
        },
        {
          title: "Računanje stranica",
          text: "Iz Pitagorine teoreme slede formule za svaku stranicu: hipotenuza je kvadratni koren zbira kvadrata kateta, a kateta je kvadratni koren razlike kvadrata hipotenuze i druge katete. Dužine su pozitivne, pa uzimamo samo pozitivan koren.",
          formula: "c = √(a² + b²) · a = √(c² − b²) · b = √(c² − a²)",
        },
        {
          title: "Pitagorina trojka",
          text: "Pitagorina trojka je uređena trojka prirodnih brojeva (a, b, c) za koju važi a² + b² = c². Najpoznatije su (3, 4, 5), (5, 12, 13), (8, 15, 17) i (7, 24, 25), a svaki njihov umnožak takođe je Pitagorina trojka.",
          formula: "3² + 4² = 5² · 5² + 12² = 13² · 8² + 15² = 17²",
        },
        {
          title: "Rastojanje u koordinatnoj ravni",
          text: "Rastojanje između tačaka A(x₁, y₁) i B(x₂, y₂) je hipotenuza pravouglog trougla čije su katete razlike koordinata. Ova formula je direktna primena Pitagorine teoreme i koristi se u analitičkoj geometriji.",
          formula: "d(A, B) = √((x₂ − x₁)² + (y₂ − y₁)²)",
        },
        {
          title: "Primene u krugu i prostoru",
          text: "U krugu tetiva dužine t i rastojanje d od centra do tetive obrazuju pravougli trougao sa poluprečnikom r kao hipotenuzom. U prostoru se prostorna dijagonala kvadra računa dvostrukom primenom Pitagorine teoreme.",
          formula: "r² = d² + (t/2)² · D² = a² + b² + c²",
        },
      ],
      examples: [
        {
          problem: "U pravouglom trouglu kateta a = 9 cm, a hipotenuza c = 15 cm. Odredi drugu katetu b i površinu trougla.",
          steps: [
            { work: "b² = c² − a² = 15² − 9² = 225 − 81 = 144.", note: "Izoluj nepoznatu katetu." },
            { work: "b = √144 = 12 cm.", note: "Dužina je pozitivna." },
            { work: "P = (a · b)/2 = (9 · 12)/2 = 54 cm².", note: "Površina pravouglog trougla." },
          ],
          answer: "b = 12 cm, P = 54 cm²",
        },
        {
          problem: "Izračunaj rastojanje između tačaka A(−1, 2) i B(5, 10).",
          steps: [
            { work: "Razlika x-koordinata: 5 − (−1) = 6; razlika y-koordinata: 10 − 2 = 8.", note: "Katete pravouglog trougla." },
            { work: "d² = 6² + 8² = 36 + 64 = 100.", note: "Pitagorina teorema." },
            { work: "d = √100 = 10.", note: "Rastojanje između tačaka je 10." },
          ],
          answer: "d = 10",
        },
        {
          problem: "U krugu poluprečnika r = 13 cm tetiva je udaljena d = 5 cm od centra. Kolika je dužina tetive?",
          steps: [
            { work: "Poluprečnik do kraja tetive je hipotenuza pravouglog trougla sa katetama d = 5 cm i polovinom tetive t/2.", note: "Rastojanje od centra normalno je na tetivu i polovi je." },
            { work: "(t/2)² = r² − d² = 13² − 5² = 169 − 25 = 144.", note: "Pitagorina teorema." },
            { work: "t/2 = 12 cm, pa je t = 24 cm.", note: "Ne zaboravi da udvostručiš polovinu tetive." },
          ],
          answer: "t = 24 cm",
        },
        {
          problem: "Kvadar ima ivice a = 3 cm, b = 4 cm i c = 12 cm. Kolika je njegova prostorna dijagonala?",
          steps: [
            { work: "Osnovna dijagonala: d₁² = a² + b² = 9 + 16 = 25 ⇒ d₁ = 5 cm.", note: "Pitagora u osnovi." },
            { work: "Prostorna dijagonala: D² = d₁² + c² = 25 + 144 = 169.", note: "Pitagora u vertikalnom preseku." },
            { work: "D = √169 = 13 cm.", note: "Isto važi i direktno: D² = a² + b² + c²." },
          ],
          answer: "D = 13 cm",
        },
      ],
      watchOut: [
        "Hipotenuza je uvek naspram pravog ugla i najduža je stranica; nikada ne računaj c = √(a² − b²) ako je c hipotenuza.",
        "Kod rastojanja tačaka razlike koordinata se kvadriraju: (−6)² = 36, pa je d = √(6² + 8²) = 10, a ne 6 + 8.",
        "Kod tetive poluprečnik je hipotenuza, a rastojanje od centra i polovina tetive su katete: (t/2)² = r² − d², pa ne zaboravi da na kraju udvostručiš t/2.",
      ],
      keyPoints: [
        "c² = a² + b² za pravougli trougao, c je hipotenuza.",
        "c = √(a² + b²), a = √(c² − b²).",
        "Rastojanje tačaka: d = √((x₂ − x₁)² + (y₂ − y₁)²).",
        "Koristi se u krugu (r² = d² + (t/2)²) i prostoru (D² = a² + b² + c²).",
      ],
      quiz: [
        {
          prompt: "U pravouglom trouglu katete su 6 cm i 8 cm. Kolika je hipotenuza (u cm)?",
          answer: "10",
          kind: "integer",
          explanation: "c = √(6² + 8²) = √(36 + 64) = √100 = 10 cm.",
          steps: ["Primeni c² = a² + b².", "c² = 36 + 64 = 100 ⇒ c = 10 cm."],
        },
        {
          prompt: "U pravouglom trouglu hipotenuza je 13 cm, a jedna kateta 5 cm. Kolika je druga kateta?",
          answer: "12 cm",
          options: ["8 cm", "√194 cm", "12 cm", "18 cm"],
          explanation: "b² = 13² − 5² = 169 − 25 = 144, pa je b = 12 cm.",
          steps: ["Iz c² = a² + b² sledi b² = c² − a².", "b² = 169 − 25 = 144 ⇒ b = 12 cm."],
        },
        {
          prompt: "Koja trojka je Pitagorina?",
          answer: "(6, 8, 10)",
          options: ["(4, 5, 6)", "(5, 6, 7)", "(3, 5, 7)", "(6, 8, 10)"],
          explanation: "6² + 8² = 36 + 64 = 100 = 10², pa je (6, 8, 10) Pitagorina trojka (umnožak trojke (3, 4, 5)).",
          steps: ["Proveri 6² + 8² = 36 + 64 = 100.", "10² = 100, pa važi 6² + 8² = 10²."],
        },
        {
          prompt: "Koliko je rastojanje između tačaka A(1, 1) i B(6, 13)?",
          answer: "13",
          kind: "integer",
          explanation: "d = √((6 − 1)² + (13 − 1)²) = √(25 + 144) = √169 = 13.",
          steps: ["Razlike koordinata: 6 − 1 = 5 i 13 − 1 = 12.", "d = √(5² + 12²) = √169 = 13."],
        },
        {
          prompt: "Kocka ima ivicu 3 cm. Kolika je njena prostorna dijagonala?",
          answer: "3√3 cm",
          options: ["3√3 cm", "3√2 cm", "9√3 cm", "6 cm"],
          explanation: "Prostorna dijagonala kocke je D = a√3 = 3√3 cm (iz D² = a² + a² + a² = 3a² = 27).",
          steps: ["D² = 3² + 3² + 3² = 27.", "D = √27 = 3√3 cm."],
        },
      ],
    },
    {
      slug: "cetvorouglovi-i-povrsine",
      unitId: "s1-planimetrija",
      title: "Četvorouglovi i površine",
      summary: "Naučićeš osobine paralelograma, trapeza, pravougaonika, romba i kvadrata i formule za njihove površine i obime.",
      plainTalk:
        "Četvorougao je figura sa četiri stranice i četiri ugla, a zbir njegovih unutrašnjih uglova uvek je 360°. Posebno su važni paralelogrami, kod kojih su naspramne stranice paralelne i jednake, među kojima su pravougaonik, romb i kvadrat, kao i trapez, koji ima samo jedan par paralelnih stranica. Površine računamo preko osnovice i visine: paralelogram P = a · hₐ, trougao P = (a · hₐ)/2, trapez P = ((a + b)/2) · h. Kod kvadrata i romba pomažu i dijagonale, a kod pravilnih mnogouglova ih delimo na trouglove.",
      why: "Površine i obimi četvorouglova i mnogouglova potrebni su u građevini, geometriji, dizajnu i svakodnevnim proračunima materijala i zemljišta.",
      uses: [
        "Izračunavanje površine stana, placa ili parcele",
        "Određivanje količine materijala za podove i fasade",
        "Računanje površine pravilnog šestougla i drugih mnogouglova",
      ],
      notes: [
        {
          title: "Zbir uglova četvorougla",
          text: "Zbir unutrašnjih uglova svakog četvorougla je 360°, a spoljašnjih takođe 360°. Kod paralelograma su naspramni uglovi jednaki, a susedni uglovi su suplementni (zbir im je 180°).",
          formula: "α + β + γ + δ = 360° · paralelogram: α = γ, β = δ, α + β = 180°",
        },
        {
          title: "Paralelogram",
          text: "Paralelogram ima dva para paralelnih i jednakih stranica, a dijagonale mu se polove. Površina je proizvod osnovice i odgovarajuće visine, a obim je zbir dvostruki dužina susednih stranica.",
          formula: "P = a · hₐ = b · h_b · O = 2(a + b)",
        },
        {
          title: "Pravougaonik, romb i kvadrat",
          text: "Pravougaonik je paralelogram sa pravim uglovima, pa mu je P = a · b, a dijagonala d = √(a² + b²). Romb ima sve stranice jednake, a površina je polovina proizvoda dijagonala: P = (d₁ · d₂)/2. Kvadrat je istovremeno i pravougaonik i romb: P = a², d = a√2.",
          formula: "pravougaonik: P = ab, d = √(a² + b²) · romb: P = [[d₁d₂/2]] · kvadrat: P = a², d = a√2",
        },
        {
          title: "Trapez",
          text: "Trapez je četvorougao sa tačno jednim parom paralelnih stranica (osnovica a i b). Srednja linija trapeza je paralelna osnovicama i jednaka njihovoj polovini zbira, a površina je proizvod srednje linije i visine.",
          formula: "m = [[a + b/2]] · P = [[a + b/2]] · h = m · h",
        },
        {
          title: "Pravilni mnogougao",
          text: "Pravilan mnogougao ima sve stranice i sve uglove jednake i može se podeliti na n jednakih jednakokrakih trouglova sa temenom u centru. Zbir uglova n-tougla je (n − 2) · 180°, a svaki ugao pravilnog n-tougla je (n − 2) · 180°/n.",
          formula: "zbir uglova = (n − 2) · 180° · ugao = [[(n − 2) · 180°/n]]",
        },
      ],
      examples: [
        {
          problem: "Paralelogram ima stranice a = 12 cm i b = 8 cm, a visina koja odgovara stranici a iznosi hₐ = 5 cm. Odredi površinu i obim.",
          steps: [
            { work: "P = a · hₐ = 12 · 5 = 60 cm².", note: "Osnovica puta odgovarajuća visina." },
            { work: "O = 2(a + b) = 2(12 + 8) = 40 cm.", note: "Naspramne stranice su jednake." },
            { work: "Provera preko druge visine: h_b = P/b = 60/8 = 7,5 cm.", note: "Kraćoj stranici odgovara duža visina." },
          ],
          answer: "P = 60 cm², O = 40 cm",
        },
        {
          problem: "Trapez ima osnovice a = 14 cm i b = 6 cm i visinu h = 5 cm. Odredi srednju liniju i površinu.",
          steps: [
            { work: "m = (a + b)/2 = (14 + 6)/2 = 10 cm.", note: "Srednja linija je polovina zbira osnovica." },
            { work: "P = m · h = 10 · 5 = 50 cm².", note: "Površina je proizvod srednje linije i visine." },
            { work: "Provera formulom: P = ((a + b) · h)/2 = (20 · 5)/2 = 50 cm².", note: "Isti rezultat." },
          ],
          answer: "m = 10 cm, P = 50 cm²",
        },
        {
          problem: "Romb ima dijagonale d₁ = 10 cm i d₂ = 24 cm. Odredi njegovu površinu i stranicu.",
          steps: [
            { work: "P = (d₁ · d₂)/2 = (10 · 24)/2 = 120 cm².", note: "Polovina proizvoda dijagonala." },
            { work: "Dijagonale se polove pod pravim uglom, pa a² = 5² + 12² = 25 + 144 = 169.", note: "Pitagorina teorema za polovine dijagonala." },
            { work: "a = 13 cm; obim romba je O = 4a = 52 cm.", note: "Sve stranice romba su jednake." },
          ],
          answer: "P = 120 cm², a = 13 cm",
        },
        {
          problem: "Pravilan šestougao ima stranicu a = 6 cm. Odredi njegovu površinu i unutrašnji ugao.",
          steps: [
            { work: "Pravilan šestougao se deli na 6 jednakostraničnih trouglova sa stranicom 6 cm.", note: "Centralni ugao je 360°/6 = 60°." },
            { work: "P₁ = (a²√3)/4 = (36√3)/4 = 9√3 cm².", note: "Površina jednakostraničnog trougla." },
            { work: "P = 6 · 9√3 = 54√3 cm².", note: "Ukupna površina šestougla." },
            { work: "α = (6 − 2) · 180°/6 = 720°/6 = 120°.", note: "Ugao pravilnog šestougla." },
          ],
          answer: "P = 54√3 cm², α = 120°",
        },
      ],
      watchOut: [
        "Kod paralelograma visina mora biti normalna na odgovarajuću osnovicu: P = a · hₐ, pa visina koja odgovara stranici b nije ista kao hₐ (osim kod pravougaonika).",
        "Kod romba P = (d₁ · d₂)/2 je polovina proizvoda dijagonala, a ne proizvod dijagonala; za d₁ = 10, d₂ = 24 površina je 120 cm².",
        "Srednja linija trapeza je polovina zbira osnovica, a ne zbir osnovica: m = (a + b)/2 = 10 cm za osnovice 14 cm i 6 cm.",
      ],
      keyPoints: [
        "Zbir uglova četvorougla je 360°; kod paralelograma naspramni uglovi jednaki, susedni suplementni.",
        "P paralelograma = a · hₐ, P pravougaonika = ab, P romba = d₁d₂/2, P kvadrata = a².",
        "P trapeza = ((a + b)/2) · h = m · h.",
        "Pravilan šestougao: 6 jednakostraničnih trouglova, P = 6 · (a²√3)/4.",
      ],
      quiz: [
        {
          prompt: "Pravougaonik ima stranice 9 cm i 4 cm. Kolika je njegova površina (u cm²)?",
          answer: "36",
          kind: "integer",
          explanation: "P = a · b = 9 · 4 = 36 cm².",
          steps: ["Površina pravougaonika je proizvod stranica.", "P = 9 · 4 = 36 cm²."],
        },
        {
          prompt: "Trapez ima osnovice 10 cm i 6 cm i visinu 4 cm. Kolika je njegova površina?",
          answer: "32 cm²",
          options: ["64 cm²", "32 cm²", "40 cm²", "16 cm²"],
          explanation: "P = ((a + b)/2) · h = ((10 + 6)/2) · 4 = 8 · 4 = 32 cm².",
          steps: ["Srednja linija: (10 + 6)/2 = 8 cm.", "P = 8 · 4 = 32 cm²."],
        },
        {
          prompt: "Romb ima dijagonale 6 cm i 8 cm. Koliki je njegov obim?",
          answer: "20 cm",
          options: ["24 cm", "28 cm", "20 cm", "48 cm"],
          explanation: "Stranica romba: a = √((6/2)² + (8/2)²) = √(9 + 16) = 5 cm, pa je O = 4 · 5 = 20 cm.",
          steps: ["Polovine dijagonala su 3 cm i 4 cm i obrazuju pravougli trougao sa stranicom romba.", "a = √(3² + 4²) = 5 cm; O = 4 · 5 = 20 cm."],
        },
        {
          prompt: "Koliko stepeni iznosi unutrašnji ugao pravilnog petougla?",
          answer: "108",
          kind: "integer",
          explanation: "Zbir uglova petougla je (5 − 2) · 180° = 540°, pa je svaki ugao 540°/5 = 108°.",
          steps: ["Zbir uglova n-tougla je (n − 2) · 180° = 3 · 180° = 540°.", "Podeli sa 5: 540°/5 = 108°."],
        },
        {
          prompt: "Dijagonala kvadrata stranice 5 cm iznosi:",
          answer: "5√2 cm",
          options: ["5√3 cm", "10 cm", "25 cm", "5√2 cm"],
          explanation: "Dijagonala kvadrata je d = a√2 = 5√2 cm (Pitagorina teorema: d² = 5² + 5² = 50).",
          steps: ["d² = a² + a² = 25 + 25 = 50.", "d = √50 = 5√2 cm."],
        },
      ],
    },
    {
      slug: "krug-uglovi-tetive-i-tangente",
      unitId: "s1-planimetrija",
      title: "Krug: uglovi, tetive i tangente",
      summary: "Naučićeš odnose centralnog i tetivnog ugla, tetivni i tangentni ugao, osobine tetiva, tangenti i tangentnih duži.",
      plainTalk:
        "Krug je skup svih tačaka ravni koje su jednako udaljene od centra O. Centralni ugao ima teme u centru i jednak je luku koji odseca, dok je tetivni (periferni) ugao, sa temenom na krugu, jednak polovini tog centralnog ugla nad istim lukom. Zato svi tetivni uglovi nad istim lukom imaju istu meru, a ugao nad prečnikom je uvek prav. Tangentni ugao između tetive i tangente u dodirnoj tački takođe je jednak polovini luka koji tetiva odseca.",
      why: "Osobine krugova i uglova u krugu koriste se u konstrukcijama, astronomiji, navigaciji, mašinstvu i pri dokazivanju geometrijskih tvrdnji.",
      uses: [
        "Konstrukcija kružnih lukova i zupčanika u mašinstvu",
        "Određivanje vidnog ugla i rastojanja u navigaciji",
        "Rešavanje zadataka sa upisanim i opisanim krugom trougla i četvorougla",
      ],
      notes: [
        {
          title: "Centralni i tetivni ugao",
          text: "Centralni ugao ima teme u centru kruga i jednak je luku koji odseca. Tetivni (periferni) ugao ima teme na krugu, a kraci su mu tetive; njegova mera je polovina centralnog ugla nad istim lukom.",
          formula: "β = [[α/2]] · α = 2β",
        },
        {
          title: "Tetivni uglovi nad istim lukom",
          text: "Svi tetivni uglovi nad istim lukom su jednaki, jer su jednaki polovini istog centralnog ugla. Tetivni ugao nad prečnikom je prav, jer mu odgovara opruženi centralni ugao od 180°.",
          formula: "nad prečnikom: β = [[180°/2]] = 90°",
        },
        {
          title: "Tetivni četvorougao",
          text: "Četvorougao je tetivan (može mu se opisati krug) ako i samo ako su mu naspramni uglovi suplementni, odnosno ako im je zbir 180°. Svaki pravougaonik i svaki kvadrat su tetivni četvorouglovi.",
          formula: "α + γ = β + δ = 180° ⇔ četvorougao je tetivan",
        },
        {
          title: "Tetive i rastojanje od centra",
          text: "Podudarne tetive su jednako udaljene od centra i odsecaju jednake lukove. Rastojanje od centra do tetive normalno je na tetivu i polovi je, pa se dužina tetive računa Pitagorinom teoremom.",
          formula: "t = 2√(r² − d²)",
        },
        {
          title: "Tangenta i tangentne duži",
          text: "Tangenta dodiruje krug u tačno jednoj tački, a poluprečnik do dodirne tačke normalan je na nju. Iz tačke van kruga mogu se povući dve tangente, a tangentne duži od te tačke do dodirnih tačaka su jednake. Ugao između tetive i tangente u dodirnoj tački jednak je polovini luka koji tetiva odseca.",
          formula: "OA ⊥ t u dodirnoj tački · PA = PB · tangentni ugao = [[luk/2]]",
        },
      ],
      examples: [
        {
          problem: "Centralni ugao nad lukom AB iznosi 130°. Koliki je tetivni ugao nad istim lukom, a koliki tetivni ugao nad komplementarnim lukom?",
          steps: [
            { work: "β = 130°/2 = 65°.", note: "Tetivni ugao je polovina centralnog." },
            { work: "Komplementarni luk ima 360° − 130° = 230°, pa je ugao nad njim 230°/2 = 115°.", note: "Ceo krug je 360°." },
            { work: "Provera: 65° + 115° = 180°, jer su to naspramni uglovi tetivnog četvorougla.", note: "Zbir naspramnih uglova je 180°." },
          ],
          answer: "65° i 115°",
        },
        {
          problem: "Iz tačke P van kruga povučene su tangente PA i PB. Ugao APB iznosi 50°. Koliki je manji centralni ugao AOB, gde je O centar kruga?",
          steps: [
            { work: "OA ⊥ PA i OB ⊥ PB, pa je ugao OAP = 90° i ugao OBP = 90°.", note: "Poluprečnik je normalan na tangentu." },
            { work: "U četvorouglu OAPB zbir uglova je 360°, pa je ugao AOB = 360° − 90° − 90° − 50° = 130°.", note: "Cetvorougao OAPB je tetivan." },
            { work: "Manji centralni ugao nad lukom AB je 130°, a tetivni ugao nad tim lukom bio bi 65°.", note: "Dopuna zadatka." },
          ],
          answer: "Ugao AOB = 130°",
        },
        {
          problem: "Tetiva je udaljena 6 cm od centra kruga poluprečnika 10 cm. Kolika je njena dužina?",
          steps: [
            { work: "Rastojanje od centra normalno je na tetivu i polovi je, pa je polovina tetive kateta pravouglog trougla sa hipotenuzom r = 10 cm.", note: "Poluprečnik do kraja tetive." },
            { work: "(t/2)² = r² − d² = 100 − 36 = 64.", note: "Pitagorina teorema." },
            { work: "t/2 = 8 cm, pa je t = 16 cm.", note: "Udvostruči polovinu tetive." },
          ],
          answer: "t = 16 cm",
        },
      ],
      watchOut: [
        "Tetivni ugao je polovina centralnog ugla nad istim lukom, a ne jednak njemu: centralni 130° daje tetivni 65°.",
        "Poluprečnik do dodirne tačke normalan je na tangentu, pa ugao između poluprečnika i tangente iznosi 90° — to je ključ za računanje u četvorouglu OAPB.",
        "Kod tetive rastojanje od centra deli tetivu na pola: t = 2√(r² − d²), a ne t = √(r² − d²).",
      ],
      keyPoints: [
        "Centralni ugao = luk; tetivni ugao = polovina centralnog, odnosno luka.",
        "Tetivni uglovi nad istim lukom su jednaki; ugao nad prečnikom je 90°.",
        "Tetivni četvorougao: naspramni uglovi suplementni (zbir 180°).",
        "Tetiva: t = 2√(r² − d²); tangenta ⊥ poluprečniku, tangentne duži iz iste tačke jednake.",
      ],
      quiz: [
        {
          prompt: "Centralni ugao iznosi 156°. Koliko stepeni ima tetivni ugao nad istim lukom?",
          answer: "78",
          kind: "integer",
          explanation: "Tetivni ugao je polovina centralnog: 156°/2 = 78°.",
          steps: ["Tetivni ugao je polovina centralnog ugla nad istim lukom.", "β = 156°/2 = 78°."],
        },
        {
          prompt: "Tetivni ugao nad prečnikom iznosi:",
          answer: "90°",
          options: ["90°", "45°", "60°", "180°"],
          explanation: "Prečniku odgovara centralni ugao od 180°, pa je tetivni ugao nad prečnikom 180°/2 = 90°.",
          steps: ["Prečnik odseca polukrug, pa je centralni ugao nad njim 180°.", "Tetivni ugao je polovina: 180°/2 = 90°."],
        },
        {
          prompt: "U tetivnom četvorouglu ABCD ugao A iznosi 65°. Koliki je ugao C?",
          answer: "115°",
          options: ["65°", "115°", "125°", "25°"],
          explanation: "Naspramni uglovi tetivnog četvorougla su suplementni: ugao C = 180° − 65° = 115°.",
          steps: ["Za tetivni četvorougao važi A + C = 180°.", "C = 180° − 65° = 115°."],
        },
        {
          prompt: "Tetiva je udaljena 5 cm od centra kruga poluprečnika 13 cm. Kolika je dužina tetive (u cm)?",
          answer: "24",
          kind: "integer",
          explanation: "(t/2)² = 13² − 5² = 169 − 25 = 144, pa je t/2 = 12 i t = 24 cm.",
          steps: ["Poluprečnik do kraja tetive je hipotenuza: (t/2)² = r² − d².", "(t/2)² = 169 − 25 = 144 ⇒ t/2 = 12 ⇒ t = 24 cm."],
        },
        {
          prompt: "Iz tačke P van kruga povučene su tangente PA i PB, a ugao APB iznosi 40°. Koliki je ugao AOB (O je centar)?",
          answer: "140°",
          options: ["50°", "40°", "140°", "100°"],
          explanation: "U četvorouglu OAPB uglovi kod A i B su pravi, pa je ugao AOB = 360° − 90° − 90° − 40° = 140°.",
          steps: ["OA ⊥ PA i OB ⊥ PB ⇒ uglovi OAP i OBP su 90°.", "Zbir uglova u četvorouglu OAPB je 360°: AOB = 360° − 180° − 40° = 140°."],
        },
      ],
    },
    {
      slug: "trigonometrija-pravouglog-trougla",
      unitId: "s1-planimetrija",
      title: "Trigonometrija pravouglog trougla",
      summary: "Naučićeš odnose stranica pravouglog trougla — sinus, kosinus i tangens — vrednosti za 30°, 45° i 60° i primene u rešavanju trouglova.",
      plainTalk:
        "U pravouglom trouglu odnosi stranica ne zavise od veličine trougla, već samo od uglova — to su trigonometrijske funkcije. Za oštar ugao α: sinus je odnos naspramne katete i hipotenuze, kosinus je odnos nalegle katete i hipotenuze, a tangens je odnos naspramne i nalegle katete. Znajući jedan ugao i jednu stranicu, možemo izračunati sve ostale stranice. Za uglove od 30°, 45° i 60° vrednosti su tačno poznate i lako se pamte, a osnovni identitet sin²α + cos²α = 1 važi za svaki oštar ugao.",
      why: "Trigonometrija pravouglog trougla omogućava merenje visina, udaljenosti i nagiba bez neposrednog pristupa, a temelj je za vektore, oscilacije i trigonometrijske funkcije u kasnijim razredima.",
      uses: [
        "Računanje visine zgrade ili planine iz ugla posmatranja i rastojanja",
        "Određivanje nagiba krova, rampe ili puta",
        "Rešavanje zadataka sa silama i komponentama vektora u fizici",
      ],
      notes: [
        {
          title: "Sinus i kosinus",
          text: "U pravouglom trouglu sa uglom α, kateta a je naspramna (naspram ugla α), kateta b je nalegla (uz ugao α), a c je hipotenuza. Sinus ugla α je odnos naspramne katete i hipotenuze, a kosinus odnos nalegle katete i hipotenuze.",
          formula: "sin α = [[naspramna/hipotenuza]] = [[a/c]] · cos α = [[nalegla/hipotenuza]] = [[b/c]]",
        },
        {
          title: "Tangens i kotangens",
          text: "Tangens ugla α je odnos naspramne i nalegle katete, a kotangens obrnut — odnos nalegle i naspramne katete. Vrednosti zavise samo od ugla, ne od veličine trougla, jer su svi pravougli trouglovi sa istim oštrim uglom slični.",
          formula: "tg α = [[naspramna/nalegla]] = [[a/b]] = [[sin α/cos α]] · ctg α = [[b/a]] = [[1/tg α]]",
        },
        {
          title: "Vrednosti za 30°, 45° i 60°",
          text: "Za ugao od 45° katete su jednake, pa je sinus i kosinus √2/2, a tangens 1. Za 30° i 60° koristimo polovinu jednakostraničnog trougla: kateta naspram 30° je polovina hipotenuze, pa je sin 30° = 1/2 i cos 60° = 1/2.",
          formula: "sin 30° = [[1/2]], cos 30° = [[√3/2]], tg 30° = [[√3/3]] · sin 45° = [[√2/2]], cos 45° = [[√2/2]], tg 45° = 1 · sin 60° = [[√3/2]], cos 60° = [[1/2]], tg 60° = √3",
        },
        {
          title: "Osnovni trigonometrijski identitet",
          text: "Za svaki oštar ugao α važi sin²α + cos²α = 1, što sledi direktno iz Pitagorine teoreme: a² + b² = c², pa deljenjem sa c² dobijamo (a/c)² + (b/c)² = 1. Tangens je količnik sinusa i kosinusa.",
          formula: "sin²α + cos²α = 1 · tg α = [[sin α/cos α]] · ctg α = [[cos α/sin α]]",
        },
        {
          title: "Rešavanje pravouglog trougla",
          text: "Rešiti pravougli trougao znači odrediti sve njegove stranice i uglove. Pored pravog ugla, dovoljno je poznavati još jedan oštar ugao i jednu stranicu, ili dve stranice; tada treću stranicu nalazimo Pitagorinom teoremom, a uglove preko trigonometrijskih funkcija ili zbira uglova 90°.",
          formula: "α + β = 90° · c = [[a/sin α]] = [[b/cos α]] · a = b · tg α",
        },
      ],
      examples: [
        {
          problem: "U pravouglom trouglu hipotenuza je c = 10 cm, a ugao α = 30°. Odredi katete a i b.",
          steps: [
            { work: "a = c · sin 30° = 10 · 1/2 = 5 cm.", note: "Kateta naspramna uglu α." },
            { work: "b = c · cos 30° = 10 · √3/2 = 5√3 cm.", note: "Kateta nalegla uz ugao α." },
            { work: "Provera: a² + b² = 25 + 75 = 100 = c².", note: "Pitagorina teorema." },
          ],
          answer: "a = 5 cm, b = 5√3 cm",
        },
        {
          problem: "U pravouglom trouglu kateta a = 6 cm nalazi se naspram ugla α, a ugao β = 45° nalazi se naspram katete b. Odredi katetu b i hipotenuzu c.",
          steps: [
            { work: "Pošto je β = 45°, i α = 90° − 45° = 45°, pa je trougao jednakokrak pravougli: b = a = 6 cm.", note: "Zbir oštrih uglova je 90°." },
            { work: "c = a/sin 45° = 6/(√2/2) = 6√2 cm.", note: "Sinus je odnos naspramne katete i hipotenuze." },
            { work: "Provera: 6² + 6² = 72 = (6√2)².", note: "Pitagorina teorema." },
          ],
          answer: "b = 6 cm, c = 6√2 cm",
        },
        {
          problem: "Sa rastojanja 40 m od podnožja zgrade ugao pod kojim se vidi vrh zgrade iznosi 35°. Ako je visina instrumenta 1,5 m, odredi visinu zgrade (tg 35° ≈ 0,700).",
          steps: [
            { work: "Nalegla kateta je 40 m, a ugao α = 35°.", note: "Pravi ugao je kod instrumenta." },
            { work: "h₁ = 40 · tg 35° ≈ 40 · 0,700 = 28 m.", note: "Visina iznad nivoa instrumenta." },
            { work: "h = h₁ + 1,5 = 28 + 1,5 = 29,5 m.", note: "Dodaj visinu instrumenta." },
          ],
          answer: "≈ 29,5 m",
        },
        {
          problem: "Izračunaj vrednost izraza sin²30° + cos²60° + tg 45°.",
          steps: [
            { work: "sin 30° = 1/2, pa je sin²30° = 1/4.", note: "Kvadriraj vrednost sinusa." },
            { work: "cos 60° = 1/2, pa je cos²60° = 1/4.", note: "Kvadriraj vrednost kosinusa." },
            { work: "tg 45° = 1, pa je zbir 1/4 + 1/4 + 1 = 3/2 = 1,5.", note: "1/4 + 1/4 = 1/2." },
          ],
          answer: "3/2 = 1,5",
        },
      ],
      watchOut: [
        "Sinus je odnos naspramne katete i hipotenuze, a kosinus nalegle i hipotenuze; lako je pobrkati katete, pa prvo označi koji ugao posmatraš.",
        "Hipotenuza je najduža stranica, pa su sin α i cos α uvek manji od 1 za oštar ugao; vrednost veća od 1 ukazuje na grešku.",
        "Kod ugla elevacije ne zaboravi visinu instrumenta: tg α daje samo visinu iznad nivoa oka, pa se na kraju dodaje 1,5 m.",
      ],
      keyPoints: [
        "sin α = a/c, cos α = b/c, tg α = a/b (a naspramna, b nalegla, c hipotenuza).",
        "sin 30° = 1/2, sin 45° = √2/2, sin 60° = √3/2; kosinusi su obrnuti.",
        "sin²α + cos²α = 1 i tg α = sin α/cos α.",
        "Za rešavanje trougla dovoljni su jedan oštar ugao i jedna stranica ili dve stranice.",
      ],
      quiz: [
        {
          prompt: "U pravouglom trouglu kateta naspramna uglu α iznosi 3 cm, a hipotenuza 5 cm. Koliko je sin α? (Zapiši kao skraćeni razlomak.)",
          answer: "3/5",
          kind: "fraction",
          explanation: "sin α = naspramna/hipotenuza = 3/5.",
          steps: ["Sinus je odnos naspramne katete i hipotenuze.", "sin α = 3/5."],
        },
        {
          prompt: "Koliko je cos 60°?",
          answer: "1/2",
          options: ["√3/2", "√2/2", "1", "1/2"],
          explanation: "cos 60° = 1/2, jer je u trouglu sa uglovima 30° i 60° kateta nalegla uglu 60° jednaka polovini hipotenuze.",
          steps: ["Nalegla kateta uz ugao 60° je kraća kateta trougla 30°–60°–90°.", "Ona je polovina hipotenuze, pa je cos 60° = 1/2."],
        },
        {
          prompt: "U pravouglom trouglu kateta a = 7 cm nalazi se naspram ugla α = 45°. Kolika je druga kateta b (u cm)?",
          answer: "7",
          kind: "integer",
          explanation: "tg 45° = a/b = 1, pa je b = a = 7 cm.",
          steps: ["tg α = a/b ⇒ b = a/tg α.", "tg 45° = 1, pa je b = 7/1 = 7 cm."],
        },
        {
          prompt: "Koliko je tg 60° · ctg 60° + sin²30° + cos²30°?",
          answer: "2",
          kind: "integer",
          explanation: "tg 60° · ctg 60° = 1, a sin²30° + cos²30° = 1, pa je zbir 2.",
          steps: ["Tangens i kotangens istog ugla su recipročni: tg 60° · ctg 60° = 1.", "Po osnovnom identitetu sin²30° + cos²30° = 1.", "Ukupno: 1 + 1 = 2."],
        },
        {
          prompt: "U pravouglom trouglu hipotenuza je 8 cm, a ugao α = 30°. Kateta naspramna uglu α iznosi:",
          answer: "4 cm",
          options: ["4 cm", "4√3 cm", "8 cm", "2 cm"],
          explanation: "a = c · sin 30° = 8 · 1/2 = 4 cm.",
          steps: ["Sinus je odnos naspramne katete i hipotenuze: a = c · sin α.", "a = 8 · 1/2 = 4 cm."],
        },
      ],
    },
  ],
};
