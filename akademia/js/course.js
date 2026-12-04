// Starter wyceny Funduszu Hossa ProCapital (wydanie grudzień 2026) w formie kursu.
// Układ modułów odpowiada podręcznikowi; nazewnictwo zgodne ze Słownikiem funduszu.
const STD = (t) => `<div class="callout std"><b>Standard Funduszu</b>${t}</div>`;
const ERR = (t) => `<div class="callout err"><b>Błąd blokujący</b>${t}</div>`;
const LIT = (t) => `<div class="callout"><b>Praktyka i literatura</b>${t}</div>`;
const TIP = (t) => `<div class="callout tip"><b>Wskazówka</b>${t}</div>`;
const F = (t) => `<pre class="formula">${t}</pre>`;
const TBL = (head, rows) => `<table class="tbl"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const SRC = 'Starter wyceny, wyd. grudzień 2026';

const Course = [
  {
    id: 'm1', title: 'Proces wyceny w Funduszu',
    lessons: [
      {
        id: 'a1', title: 'Repozytorium i 10 etapów pracy',
        src: `${SRC}, moduł 1.1–1.2`,
        body: `<p>Wszystkie szablony, poradniki, listy kontrolne i modele są w zespole <b>GRP2024_Fundusz Hossy</b> na Microsoft Teams (zakładka Documents, kanał General, katalog <b>Analitycy</b>).</p>
<ul>
<li><b>Członkowie_Spółki_Portfel.xlsx</b>: przydziały spółek, weryfikator z Komitetu Inwestycyjnego (KI), bieżący etap prac (1/10–10/10), daty ostatnich wycen i raportów wynikowych.</li>
<li><b>Szablony, wzory, poradniki</b>: Checklista_Wyceny_Funduszu, Slownik_Funduszu, szablon aktualizacji analizy (PPTX), szablon modelu (Excel) i raportu analitycznego (PPTX). Pracę zaczyna się od kopii szablonu.</li>
<li><b>Wyceny_Spółek</b>: osobny folder na każdą spółkę z modelem roboczym i finalnym, wypełnioną checklistą i raportem PDF.</li>
</ul>
<p>Postęp odznacza się na bieżąco w arkuszu przydziałów:</p>
${TBL(['Etap', 'Status', 'Zakres prac'], [
  ['1/10', 'Zbieranie danych', 'Weryfikacja wymogów portfelowych, sprawozdania roczne i kwartalne z IR lub ESPI.'],
  ['2/10', 'Analiza sektora', 'Grupa GICS, rynek docelowy (TAM, CAGR), pięć sił Portera, teza biznesowa.'],
  ['3/10', 'Analiza finansów spółki', 'RZiS, Bilans i CF w Excelu, test A = P, zdarzenia jednorazowe.'],
  ['4/10', 'Analiza fundamentalna', 'Marże historyczne, ROIC, rotacje DIOH, DSO, DPO, CCC.'],
  ['5/10', 'Prognoza przychodu', 'Drivery biznesowe z rozbiciem bieżących kwartałów.'],
  ['6/10', 'Prognoza kosztów', 'Koszty stałe i zmienne, podatek operacyjny, NOPAT, CAPEX, ΔNWC, FCFF.'],
  ['7/10', 'Szacowanie WACC', 'Rf (10PLY.B), ERP dla Polski, beta z bazy europejskiej Damodarana, kd.'],
  ['8/10', 'Ostateczna wycena', 'DCF, Most Kapitałowy, tabela wrażliwości 5 × 5, wycena porównawcza.'],
  ['9/10', 'Prezentacja', 'Raport albo 4-stronicowa Aktualizacja analizy bez zakazanego słownictwa.'],
  ['10/10', 'Wycena gotowa', 'Checklista 28 punktów, prezentacja na KI, poprawki, PDF bez metadanych.'],
])}`,
        quiz: [{ q: 'Na którym etapie powstaje tabela wrażliwości 5 × 5 i Most Kapitałowy?', options: ['3/10 Analiza finansów spółki', '8/10 Ostateczna wycena', '10/10 Wycena gotowa'], answer: 1, expl: 'Etap 8/10 składa DCF, Most Kapitałowy, tabelę wrażliwości i wycenę porównawczą.' }],
      },
      {
        id: 'a2', title: 'Harmonogram aktualizacji i język publikacji',
        src: `${SRC}, moduł 1.3 i dodatek A; Słownik funduszu`,
        body: `${STD(`<ul class="clean">
<li><b>Zasada 1 miesiąca po wynikach</b>: każda spółka objęta pokryciem jest aktualizowana w ciągu miesiąca od publikacji raportu okresowego (rocznego, półrocznego, kwartalnego). Po terminie arkusz sygnalizuje nieaktualność wyceny.</li>
<li><b>Zdarzenia nadzwyczajne</b>: emisja akcji, znaczące przejęcie lub sprzedaż aktywa, kontrakt zmieniający skalę działalności albo rewizja strategii wymagają niezwłocznej aktualizacji, bez czekania na kolejny raport.</li>
<li><b>Zatwierdzenie przez KI</b>: po pozytywnej weryfikacji wpisuje się datę aktualizacji i datę ostatnich wyników ujętych w modelu.</li>
</ul>`)}
<p><b>Fundusz nie udziela rekomendacji inwestycyjnych.</b> W raportach, prezentacjach, grafikach i nazwach plików podaje się wyłącznie <b>wynik wyceny (cenę modelową)</b> oraz <b>odchylenie od kursu rynkowego</b>.</p>
${F('Odchylenie od kursu rynkowego = wynik wyceny / kurs rynkowy z dnia analizy − 1')}
<p>Zamiast ocen typu „przewartościowana” albo „tania” podaje się liczbę, np. „Wynik wyceny jest o 22,8% niższy od kursu”. Pełną listę zamienników omawia lekcja o Słowniku funduszu.</p>`,
        quiz: [
          { q: 'Spółka ogłosiła duże przejęcie dwa tygodnie po raporcie kwartalnym. Kiedy aktualizujesz wycenę?', options: ['Przy kolejnym raporcie kwartalnym', 'Niezwłocznie, to zdarzenie nadzwyczajne', 'Tylko jeśli kurs zmieni się o 10%'], answer: 1, expl: 'Przejęcie zmienia model biznesu, więc wymaga aktualizacji poza cyklem wynikowym.' },
          { q: 'Wynik wyceny to 80 zł, kurs z dnia analizy 100 zł. Jak to zapisujesz?', options: ['Downside 20%', 'Odchylenie wyniku wyceny od kursu wynosi −20,0%', 'Spółka jest przewartościowana'], answer: 1, expl: 'Słownik funduszu: podajemy liczbę (odchylenie od kursu), bez etykiet kierunkowych.' },
        ],
      },
      {
        id: 'a3', title: 'Mentalność analityka',
        src: 'Prezentacja „Akademia Wycen Przedsiębiorstw” Komitetu Inwestycyjnego; Starter wyceny, moduł 2',
        body: `<p>„Arkusz pełni wyłącznie funkcję narzędzia przeliczającego przyjęte założenia ekonomiczne.” Większość błędów powstaje, zanim analityk wpisze pierwszą liczbę. Komitet Inwestycyjny wskazuje powtarzające się pułapki:</p>
<ol class="steps">
<li><b>Złudzenie wiedzy z AI.</b> Podsumowania są dobre na start, ale wnioski bywają płytkie. Każdy buduje model od zera i rozumie biznes, który modeluje.</li>
<li><b>Iluzja precyzji.</b> Rozbudowany Excel nie oznacza lepszej wyceny. Dobry analityk wie, co pominąć, i skupia się na rdzeniu biznesu.</li>
<li><b>Zła tożsamość spółki.</b> Zanim dobierzesz grupę porównawczą, opisz model biznesowy i ustal, na czym spółka zarabia najwięcej.</li>
<li><b>Przywiązanie do tezy.</b> Wynik wyceny niższy od kursu to pełnoprawny wniosek z analizy, a nie porażka.</li>
<li><b>Dopasowywanie WACC do wyniku.</b> Każdy parametr kosztu kapitału ma źródło i datę.</li>
</ol>
${LIT(`Damodaran odróżnia wartość wewnętrzną (Value) z przepływów DCF od ceny rynkowej (Price), kształtowanej krótkoterminowo przez nastroje, płynność i przepływy kapitału. Zadaniem analizy jest wyliczenie wartości i wyjaśnienie przyczyn odchylenia kursu od wyceny (Investment Valuation, 4 wyd., rozdz. 1).`)}`,
        quiz: [{ q: 'Wycena wyszła o 25% poniżej kursu. Co robisz?', options: ['Podnoszę marże, aż odchylenie zniknie', 'Sprawdzam założenia; jeśli są obronione, przedstawiam wynik i wyjaśniam przyczyny odchylenia', 'Obniżam WACC o 2 p.p.'], answer: 1, expl: 'Odchylenie od kursu jest wynikiem analizy. Trzeba je wyjaśnić, a nie usuwać zmianą założeń.' }],
      },
    ],
  },
  {
    id: 'm2', title: 'Selekcja spółki, GICS i analiza biznesu',
    lessons: [
      {
        id: 'b1', title: 'Wymogi formalne, GICS i limity portfela',
        src: `${SRC}, moduł 2.1; Checklista pkt 1`,
        body: `${STD(`<ul class="clean">
<li><b>Staż na giełdzie</b>: co najmniej 252 sesje notowań na GPW albo NewConnect (pełny rok handlu).</li>
<li><b>Płynność</b>: na NewConnect średni dzienny obrót z ostatnich 60 sesji minimum 50 000 PLN.</li>
<li><b>Sprawozdania</b>: 2–5 pełnych lat rocznych oraz 1–2 lata kwartalne w spójnym standardzie (preferencyjnie MSSF / ESEF).</li>
<li><b>Klasyfikacja</b>: wyłącznie GICS (11 sektorów, 25 grup branżowych). Klasyfikacji GPW się nie stosuje, bo utrudnia mapowanie na europejską bazę Damodarana i międzynarodową grupę porównawczą.</li>
<li><b>Limity portfela</b>: maks. 40% części akcyjnej w jednym sektorze GICS, maks. 2 spółki z tej samej grupy branżowej, maks. 3 spółki z NewConnect w docelowym portfelu 15 pozycji.</li>
</ul>`)}`,
        quiz: [
          { q: 'Spółka z NewConnect ma 400 sesji historii i średni obrót 30 tys. zł z 60 sesji. Czy spełnia wymogi?', options: ['Tak', 'Nie: obrót jest poniżej 50 000 PLN', 'Nie: za krótka historia'], answer: 1, expl: 'Historia spełnia próg 252 sesji, ale obrót na NewConnect musi wynosić co najmniej 50 000 PLN dziennie.' },
          { q: 'W portfelu są już dwie spółki z tej samej grupy branżowej GICS. Trzecia z tej grupy…', options: ['może wejść, jeśli sektor ma < 40%', 'przekracza limit 2 spółek na grupę branżową', 'wymaga tylko zgody analityka'], answer: 1, expl: 'Limit to maksymalnie 2 spółki z tej samej grupy branżowej GICS.' },
        ],
      },
      {
        id: 'b2', title: 'Analiza modelu biznesowego',
        src: `${SRC}, moduł 2.2; Damodaran, Investment Valuation (4 wyd.), rozdz. 1 i 13`,
        body: `<p>Przed otwarciem arkusza odpowiedz w 3–5 zdaniach na trzy pytania:</p>
<ol class="steps">
<li><b>Jak spółka generuje wynik?</b> Linie przychodowe (abonamenty czy jednorazowe kontrakty), profil odbiorców (B2B, B2C, sektor publiczny), dominujące koszty, model kapitałochłonny (heavy asset) czy lekki (light asset).</li>
<li><b>Na czym opiera się przewaga albo słabość?</b> Marka i siła cenowa, koszt zmiany dostawcy, patenty, sieć dystrybucji, przewaga kosztowa ze skali.</li>
<li><b>Co może zmienić wycenę w 12–24 miesiące?</b> Nowy zakład lub sieć, zmiana miksu sprzedaży, koniec cyklu wysokiego CAPEX-u, redukcja zadłużenia, regulacje.</li>
</ol>
<p><b>Lista kontrolna biznesu</b>: powtarzalność sprzedaży i koncentracja na największym kliencie i dostawcy; cykliczność i dominujący kwartał; zdolność przenoszenia kosztów (płaca minimalna, waluty, energia, klauzule waloryzacyjne); wiarygodność zarządu (realizacja prognoz i budżetów z ostatnich 2–3 lat), akcjonariat, emisje i transakcje z podmiotami powiązanymi.</p>
${LIT(`Zasada <i>Narrative and Numbers</i> (Damodaran, rozdz. 13): opis i arkusz muszą się zgadzać. Silna pozycja cenowa musi być widoczna w marży brutto, a ekspansja zagraniczna w kosztach sprzedaży, CAPEX albo kapitale obrotowym.`)}`,
        quiz: [{ q: 'W raporcie piszesz o „silnej pozycji cenowej spółki”, a w modelu marża brutto spada co roku. Co jest nie tak?', options: ['Nic, to dwie niezależne części raportu', 'Narracja nie zgadza się z liczbami; trzeba skorygować opis albo założenia', 'Trzeba podnieść WACC'], answer: 1, expl: 'Narrative and Numbers: założenie o sile cenowej musi znaleźć potwierdzenie w marży.' }],
      },
      {
        id: 'b3', title: 'Sektor: TAM, CAGR i pięć sił Portera',
        src: `${SRC}, moduł 2.3`,
        body: `<p>Każda prognoza sprzedaży odnosi się do realnej wielkości rynku. W raporcie i modelu wykazuje się <b>rynek docelowy (TAM)</b> i jego <b>CAGR</b> ze źródłem i datą publikacji (izby branżowe, GUS, PMR, Euromonitor, raporty spółki).</p>
${STD(`Reguła weryfikacji KI: jeśli sektor rośnie 4% rocznie, przyjęcie 15% przez pięć lat wymaga wskazania konkretnych przewag, dzięki którym spółka przejmuje udziały konkurentów.`)}
<p>Pięć sił Portera ocenia się w skali niska / średnia / wysoka i wiąże z parametrami modelu:</p>
${TBL(['Siła', 'Przełożenie na model DCF'], [
  ['Rywalizacja w branży', 'Tempo spadku albo stabilizacji marży brutto i EBIT.'],
  ['Siła odbiorców', 'Terminy spływu należności (DSO) i presja rabatowa.'],
  ['Siła dostawców', 'Ryzyko wzrostu COGS i terminy płatności (DPO).'],
  ['Bariery wejścia', 'Jak długo ROIC utrzymuje się powyżej WACC przed zrównaniem do średniej sektora.'],
  ['Groźba substytutów', 'Długoterminowa ścieżka wolumenu i ryzyko starzenia oferty.'],
])}
<p><b>Makro</b>: wyodrębnij 2–3 główne zmienne, np. kursy walut (z uwzględnieniem hedgingu, który przesuwa efekt o 1–2 kwartały), stopy i inflację według projekcji NBP. <b>Benchmarki</b>: marże EBITDA/EBIT, CAPEX/przychody i NWC/przychody porównuje się z medianą grupy porównawczej albo branży europejskiej (Damodaran). W długim horyzoncie wskaźniki zbiegają do średniej branżowej, chyba że spółka ma trwałą barierę ochronną.</p>`,
        quiz: [{ q: 'Wysoka siła przetargowa odbiorców (skoncentrowane sieci handlowe) przekłada się w modelu przede wszystkim na…', options: ['wyższe DSO i presję na ceny', 'niższy CAPEX', 'wyższą stopę g w TV'], answer: 0, expl: 'Silni odbiorcy wydłużają terminy płatności (DSO) i wymuszają rabaty.' }],
      },
      {
        id: 'b4', title: 'Kiedy FCFF, a kiedy inny model',
        src: `${SRC}, moduł 2.4`,
        body: `<p>Standard FCFF + wycena porównawcza dotyczy typowych przedsiębiorstw operacyjnych: produkcji, handlu, usług, medycyny i diagnostyki, IT/SaaS i budownictwa. W trzech przypadkach konstrukcję modelu uzgadnia się wcześniej z weryfikatorem KI:</p>
${TBL(['Typ biznesu', 'Przykłady', 'Metodyka'], [
  ['Finanse, brokerzy, TFI, giełda', 'GPW, XTB, Quercus TFI, Kruk', 'Dług i środki klientów są częścią działalności operacyjnej, więc NWC, CAPEX − D&A i EV/EBITDA tracą sens. Modele kapitałowe (FCFE, DDM, Residual Income) z ke, mnożniki P/E i P/BV.'],
  ['Deweloperzy i nieruchomości', 'Dom Development, Archicom, MLP Group', 'Wynik księgowy skacze z harmonogramem przekazań lub przeszacowań. NAV / RNAV, przepływy projektowe, P/BV.'],
  ['Wczesna faza / R&D ze stratą', 'Selvita, XTPL', 'Horyzont 5-letni nie wystarcza. Wydłużona prognoza do komercjalizacji albo rNPV z jawnym finansowaniem etapów.'],
])}`,
        quiz: [{ q: 'Wyceniasz dom maklerski. Który mnożnik jest właściwy?', options: ['EV/EBITDA', 'P/E i P/BV', 'EV/Sales'], answer: 1, expl: 'W sektorze finansowym środki klientów i dług są operacyjne, więc stosuje się mnożniki kapitałowe.' }],
      },
    ],
  },
  {
    id: 'm3', title: 'Dane finansowe i higiena arkusza',
    lessons: [
      {
        id: 'c1', title: 'Źródła danych i zakres historii',
        src: `${SRC}, moduł 3.1; Checklista pkt 6–8`,
        body: `${STD(`<ul class="clean">
<li><b>Wyłącznie raporty pierwotne</b>: skonsolidowane sprawozdania z sekcji IR, ESPI, pliki ESEF i zapisy konferencji wynikowych. Agregatory często scalają pozostałe koszty operacyjne z podstawowymi, zniekształcają amortyzację albo pomijają leasing MSSF 16.</li>
<li><b>Historia</b>: 2–5 pełnych lat rocznych (optymalnie 3–5, żeby uchwycić cykl marż i inwestycji) oraz 1–2 lata kwartalne do sezonowości.</li>
<li><b>Jednostki</b>: w całym skoroszycie jednolite (tys. PLN albo mln PLN); sprawdź przekształcenia danych porównawczych (restatement).</li>
<li><b>Test zamknięcia</b>: w każdym okresie Aktywa − Pasywa = 0,00, a zmiana gotówki w Cash Flow odpowiada różnicy gotówki z kolejnych bilansów (po różnicach kursowych).</li>
</ul>`)}
<p>RZiS i Cash Flow pokazują strumienie narastające (np. 9 albo 12 miesięcy), a bilans stan na koniec okresu. Te różnice trzeba mieć w głowie przy każdym mapowaniu danych.</p>`,
        quiz: [{ q: 'Agregator pokazuje „koszty operacyjne” jedną liczbą, a spółka raportuje je w kilku pozycjach. Co robisz?', options: ['Używam liczby z agregatora', 'Przepisuję pozycje ze sprawozdania i not', 'Dzielę po równo'], answer: 1, expl: 'Dane pochodzą wyłącznie z raportów pierwotnych; agregatory scalają pozycje.' }],
      },
      {
        id: 'c2', title: 'Mapowanie: IV kwartał, D&A, CAPEX i one-offy',
        src: `${SRC}, moduł 3.2`,
        body: `<ol class="steps">
<li><b>IV kwartał</b>: spółki nie publikują osobnego raportu za Q4. Dane wynikowe i przepływowe liczysz jako rok (12M) − 9M narastająco. Bilansu nie odejmujesz: stan na 31 grudnia z raportu rocznego jest stanem na koniec Q4.</li>
<li><b>Amortyzacja (D&A)</b>: w wariancie kalkulacyjnym RZiS jest rozbita między koszt własny, koszty sprzedaży i ogólnego zarządu. Łączną wartość bierzesz z Cash Flow operacyjnego (korekta o amortyzację) albo z noty kosztów rodzajowych.</li>
<li><b>CAPEX</b>: z Cash Flow inwestycyjnego jako suma wydatków na nabycie rzeczowych aktywów trwałych oraz WNiP. Dotacje i zwroty z osobnej linii CFI pokazujesz oddzielnie.</li>
<li><b>Zdarzenia jednorazowe</b>: rezerwy, odpisy, zysk ze sprzedaży nieruchomości, kary, odszkodowania, koszty doradztwa M&A (zwykle w pozostałych przychodach i kosztach operacyjnych). Dane raportowane zostają w tabeli źródłowej, a korekty idą do osobnych wierszy pod RZiS, tak żeby przejście od EBIT raportowanego do <b>Adj. EBIT</b> było jawne.</li>
</ol>
${F('Q4 (RZiS, CF) = rok (12M) − 9M narastająco\nQ4 (bilans)   = stan na 31.12 z raportu rocznego')}`,
        quiz: [{ q: 'Przychody za 9M wynoszą 720, a za cały rok 1 000. Ile wynoszą przychody za Q4?', options: ['250', '280', '1 000'], answer: 1, expl: 'Q4 = 12M − 9M = 1 000 − 720 = 280.' }],
      },
      {
        id: 'c3', title: 'Zero Naked Inputs i zakaz dyskontowania historii',
        src: `${SRC}, moduł 3.3; Checklista pkt 10 i 23`,
        body: `<p>W modelach Funduszu obowiązuje zasada <b>Zero Naked Inputs</b>: każda wartość wpisana ręcznie (kolorem niebieskim) ma wskazane pochodzenie.</p>
<ul>
<li><b>Kolumna Źródło / Nota</b> przy każdym wierszu danych historycznych, długu, liczby akcji i parametrów WACC, np. „Skons. RS 2025, Nota 14, s. 41” albo „ESPI 18/2026 z dn. 14.04.2026”.</li>
<li><b>Notatka w komórce</b> (Shift + F2) przy każdym parametrze prognozy: dynamice przychodów, marżach, CAPEX, dniach rotacji NWC.</li>
<li>W zakładce prognozy wszystkie komórki liczą się formułami z zakładki Założenia, bez ręcznych nadpisań.</li>
</ul>
${ERR(`<b>Zakaz dyskontowania minionych kwartałów.</b> Przy wycenie w trakcie roku pierwszy okres prognozy obejmuje tylko pozostałe kwartały (Q3 + Q4 po wynikach półrocznych, sam Q4 po wynikach za trzy kwartały). Gotówka z minionych kwartałów jest już w bilansie i w Moście Kapitałowym, więc ponowne zdyskontowanie zawyża wynik wyceny.`)}`,
        quiz: [{ q: 'Wycena po wynikach za 3Q. Które przepływy bieżącego roku dyskontujesz?', options: ['Cały rok', 'Tylko Q4', 'Q3 i Q4'], answer: 1, expl: 'Minione kwartały są już w bilansie, więc w DCF zostaje tylko Q4.' }],
        exercise: 'ebit-hardcoded',
      },
    ],
  },
  {
    id: 'm4', title: 'Model standalone: od przychodów do FCFF',
    lessons: [
      {
        id: 'd1', title: 'Układ zakładek modelu',
        src: `${SRC}, moduł 4 (wstęp), 4.1 i 4.6`,
        body: `<p>Standardem jest wycena <b>standalone</b>: prognoza od przychodów do EBIT/EBITDA, potem podatek operacyjny, D&A, CAPEX i zmiana NWC, bez bilansowania pełnego bilansu w każdym roku. Jeśli na Teamsie jest szablon modelu, pracę zaczyna się na jego kopii w folderze spółki.</p>
${TBL(['Nr', 'Zakładka', 'Zawartość'], [
  ['1', 'Dane_hist', 'RZiS, Bilans, Cash Flow (roczne i kwartalne), test A = P, kolumna Źródło/Nota, korekty one-offów.'],
  ['2', 'Założenia', 'Parametry makro (inflacja, płace, kursy), drivery przychodów, docelowe marże, stawki CAPEX, dni rotacji NWC.'],
  ['3', 'Prognoza_FCFF', 'Przychody, koszty, EBITDA, EBIT, podatek operacyjny, NOPAT, D&A, CAPEX, ΔNWC, FCFF.'],
  ['4', 'WACC', 'Market Cap, dług finansowy z MSSF 16, Rf (10PLY.B), ERP, beta Damodaran Europe + Hamada, kd.'],
  ['5', 'DCF_Most_Wrażliwość', 'Dyskontowanie, Terminal Value, udział PV(TV)/EV, Most Kapitałowy, tabela wrażliwości 5 × 5.'],
  ['6', 'Porównawcza', 'Grupa porównawcza (GICS), mnożniki, oczyszczone mediany / HARMEAN, wycena końcowa z wagami metod.'],
])}
${F('Dane_hist → Założenia → Prognoza_FCFF → WACC → DCF i Most → wynik końcowy (wrażliwość, porównawcza, wagi, odchylenie)')}`,
        quiz: [{ q: 'W której zakładce powinny być dni rotacji NWC przyjęte do prognozy?', options: ['Dane_hist', 'Założenia', 'DCF_Most_Wrażliwość'], answer: 1, expl: 'Wszystkie parametry prognozy mieszkają w zakładce Założenia, a prognoza się do nich odwołuje.' }],
      },
      {
        id: 'd2', title: 'FCFF i podatek operacyjny',
        src: `${SRC}, moduł 4.2; Checklista pkt 17`,
        body: `${F('FCFF = EBIT − MAX(0; EBIT × T) + D&A − CAPEX − ΔNWC\n       └──────── NOPAT ────────┘        (T = 19%)')}
${STD(`<ul class="clean">
<li><b>Hipotetyczny podatek od EBIT</b> zamiast CIT zapłaconego z Cash Flow. DCF wyznacza wartość przy założeniu finansowania w 100% kapitałem własnym, a korzyść podatkowa z odsetek jest już w WACC w składniku kd × (1 − T). Podatek z RZiS lub CF (obniżony o koszty finansowe) liczyłby tarczę podwójnie.</li>
<li>Stosujesz ustawową stawkę <b>19%</b> i formułę <code>=MAX(0, EBIT*T)</code>. Wyjątek: udokumentowana, wieloletnia niższa stawka efektywna (strefa ekonomiczna, IP Box), opisana w notatce.</li>
<li><b>Strata operacyjna</b>: MAX(0; …) chroni przed ujemnym podatkiem. Tarczę ze strat podatkowych z lat ubiegłych ujmuje się odrębnie.</li>
<li><b>Test kontrolny</b>: w rozwijającej się spółce zwykle FCFF &lt; NOPAT (reinwestycje). Jeśli w którymś roku FCFF &gt; NOPAT, model zawiera jednoznaczne uzasadnienie.</li>
</ul>`)}`,
        quiz: [
          { q: 'EBIT = −40, T = 19%. Ile wynosi NOPAT?', options: ['−32,4', '−40', '−47,6'], answer: 1, expl: 'Podatek = MAX(0; −40 × 19%) = 0, więc NOPAT = EBIT = −40.' },
          { q: 'Dlaczego nie bierzesz podatku zapłaconego z Cash Flow?', options: ['Bo jest trudno dostępny', 'Bo zawiera efekt odsetek, a tarcza podatkowa jest już w WACC', 'Bo jest zawsze zerowy'], answer: 1, expl: 'Podatek rzeczywisty jest obniżony o tarczę z odsetek, którą ujmuje kd × (1 − T) w WACC.' },
        ],
        exercise: 'tax-op',
      },
      {
        id: 'd3', title: 'Prognoza przychodów',
        src: `${SRC}, moduł 4.3; Checklista pkt 9, 11 i 12`,
        body: `<p><b>Zakaz arbitralnego stałego procentu.</b> Przychody wynikają z mierzalnych driverów:</p>
<ul>
<li><b>Bottom-up</b>: liczba placówek × powierzchnia × sprzedaż z m²; baza klientów × ARPU; moce produkcyjne × wykorzystanie × cena; w spółkach projektowych portfel zamówień i harmonogram realizacji. W prognozie kwartalnej uwzględnia się efekt kalendarzowy (dni robocze, zmiany, sezonowość q/q).</li>
<li><b>Top-down</b>: TAM × zakładany udział rynkowy. Służy do sprawdzenia realizmu bottom-up i eliminacji nierealnych udziałów pod koniec prognozy.</li>
</ul>
${STD(`<b>Horyzont 5–10 lat.</b> Spółka dojrzała zwykle 5 lat; podmiot w dużym programie inwestycyjnym albo ekspansji sieci 7–10 lat, aż dynamika ustabilizuje się w pobliżu g = 2,50%. Wzrost przychodów i FCFF w ostatnim roku prognozy zbiega do 2,50%.`)}`,
        quiz: [{ q: 'Sieć ma 300 sklepów, otwiera 40 rocznie, przychód na średni sklep to 5 mln zł. Ile wynoszą przychody, jeśli liczysz od średniej liczby sklepów w roku?', options: ['1 500 mln zł', '1 600 mln zł', '1 700 mln zł'], answer: 1, expl: 'Średnio (300 + 340) / 2 = 320 sklepów × 5 mln zł = 1 600 mln zł.' }],
        exercise: 'rev-stores',
      },
      {
        id: 'd4', title: 'Koszty, marże i sezonowość',
        src: `${SRC}, moduł 4.3; Checklista pkt 11`,
        body: `<ul>
<li><b>Koszty zmienne</b> (materiały, towary, podwykonawcy, logistyka wysyłki) wiąże się z przychodami jako procent, z korektą o miks sprzedaży i efekt skali zakupowej.</li>
<li><b>Koszty stałe</b> (administracja, zarząd, czynsze, biura, IT) prognozuje się nominalnie przez indeksację (projekcja CPI, dynamika wynagrodzeń) i skokowe korekty przy wzroście skali. Taki podział pokazuje dźwignię operacyjną: koszty stałe rosną wolniej od sprzedaży, więc rośnie marża EBIT.</li>
<li><b>Konwergencja marż</b>: szczegółowe zmiany marż skupiają się na najbliższych 3 latach. Bez uzasadnionych przesłanek utrzymuje się dalej stałą marżę. Docelową marżę EBITDA/EBIT zestawia się ze średnią historyczną spółki i medianą sektora; skok ponad poziom branżowy bez uzasadnienia to błąd merytoryczny.</li>
<li><b>Sezonowość</b>: kwartały bieżącego roku prognozuje się r/r względem tego samego kwartału poprzedniego roku.</li>
</ul>`,
        quiz: [{ q: 'Koszty ogólnego zarządu to głównie wynagrodzenia administracji i czynsze biur. Jak je prognozujesz?', options: ['Jako stały % przychodów', 'Nominalnie, indeksując o płace i CPI, ze skokowymi korektami przy wzroście skali', 'Zerujesz je w okresie rezydualnym'], answer: 1, expl: 'To koszty stałe: indeksacja makro, a nie automatyczny procent przychodów.' }],
        exercise: 'rev-quarterly',
      },
      {
        id: 'd5', title: 'Wzrost fundamentalny, CAPEX i baza amortyzacji',
        src: `${SRC}, moduł 4.4; Checklista pkt 13–14`,
        body: `${F('g = ROIC × stopa reinwestycji\nstopa reinwestycji = (CAPEX − D&A + ΔNWC) / NOPAT')}
${LIT(`Wzrost zysku operacyjnego wynika ze zwrotu z kapitału i skali reinwestycji (Damodaran, rozdz. 11). Wzrost g = 2,50% w okresie rezydualnym wymaga reinwestycji. Zerowe reinwestycje (CAPEX = D&A i ΔNWC = 0) w ostatnim roku pozbawiają wzrost podstawy i zawyżają wartość końcową.`)}
<ul>
<li><b>CAPEX rozwojowy i odtworzeniowy</b>: tam, gdzie raporty na to pozwalają, rozdziela się nakłady na nowe moce od utrzymania istniejącej bazy. Przed założeniem szybkiego wzrostu sprawdza się wolne moce, koszt ich rozbudowy i źródła finansowania (pkt 13).</li>
<li><b>Baza majątku</b>: amortyzacja wynika z bazy majątku trwałego (majątek początkowy + nowy CAPEX) × efektywna stawka. Aktywa niematerialne o nieokreślonym okresie użytkowania (znaki towarowe z akwizycji, goodwill) wyłącza się z bazy przed wyznaczeniem stawki.</li>
</ul>
${ERR(`<b>Warunek brzegowy (pkt 14)</b>: w fazie dojrzałej i w TV CAPEX ≥ D&A. Zaniżenie CAPEX poniżej amortyzacji na końcu prognozy oznacza dekapitalizację majątku i sztucznie zawyżony FCFF w nieskończoność.`)}`,
        quiz: [{ q: 'ROIC = 10%, NOPAT = 200, CAPEX − D&A + ΔNWC = 50. Jaki wzrost implikuje model?', options: ['2,5%', '5,0%', '25%'], answer: 0, expl: 'Stopa reinwestycji = 50 / 200 = 25%; g = 10% × 25% = 2,5%.' }],
        exercise: 'capex-identity',
      },
      {
        id: 'd6', title: 'Kapitał obrotowy netto i rotacje',
        src: `${SRC}, moduł 4.5.1; Checklista pkt 15–16`,
        body: `${F('NWC = zapasy + należności handlowe + RMK operacyjne − zobowiązania handlowe − rezerwy operacyjne\n\nDIOH = zapasy / COGS × 365\nDSO  = należności handlowe / przychody × 365\nDPO  = zobowiązania handlowe / COGS × 365\nCCC  = DIOH + DSO − DPO')}
${STD(`<ul class="clean">
<li>Z NWC wyłącza się gotówkę, dług oprocentowany, rozrachunki z tytułu CIT, zobowiązania dywidendowe oraz <b>faktoring odwrotny</b> (ma charakter finansowy, trafia do długu brutto). Zobowiązania wobec pracowników (wynagrodzenia, rezerwy urlopowe, ZUS) zalicza się do NWC.</li>
<li>Bez wyodrębnionego COGS (porównawczy wariant RZiS) spójnie używa się kosztów operacyjnych bez amortyzacji albo przychodów, i w historii, i w prognozie.</li>
<li>Przyrost NWC obniża FCFF. W dwóch ostatnich latach prognozy rotacje (i NWC/przychody) muszą się ustabilizować, żeby ΔNWC w roku bazowym TV nie zniekształcała wartości końcowej.</li>
</ul>`)}
<p>W handlu o szybkiej rotacji DSO zbliża się do zera, a CCC bywa ujemne: dostawcy finansują działalność bieżącą.</p>`,
        quiz: [{ q: 'Spółka korzysta z faktoringu odwrotnego na 50 mln zł. Gdzie go ujmujesz?', options: ['W zobowiązaniach handlowych w NWC', 'W długu finansowym brutto', 'Pomijam'], answer: 1, expl: 'Faktoring odwrotny ma charakter finansowy, więc przenosi się go do długu brutto.' }],
        exercise: 'nwc-days',
      },
      {
        id: 'd7', title: 'Leasing MSSF 16 i wariant 3-statement',
        src: `${SRC}, moduł 4.5.2 i 4.7; Damodaran, rozdz. 9 i 15`,
        body: `<p>MSSF 16 wprowadza do bilansu zobowiązania leasingowe i prawo do użytkowania (ROU), a czynsz z kosztów operacyjnych przenosi do amortyzacji ROU i odsetek. Model stosuje konsekwentnie jedną konwencję:</p>
<ol class="steps">
<li><b>Podejście standardowe</b>: zobowiązania leasingowe w długu brutto (WACC i Most Kapitałowy). Ponieważ amortyzacja ROU wraca do FCFF w linii D&A, w FCFF ujmuje się wydatek odtworzeniowy na odnowienie umów (albo odejmuje płatności kapitałowe leasingu, jeśli ROU nie wchodzi do CAPEX).</li>
<li><b>Podejście skorygowane o czynsz gotówkowy</b>: prognozowane koszty operacyjne obciąża się pełnym czynszem (EBIT w dół o różnicę między czynszem a amortyzacją ROU), a do NOPAT dodaje się tylko amortyzację majątku własnego. Dług w Moście pozostaje spójny.</li>
</ol>
<p><b>Wariant 3-statement</b> (dla zaawansowanych) przydaje się przy spółkach silnie lewarowanych z kowenantami, programach inwestycyjnych finansowanych długiem i planowanych emisjach lub dywidendach. Bilans musi się zamykać w każdym roku prognozy.</p>
${TIP(`Pętla odsetkowa: odsetki od średniego długu tworzą odwołanie cykliczne. Bezpieczniej liczyć je od stanu zadłużenia z początku roku. FCFF w modelu 3-statement liczy się tak samo jak w standalone, z hipotetycznym podatkiem od EBIT.`)}`,
        quiz: [{ q: 'W modelu zobowiązania leasingowe są w długu, a ROU w bazie amortyzacji. Czego nie wolno pominąć w FCFF?', options: ['Wydatku odtworzeniowego na odnowienie umów leasingu', 'Odsetek od leasingu', 'Podatku od czynszu'], answer: 0, expl: 'Amortyzacja ROU wraca w D&A, więc odtworzenie leasingu musi się pojawić po stronie wydatków.' }],
        exercise: 'da-base',
      },
    ],
  },
  {
    id: 'm5', title: 'Koszt kapitału (WACC)',
    lessons: [
      {
        id: 'e1', title: 'WACC i wagi rynkowe',
        src: `${SRC}, moduł 5.1; Checklista pkt 20`,
        body: `${F('WACC = E/(E+D) × ke + D/(E+D) × kd × (1 − T),   ke = Rf + βL × ERP')}
<p>Stopa dyskontowa zachowuje spójność walutową i inflacyjną z FCFF: przepływy w PLN w cenach bieżących dyskontuje się nominalnym WACC dla rynku polskiego w PLN.</p>
${STD(`<ul class="clean">
<li><b>E (Market Cap)</b>: wyłącznie kapitalizacja z konkretnego dnia analizy (kurs zamknięcia × liczba akcji po rozwodnieniu lub skupie). Wartość księgowa kapitału jest zakazana.</li>
<li><b>D (dług finansowy brutto)</b>: kredyty i pożyczki, obligacje, leasing MSSF 16, faktoring odwrotny z najnowszego bilansu. Bez zobowiązań handlowych, dywidendowych i rezerw operacyjnych.</li>
<li><b>Spójność daty</b>: D i E z tego samego momentu; nie łączy się długu sprzed akwizycji z kapitalizacją po emisji.</li>
</ul>`)}`,
        quiz: [{ q: 'Czego używasz jako E w wagach WACC?', options: ['Kapitału własnego z bilansu', 'Kapitalizacji rynkowej z dnia analizy', 'Enterprise Value'], answer: 1, expl: 'Koszt kapitału wyraża stopę oczekiwaną od bieżącej inwestycji w akcje, więc wagi są rynkowe.' }],
        exercise: 'wacc-build',
      },
      {
        id: 'e2', title: 'Stopa wolna od ryzyka, ERP i koszt długu',
        src: `${SRC}, moduł 5.2; Checklista pkt 18`,
        body: `${TBL(['Symbol', 'Metoda wyznaczenia'], [
  ['Rf', 'Rentowność polskich 10-letnich obligacji skarbowych (10PLY.B ze Stooq), średnia z 1, 2 albo 3 miesięcy. Typowy korytarz 5,90–6,40%, optymalnie 6,00–6,20%. Zakaz pojedynczego odczytu z jednego dnia.'],
  ['ERP', 'Premia dla rynku polskiego według Damodarana (ctryprem.xlsx): premia rynku dojrzałego + Country Risk Premium dla Polski. Typowy korytarz 4,80–5,80%; punkt odniesienia z 01.2026: 5,33% = 4,23% + 1,10%.'],
  ['βL', 'Nielewarowana beta europejskiego sektora z bazy Damodarana, skorygowana o dźwignię spółki (następna lekcja).'],
  ['kd', '1) YTM obligacji z Catalyst; 2) WIBOR 6M / EURIBOR + marża z not o zadłużeniu; 3) metoda syntetyczna Damodarana: EBIT / odsetki → rating syntetyczny → Rf + default spread.'],
  ['T', 'Ustawowa stawka CIT 19% (chyba że udokumentowana, długoterminowa niższa stawka efektywna).'],
])}
${ERR(`Zakaz wyznaczania kd metodą księgową (zapłacone odsetki / średni dług bilansowy): oddaje ona historyczne umowy, a nie bieżący koszt rynkowy.`)}`,
        quiz: [
          { q: 'Rentowność 10PLY.B: dziś 6,45%, średnia z 3 miesięcy 6,12%. Którą przyjmujesz?', options: ['6,45%, bo najnowsza', '6,12%, średnia z 1–3 miesięcy', 'Wyższą, dla ostrożności'], answer: 1, expl: 'Standard zakazuje pojedynczego odczytu; stosuje się średnią z 1–3 miesięcy.' },
          { q: 'Spółka nie ma obligacji, noty podają kredyt WIBOR 6M + 2,1 p.p. Jak liczysz kd?', options: ['Odsetki z RZiS / średni dług', 'Bieżący WIBOR 6M + 2,1 p.p.', 'Rf + 5 p.p.'], answer: 1, expl: 'Druga metoda standardu: bieżąca stawka referencyjna + marża z not. Metoda księgowa jest zakazana.' },
        ],
        exercise: 'wacc-kd',
      },
      {
        id: 'e3', title: 'Beta: Damodaran Europe i wzór Hamady',
        src: `${SRC}, moduł 5.3–5.4; Checklista pkt 19`,
        body: `${STD(`<ol class="clean">
<li><b>Tabela europejska</b>: Updated Data → Betas by Sector → Europe, plik <code>totalbetaEurope.xls</code>. Zakaz bet dla rynku USA oraz surowych bet historycznych ze Stooq lub agregatorów (na GPW przy niskiej płynności dają estymacje rzędu 0,2 albo 2,5).</li>
<li><b>Dobór branży</b> najbliższej profilowi spółki; dla spółek wielosegmentowych średnia ważona udziałem segmentów w przychodach albo EBITDA. W arkuszu i raporcie wskazuje się kolumnę (Average Unlevered Beta albo Total Unlevered Beta) i datę bazy.</li>
<li><b>Jednokrotne relewarowanie</b> wzorem Hamady.</li>
</ol>`)}
${F('βL = βU × [1 + (1 − T) × D/E]')}
<p>D/E to bieżący (albo docelowy długoterminowy przy przejściowym oddłużaniu) stosunek długu do kapitalizacji rynkowej.</p>
${ERR(`<ul class="clean"><li><b>Podwójne lewarowanie</b>: pobranie Levered Beta i ponowne przeliczenie Hamadą zawyża WACC i zaniża wycenę.</li><li><b>Wartość księgowa E</b> w wagach WACC albo w D/E we wzorze Hamady.</li><li><b>Niespójność walutowa</b>: FCFF w PLN przy Rf dla EUR lub USD albo ERP dla rynku USA.</li></ul>`)}`,
        quiz: [{ q: 'βU sektora = 0,8, D/E = 0,5, T = 19%. Ile wynosi βL?', options: ['0,80', '1,12', '1,20'], answer: 1, expl: '0,8 × (1 + 0,81 × 0,5) = 0,8 × 1,405 ≈ 1,12.' }],
        exercise: 'beta-hamada',
      },
    ],
  },
  {
    id: 'm6', title: 'Dyskontowanie, TV i Most Kapitałowy',
    lessons: [
      {
        id: 'g1', title: 'Konwencje dyskontowania i niepełny rok',
        src: `${SRC}, moduł 6.1; Checklista pkt 10 i 21`,
        body: `${STD(`<ul class="clean">
<li><b>Konwencja końca roku</b>: cały roczny przepływ na koniec okresu, wykładniki t = 1, 2, …, T.</li>
<li><b>Konwencja środka roku (mid-year)</b>: gotówka powstaje równomiernie, więc FCFFₜ dyskontuje się wykładnikiem (t − 0,5). Wartość rezydualna z modelu Gordona przypada na koniec roku T, więc dyskontuje się ją pełnym wykładnikiem T.</li>
<li><b>Niepełny pierwszy rok</b>: gdy pierwszy okres obejmuje tylko pozostałe kwartały, wykładnik pierwszego okresu to odpowiedni ułamek roku (np. 0,5 na koniec roku albo 0,25 w mid-year dla półrocza), a każdy kolejny pełny rok dodaje 1,0.</li>
</ul>`)}
${F('PV(FCFFₜ) = FCFFₜ / (1 + WACC)^t*        t* = t (koniec roku) albo t − 0,5 (mid-year)')}
<p>Cały arkusz używa jednej, spójnej konwencji.</p>`,
        quiz: [{ q: 'Mid-year, prognoza 5-letnia. Jakim wykładnikiem dyskontujesz TV?', options: ['4,5', '5', '5,5'], answer: 1, expl: 'TV z modelu Gordona przypada na koniec roku T, więc wykładnik to pełne T = 5.' }],
        exercise: 'stub-discount',
      },
      {
        id: 'g2', title: 'Wartość rezydualna: model Gordona',
        src: `${SRC}, moduł 6.2; Checklista pkt 12, 14 i 21`,
        body: `${F('TV_T = FCFF_T × (1 + g) / (WACC − g)\nEV   = Σ FCFFₜ / (1 + WACC)^t*  +  TV_T / (1 + WACC)^T')}
${STD(`<ul class="clean">
<li><b>g ≤ 2,50%</b> w wycenie bazowej (długoterminowy cel inflacyjny NBP). Dla branż schyłkowych 0,0–1,5%. Tabela wrażliwości nie znosi tego limitu dla wyceny bazowej.</li>
<li><b>PV(TV)/EV ≤ 80%</b>; w dojrzałych modelach typowo 55–75%. Powyżej 80% wydłuż prognozę (np. z 5 do 8–10 lat) albo zweryfikuj WACC, CAPEX i marże końcowe.</li>
<li><b>Równowaga majątkowa</b>: FCFF_T spełnia CAPEX_T ≥ D&A_T i ma ustabilizowane rotacje NWC.</li>
<li><b>Tylko Gordon</b>: mnożnik wyjścia (EBITDA_T × EV/EBITDA) spotyka się w M&A, ale w wycenie fundamentalnej Funduszu obowiązuje wyłącznie podejście dochodowe.</li>
</ul>`)}`,
        quiz: [{ q: 'PV(TV) stanowi 86% EV. Co robisz?', options: ['Nic, mieści się w normie', 'Wydłużam prognozę albo weryfikuję WACC, CAPEX i marże końcowe', 'Liczę TV mnożnikiem wyjścia'], answer: 1, expl: 'Limit wynosi 80%; przekroczenie oznacza nadmierne uzależnienie wyceny od parametrów w nieskończoności.' }],
        exercise: 'dcf-build-tv',
      },
      {
        id: 'g3', title: 'Most Kapitałowy',
        src: `${SRC}, moduł 6.3; Checklista pkt 22`,
        body: `${F('Equity Value = EV + gotówka − dług finansowy brutto − MSSF 16 − NCI − uchwalone dywidendy\nWycena metodą DCF (na akcję) = Equity Value / liczba akcji')}
<ul>
<li><b>Gotówka</b> i krótkoterminowe lokaty z ostatniego bilansu. Środki o ograniczonej dostępności (rachunki VAT, kaucje) wyłącza się albo opisuje.</li>
<li><b>Dług brutto i MSSF 16</b>: kredyty, pożyczki, obligacje, leasing, faktoring odwrotny. Nie odejmuje się zobowiązań handlowych, podatkowych ani rezerw operacyjnych, bo pracują w NWC.</li>
<li><b>Earn-outy i opcje put</b> na udziały mniejszościowe dolicza się do długu z odnośnikiem do noty.</li>
<li><b>NCI</b>: skonsolidowany FCFF obejmuje 100% spółek zależnych, więc odejmuje się wartość mniejszości (bilansowo albo rynkowo, gdy istotnie odbiega).</li>
<li><b>Liczba akcji</b>: skup własny pomniejsza mianownik tylko wtedy, gdy dług netto już ujmuje wypływ gotówki na skup. Przy ESOP i warrantach uwzględnia się rozwodnienie.</li>
</ul>`,
        quiz: [{ q: 'EV = 1 000, gotówka 80, kredyty 200, leasing 50, zobowiązania handlowe 120, NCI 30. Ile wynosi Equity Value?', options: ['680', '800', '710'], answer: 1, expl: '1 000 + 80 − 200 − 50 − 30 = 800. Zobowiązania handlowe są w NWC.' }],
        exercise: 'bridge-nci',
      },
      {
        id: 'g4', title: 'Analiza wrażliwości WACC × g',
        src: `${SRC}, moduł 6.4; Checklista pkt 23`,
        body: `${STD(`<ul class="clean">
<li><b>Wymiar</b>: minimum 5 wierszy × 5 kolumn, komórka centralna = wycena bazowa (bazowy WACC pośrodku pionowo, g = 2,50% pośrodku poziomo).</li>
<li><b>Kroki</b>: WACC co 0,25–0,50 p.p., g co 0,25–0,50 p.p., z 2,50% jako sufitem dla wariantu bazowego.</li>
<li><b>Konstrukcja</b>: Data Table w Excelu albo formuły powiązane z komórkami WACC i g, bez wpisanych ręcznie stałych.</li>
<li><b>Monotoniczność</b>: wartości rosną wraz ze spadkiem WACC i wzrostem g. Odwrotny kierunek sygnalizuje błąd znaku albo zablokowane odwołanie.</li>
</ul>`)}
<p>Duży rozrzut przy zmianie WACC o ±0,5 p.p. (np. 40–50%) świadczy zwykle o zbyt wysokim udziale PV(TV) w EV.</p>
${TIP(`W case studies na platformie tabela wrażliwości liczy się formułami NPV. Środkowa komórka musi dać ten sam wynik co model, a recenzja modelu to sprawdza.`)}`,
        quiz: [{ q: 'W tabeli wrażliwości wartości rosną wraz ze wzrostem WACC. Co to znaczy?', options: ['Spółka jest odporna na koszt kapitału', 'Błąd znaku albo zablokowane odwołanie', 'Za niskie g'], answer: 1, expl: 'Przy wyższym WACC wartość musi spadać; odwrotny kierunek to błąd w modelu.' }],
      },
    ],
  },
  {
    id: 'm7', title: 'Wycena porównawcza i wynik wyceny',
    lessons: [
      {
        id: 'h1', title: 'Cztery reguły wyceny porównawczej',
        src: `${SRC}, moduł 7.1–7.2; Checklista pkt 24`,
        body: `${STD(`<ol class="clean">
<li><b>Spójność licznika i mianownika</b>: EV/EBITDA, EV/EBIT, EV/Sales mają w liczniku Enterprise Value; P/E i P/BV mają Market Cap. Mieszanie EV z zyskiem netto albo Market Cap z EBITDA to błąd.</li>
<li><b>Spójność horyzontu</b>: mnożnik LTM tylko do bazy LTM, mnożnik Forward tylko do prognozy na ten sam rok.</li>
<li><b>Grupa porównawcza</b>: minimum 3–5 podmiotów z tej samej grupy branżowej GICS, o zbliżonym profilu, skali i geografii (kolejno Polska, CEE, Europa Zachodnia). Spółki z USA lub Azji wymagają uzasadnienia.</li>
<li><b>Oczyszczanie</b>: wyklucza się spółki ze stratą (ujemne P/E) i obserwacje odstające (&gt; 1,5–1,75× mediany). Agregacja wyłącznie <code>=MEDIAN()</code> albo <code>=HARMEAN()</code>, bez średniej arytmetycznej i bez wycenianej spółki w próbie.</li>
</ol>`)}
${TBL(['Mnożnik', 'Kiedy'], [
  ['EV / EBITDA', 'Podstawowy w przemyśle, handlu i usługach; neutralizuje różnice w zadłużeniu. Wrażliwy na skalę leasingu MSSF 16.'],
  ['EV / EBIT', 'Gdy spółki różnią się kapitałochłonnością, bo nie pomija amortyzacji.'],
  ['P / E', 'Sektor finansowy albo zbliżone lewarowanie peerów; wrażliwy na zdarzenia jednorazowe i stawki podatku.'],
  ['EV / Sales', 'Uzupełnienie dla spółek w fazie inwestycji albo z przejściowo niską rentownością.'],
])}
<p><b>Przejście na akcję</b>: mediana mnożnika × baza spółki daje implikowane EV; dalej ten sam Most Kapitałowy co w DCF (gotówka, dług brutto, MSSF 16, NCI, dywidendy, ta sama liczba akcji). P/E daje od razu Equity Value.</p>`,
        quiz: [{ q: 'P/E grupy: 12, 14, 15, −8, 40 (mediana bez straty: 14,5). Co robisz z −8 i 40?', options: ['Liczę średnią ze wszystkich', 'Odrzucam stratę i outlier (> 1,5–1,75× mediany), agreguję medianą', 'Zamieniam −8 na 8'], answer: 1, expl: 'Ujemne P/E i obserwacje odstające wyklucza się przed agregacją.' }],
        exercise: 'comps-harmonic',
      },
      {
        id: 'h2', title: 'Kontrola fundamentów za mnożnikiem',
        src: `${SRC}, moduł 7.2; Damodaran, rozdz. 17`,
        body: `${LIT(`Samo dyskonto mnożnika wobec mediany grupy (np. P/E 9× wobec 14×) nie rozstrzyga o niedoszacowaniu. Każdy mnożnik jest funkcją trzech fundamentów: zwrotu z kapitału (ROE / ROIC), oczekiwanego wzrostu oraz ryzyka i kosztu kapitału.`)}
<p>Niższy mnożnik bywa w pełni uzasadniony niższą rentownością, wolniejszym wzrostem albo wyższym ryzykiem zadłużenia. Dlatego Analiza spółki zestawia mnożniki grupy porównawczej z jej wskaźnikami rentowności i wzrostu.</p>
<p>DCF mierzy wartość wewnętrzną (zdolność generowania gotówki), a wycena porównawcza weryfikuje bieżącą wycenę rynkową podobnych firm (Pricing vs Intrinsic Value).</p>`,
        quiz: [{ q: 'Spółka ma P/E 9× przy medianie grupy 14×, ale ROE o połowę niższe od grupy. Wniosek?', options: ['Spółka jest tania', 'Niższy mnożnik może być uzasadniony niższą rentownością; trzeba zestawić fundamenty', 'Trzeba usunąć spółkę z analizy'], answer: 1, expl: 'Mnożnik jest funkcją rentowności, wzrostu i ryzyka; sama różnica mnożników nic nie rozstrzyga.' }],
        exercise: 'comps-mean',
      },
      {
        id: 'h3', title: 'Wynik wyceny i odchylenie od kursu',
        src: `${SRC}, moduł 7.3; Słownik funduszu`,
        body: `${F('Wynik wyceny = w_DCF × wycena metodą DCF + (1 − w_DCF) × wycena metodą porównawczą\nOdchylenie od kursu rynkowego = wynik wyceny / kurs rynkowy z dnia analizy − 1')}
<ul>
<li><b>Wagi</b>: punkt wyjścia 90% DCF / 10% porównawcza dla typowej spółki dojrzałej. Dobór wag jest neutralny i zależy od modelu biznesowego oraz jakości grupy porównawczej; wagi pokazuje się jawnie z uzasadnieniem.</li>
<li><b>Dyskonto</b>: przy bardzo niskiej płynności, mniejszej skali, wyższym ryzyku korporacyjnym lub odmiennej geografii peerów dopuszcza się jawne, uargumentowane dyskonto do wyceny porównawczej albo DCF.</li>
<li><b>Zapis</b>: zamiast etykiet kierunkowych wyłącznie liczba wobec kursu zamknięcia z dnia analizy.</li>
</ul>`,
        quiz: [{ q: 'Wycena metodą DCF = 48 zł, metodą porównawczą = 40 zł, wagi 90/10, kurs = 41 zł. Ile wynosi odchylenie od kursu?', options: ['+15,1%', '+3,4%', '+17,1%'], answer: 0, expl: 'Wynik wyceny = 0,9 × 48 + 0,1 × 40 = 47,2 zł; 47,2 / 41 − 1 ≈ +15,1%.' }],
        exercise: 'target-weights',
      },
    ],
  },
  {
    id: 'm8', title: 'Checklista i kontrola poprawności',
    lessons: [
      {
        id: 'i1', title: 'Checklista Wyceny Spółki (28 punktów)',
        src: `${SRC}, moduł 8.1; Checklista_Wyceny_Funduszu_Hossa_ProCapital.xlsx`,
        body: `<p>Przed przekazaniem modelu i prezentacji do KI przechodzisz pełną listę. Recenzent zrobi to i tak.</p>
<div class="checklist">
<h3>1. Analiza i spółka</h3>
<label><input type="checkbox"> 1. Wymogi portfela: GPW lub NewConnect (obrót ≥ 50 tys. zł / 60 sesji), minimum 252 sesje historii.</label>
<label><input type="checkbox"> 2. Przeczytane raporty okresowe i obejrzane ostatnie konferencje wynikowe.</label>
<label><input type="checkbox"> 3. Konkretne przewagi konkurencyjne oraz główne ryzyka operacyjne i regulacyjne.</label>
<label><input type="checkbox"> 4. Teza poza samym DCF: konwersja gotówki, zadłużenie, jakość zarządu, powód różnicy wobec kursu.</label>
<label><input type="checkbox"> 5. Przypisany weryfikator z KI i sprawdzone pozycje własne (Stowarzyszenie, Autor, KI).</label>
<h3>2. Dane i prognozy</h3>
<label><input type="checkbox"> 6. Wszystkie dane i założenia mają źródło, link lub notę i datę pobrania, także pod wykresami.</label>
<label><input type="checkbox"> 7. Minimum 2–5 lat danych rocznych i 1–2 lata kwartalne.</label>
<label><input type="checkbox"> 8. Spójna waluta i jawne jednostki; bilans równoważy się co do grosza, CF zgadza się ze zmianą gotówki.</label>
<label><input type="checkbox"> 9. Długość prognozy dostosowana do etapu rozwoju (5–10 lat).</label>
<label><input type="checkbox"> 10. Brak dyskontowania historii: tylko pozostałe kwartały bieżącego roku.</label>
<label><input type="checkbox"> 11. Każda zmiana przychodów, kosztów i CAPEX ma uzasadnienie (drivery, inflacja, skala).</label>
<label><input type="checkbox"> 12. Wzrost przychodów i FCFF w ostatnim roku zbiega do 2,50%.</label>
<h3>3. CAPEX i NWC</h3>
<label><input type="checkbox"> 13. Przy wzroście sprawdzone wolne moce, potrzebny CAPEX i jego finansowanie.</label>
<label><input type="checkbox"> 14. W ostatnim roku i w TV CAPEX ≥ amortyzacja.</label>
<label><input type="checkbox"> 15. NWC ma wszystkie właściwe pozycje (bez CIT) i liczy się rotacjami DIOH, DSO, DPO → CCC.</label>
<label><input type="checkbox"> 16. Rotacje stabilne w 2 ostatnich latach, wzrost NWC obniża FCFF, leasing ujęty spójnie.</label>
<label><input type="checkbox"> 17. Podatek =MAX(0, EBIT*T); FCFF &lt; NOPAT albo wyjaśnienie.</label>
<h3>4. WACC, DCF i wycena porównawcza</h3>
<label><input type="checkbox"> 18. Rf z 10PLY.B, ERP dla Polski.</label>
<label><input type="checkbox"> 19. Branża z totalbetaEurope.xls (nie USA), beta zlewarowana jednokrotnie.</label>
<label><input type="checkbox"> 20. E = Market Cap z datą; D i odsetki obejmują kredyty, pożyczki, obligacje i leasingi.</label>
<label><input type="checkbox"> 21. PV(TV)/EV ≤ 80%; mid-year: przepływy (t − 0,5), TV z końca roku T.</label>
<label><input type="checkbox"> 22. W moście dodana gotówka i odjęty tylko dług finansowy, NCI i uchwalone dywidendy.</label>
<label><input type="checkbox"> 23. Tabela wrażliwości min. 5 × 5, brak błędów formuł i zaszytych stałych.</label>
<label><input type="checkbox"> 24. W porównawczej usunięte straty i outliery, spółka poza MEDIAN()/HARMEAN(), ten sam dług netto co w DCF.</label>
<h3>5. Publikacja i higiena plików</h3>
<label><input type="checkbox"> 25. Usunięte słowa zakazane ze Słownika funduszu i zakazane tytuły.</label>
<label><input type="checkbox"> 26. Wszystkie liczby 1:1 między Excelem, PPTX, PDF i stroną WWW.</label>
<label><input type="checkbox"> 27. Oba znaczniki czasu z godziną, stan pozycji Stowarzyszenia i Autora, historia wycen z 12 miesięcy.</label>
<label><input type="checkbox"> 28. Eksport do PDF i usunięte metadane autora.</label>
</div>`,
        quiz: [{ q: 'Ostatni rok prognozy: amortyzacja 120, CAPEX 80. Który punkt checklisty jest naruszony?', options: ['Pkt 14: CAPEX ≥ amortyzacja w ostatnim roku i w TV', 'Pkt 18: źródło Rf', 'Pkt 26: liczby 1:1'], answer: 0, expl: 'Zaniżony CAPEX oznacza dekapitalizację i zawyżony FCFF w TV.' }],
      },
      {
        id: 'i2', title: 'Pięć błędów blokujących',
        src: `${SRC}, moduł 8.2`,
        body: `<p>Przed wysłaniem pliku do recenzji KI sprawdź pięć najczęstszych błędów krytycznych:</p>
<ol class="steps">
<li><b>Brak „gołych” liczb w Prognoza_FCFF</b>: wszystko liczy się formułami z zakładki Założenia.</li>
<li><b>PV(TV)/EV poniżej 80%</b>: przy przekroczeniu wydłuż horyzont albo zweryfikuj konwergencję.</li>
<li><b>CAPEX ≥ D&A i marża EBIT w ostatnim roku</b>: nienaturalnie wysokie marże przy zaniżonym CAPEX nie przechodzą weryfikacji.</li>
<li><b>Zgodność liczby akcji i długu netto we wszystkich zakładkach</b>: po aktualizacji częsty błąd to nowy dług w Moście przy starych wagach D i E w WACC albo w porównawczej.</li>
<li><b>Brak błędów formuł i zakazanego słownictwa</b>: Ctrl + F w skoroszycie i prezentacji pod kątem #ARG!, #DZIEL/0!, #ADR! i terminów ze Słownika funduszu.</li>
</ol>`,
        quiz: [{ q: 'Po aktualizacji o raport kwartalny poprawiłeś dług w Moście Kapitałowym. Co jeszcze sprawdzasz?', options: ['Nic więcej', 'Wagi D i E w WACC oraz dług netto w wycenie porównawczej', 'Tylko kurs akcji'], answer: 1, expl: 'Dług i liczba akcji muszą być spójne we wszystkich zakładkach.' }],
        exercise: 'dcf-double',
      },
    ],
  },
  {
    id: 'm9', title: 'Publikacja i Słownik funduszu',
    lessons: [
      {
        id: 'j1', title: 'Słownik funduszu',
        src: 'Slownik_Funduszu_Hossa_ProCapital.pdf; Starter wyceny, dodatek A.1',
        body: `<p><b>Fundusz Hossa ProCapital nie udziela rekomendacji inwestycyjnych.</b> Zasady obowiązują w każdym raporcie, prezentacji, arkuszu, wykresie i nazwie pliku.</p>
${TBL(['Zamiast', 'Piszemy'], Data.nomenclature)}
${ERR(`<b>Nie używamy</b>: ${Data.banned}. Dotyczy też tytułów, tabel, wykresów i nazw plików.`)}
${TBL(['Źle', 'Dobrze'], [
  ['<i>Podtrzymujemy rekomendację DOWNSIDE.</i>', 'Odchylenie wyniku wyceny od kursu wynosi −22,8%.'],
  ['<i>Cena docelowa wzrosła do 4 557,07 zł.</i>', 'Wynik wyceny wzrósł do 4 557,07 zł.'],
  ['<i>Ok. 23% potencjału spadkowego.</i>', 'Wynik wyceny jest o 22,8% niższy od kursu.'],
])}
<p><b>Pojęcia</b>: wynik wyceny to wartość akcji z zastosowanych metod, ważona ich udziałem; odchylenie od kursu to wynik wyceny / kurs z dnia analizy − 1; prognoza funduszu to prognoza z modelu Funduszu z poprzedniej analizy; konsensus rynkowy to średnia prognoz analityków (np. PAP Biznes).</p>
<p><b>Stopka na każdej stronie</b>: „Materiał edukacyjny. Nie stanowi rekomendacji ani porady inwestycyjnej. Fundusz Hossa ProCapital nie jest funduszem inwestycyjnym w rozumieniu ustawy o funduszach inwestycyjnych.”</p>`,
        quiz: [
          { q: 'Jak zatytułujesz aktualizację po wynikach?', options: ['Aktualizacja rekomendacji', 'Aktualizacja analizy', 'Nowa cena docelowa'], answer: 1, expl: 'Słownik funduszu: „aktualizacja analizy” albo „aktualizacja wyceny”.' },
          { q: 'Które sformułowanie jest zgodne ze Słownikiem?', options: ['Spółka jest tania', 'Wynik wyceny jest o 15% wyższy od kursu', 'Okazja inwestycyjna z 15% upside'], answer: 1, expl: 'Zamiast ocen podajemy liczbę: odchylenie od kursu.' },
        ],
      },
      {
        id: 'j2', title: 'Czterostronicowa Aktualizacja analizy',
        src: `${SRC}, dodatek A.2; Szablon_aktualizacja_analizy_Fundusz_Hossa.pptx`,
        body: `${TBL(['Strona', 'Zawartość'], [
  ['1. Okładka analityczna', 'Tytuł w jednym zdaniu (główny wniosek), pogrubiony lead (3–4 zdania: co się wydarzyło, co zmieniło się w wycenie i dlaczego), skrót wyników, ważne wydarzenie kwartału, komentarz analityczny, tabela danych finansowych; boczna ramka z wynikiem wyceny, kursem, odchyleniem od kursu, wagami metod i wykresem.'],
  ['2. Wyniki i wydarzenia', 'Tabela kwartalna: wyniki spółki na tle konsensusu rynkowego (np. PAP Biznes) i poprzedniej prognozy funduszu (bez prognozy zysku netto). Komentarz do segmentów, przepływów i bilansu, kalendarium (raporty, dywidendy, walne).'],
  ['3. Zmiany w wycenie', 'Nowa i poprzednia prognoza (przychody, EBITDA, EBIT), opis zmian założeń (przychody, marże, CAPEX, D&A, NWC, dług netto, WACC, TV, porównawcza), zestawienie obu metod, tabela wrażliwości WACC × g, most EV → wartość akcji.'],
  ['4. Informacje o publikacji', 'Definicje pojęć, oba znaczniki czasu z godziną (zakończenie prac i kurs GPW), pozycje własne Stowarzyszenia i Autora, historia wyników wycen z 12 miesięcy, pełne zastrzeżenia.'],
])}`,
        quiz: [{ q: 'Na której stronie aktualizacji jest tabela wrażliwości i most EV → wartość akcji?', options: ['Strona 1', 'Strona 3: zmiany w wycenie', 'Strona 4'], answer: 1, expl: 'Strona 3 zbiera zmiany założeń, obie metody, wrażliwość i Most Kapitałowy.' }],
      },
      {
        id: 'j3', title: 'Eksport PDF, metadane i paleta barw',
        src: `${SRC}, dodatek A.3 i B.2`,
        body: `${STD(`<ul class="clean">
<li><b>Wyłącznie PDF</b>: raportów nie publikuje się jako .docx ani .pptx.</li>
<li><b>Metadane autora</b>: przed wyjściem dokumentu poza zespół File → Info → Check for Issues → Inspect Document → Remove Document Properties and Personal Information (Word, PowerPoint i Excel).</li>
<li><b>Spójność 1:1</b>: każda wartość w PDF i na wykresach zgadza się co do miejsca po przecinku z finalnym modelem w folderze spółki.</li>
</ul>`)}
<p>Wykresy, raporty i nagłówki modeli korzystają wyłącznie z oficjalnej palety 10 barw Funduszu:</p>
${TBL(['HEX', 'Barwa', 'Zastosowanie'], [
  ['#B8212E', 'Czerwień główna', 'Alerty błędów, przekroczenia limitów'],
  ['#852029', 'Ciemne bordo', 'Belki akcentowe, nagłówki kart Mostu Kapitałowego'],
  ['#2D4236', 'Ciemna zieleń leśna', 'Kolor główny: okładki, nagłówki sekcji, obramowania tabel'],
  ['#546C5A', 'Zieleń szałwiowa', 'Podnagłówki, główne linie wykresów, ramki wskazówek'],
  ['#738175', 'Zgaszona zieleń', 'Etykiety pomocnicze, stopki, siatki wykresów'],
  ['#ADAAA9', 'Ciepły piaskowy', 'Tła kafelków pomocniczych i analiz wrażliwości'],
  ['#F2F2F2', 'Jasne tło', 'Wypełnienie ramek i pasm wierszy'],
  ['#BFBFBF', 'Jasny szary', 'Linie rozdzielające i krawędzie'],
  ['#A5A5A5', 'Średni szary', 'Serie porównawcze, opisy osi'],
  ['#737373', 'Ciemny grafit', 'Tekst pomocniczy, przypisy źródłowe'],
])}`,
        quiz: [{ q: 'Jakim kolorem oznaczasz przekroczenie limitu PV(TV)/EV na wykresie?', options: ['#2D4236', '#B8212E', '#ADAAA9'], answer: 1, expl: 'Czerwień główna #B8212E służy do alertów i przekroczeń limitów.' }],
      },
    ],
  },
];
