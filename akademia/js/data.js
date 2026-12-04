// Treści pomocnicze platformy: poziomy, boty, nomenklatura i słownik, drivery branżowe, kursy, standardy, osiągnięcia.
// Źródła: Starter wyceny (wyd. grudzień 2026) oraz Słownik funduszu Hossa ProCapital.
const Data = (() => {
  // poziomy zaawansowania przy starcie
  const levels = [
    { id: 'new', rating: 600, t: 'Nowy w wycenach', d: 'Wiem, czym jest akcja i sprawozdanie finansowe, ale nie budowałem jeszcze modelu.' },
    { id: 'beg', rating: 800, t: 'Początkujący', d: 'Znam pojęcia DCF, WACC i FCFF, ale mam mało praktyki w Excelu.' },
    { id: 'mid', rating: 1100, t: 'Średni poziom', d: 'Mam za sobą pierwsze modele, np. w Funduszu albo na praktykach.' },
    { id: 'adv', rating: 1400, t: 'Zaawansowany', d: 'Modeluję regularnie, startuję w case competitions albo pracuję w IB, PE lub ER.' },
  ];

  // boty do gry „wycena na czas”: im wyższy poziom, tym mniej czasu i mniejszy błąd bota
  const bots = [
    { id: 'staz', name: 'Stażysta Staś', rating: 800, mins: 18, err: 0.12, d: 'Myli znaki i zapomina o $. Dobry na pierwszą partię.' },
    { id: 'anal', name: 'Analityczka Ania', rating: 1000, mins: 15, err: 0.07, d: 'Zna FCFF, ale bywa nieuważna przy wartości rezydualnej.' },
    { id: 'asso', name: 'Associate Adam', rating: 1250, mins: 12, err: 0.035, d: 'Szybki i dokładny, gubi się przy Moście Kapitałowym.' },
    { id: 'vp', name: 'VP Wiktoria', rating: 1500, mins: 9, err: 0.015, d: 'Rzadko się myli. Trzeba być szybkim i bezbłędnym.' },
    { id: 'md', name: 'MD Marek', rating: 1800, mins: 7, err: 0.004, d: 'Prawie zawsze trafia co do grosza. Wygrasz tylko bezbłędnym modelem.' },
  ];

  // nomenklatura ze Słownika funduszu: Fundusz nie udziela rekomendacji inwestycyjnych
  const nomenclature = [
    ['Raport rekomendacyjny', 'Analiza spółki / Case Study'],
    ['Aktualizacja rekomendacji', 'Aktualizacja analizy / aktualizacja wyceny'],
    ['Rekomendacja', 'Wnioski z analizy'],
    ['Cena docelowa', 'Wynik wyceny / Cena modelowa'],
    ['Cena docelowa DCF', 'Wycena metodą DCF'],
    ['Cena docelowa metodą porównawczą', 'Wycena metodą porównawczą'],
    ['Upside / Downside', 'Odchylenie od kursu rynkowego'],
    ['Potencjał inwestycyjny', 'Wyniki analizy wyceny'],
    ['BUY / HOLD / SELL', 'nie stosujemy'],
  ];
  const banned = 'rekomendacja (i odmiany) · BUY / HOLD / SELL · kupuj / trzymaj / sprzedaj · przeważaj / niedoważaj · cena docelowa / target price · upside / downside · potencjał wzrostu / spadku · zalecamy · warto kupić / sprzedać · okazja inwestycyjna · przewartościowana / tania';

  const glossary = [
    ['Adj. EBIT', 'EBIT skorygowany o zdarzenia jednorazowe. Korekty pokazuje się w osobnych wierszach pod RZiS, żeby przejście od EBIT raportowanego było jawne.'],
    ['Aktualizacja analizy', 'Czterostronicowy dokument po wynikach albo istotnym zdarzeniu: okładka analityczna, wyniki i wydarzenia, zmiany w wycenie, informacje o publikacji.'],
    ['Analiza spółki / Case Study', 'Pełne opracowanie wyceny spółki (zamiast „raportu rekomendacyjnego”).'],
    ['Beta (β)', 'Wrażliwość stopy zwrotu z akcji na rynek. W Funduszu: nielewarowana beta sektora z europejskiej bazy Damodarana (totalbetaEurope.xls), relewarowana raz wzorem Hamady.'],
    ['CAGR', 'Średnioroczna stopa wzrostu: (koniec / początek)^(1/n) − 1, gdzie n to liczba okresów.'],
    ['CAPEX', 'Nakłady na majątek trwały. Historycznie z Cash Flow inwestycyjnego (nabycie RAT i WNiP); w prognozie spójny z bazą majątku. W ostatnim roku i w TV: CAPEX ≥ D&A.'],
    ['CAPM', 'Koszt kapitału własnego: ke = Rf + βL × ERP.'],
    ['CCC', 'Cykl konwersji gotówki: DIOH + DSO − DPO.'],
    ['DIOH', 'Dni zapasów: zapasy / COGS × 365.'],
    ['DPO', 'Dni zobowiązań: zobowiązania handlowe / COGS × 365.'],
    ['DSO', 'Dni należności: należności handlowe / przychody × 365.'],
    ['Dług finansowy brutto', 'Kredyty, pożyczki, obligacje, leasing MSSF 16 i faktoring odwrotny. Bez zobowiązań handlowych, podatkowych i rezerw operacyjnych.'],
    ['EBIT', 'Zysk operacyjny: przychody − koszty operacyjne. Podstawa NOPAT (nie zysk przed opodatkowaniem).'],
    ['ERP', 'Premia za ryzyko rynku dla Polski: premia rynku dojrzałego + Country Risk Premium (Damodaran, ctryprem.xlsx; 01.2026: 4,23% + 1,10%).'],
    ['EV (Enterprise Value)', 'Wartość operacyjna przedsiębiorstwa dla wszystkich dostawców kapitału: Σ PV(FCFF) + PV(TV).'],
    ['Equity Value', 'EV + gotówka − dług finansowy brutto − MSSF 16 − NCI − uchwalone dywidendy.'],
    ['FCFF', 'NOPAT + D&A − CAPEX − ΔNWC. Wolne przepływy dla wszystkich dostawców kapitału przed odsetkami.'],
    ['Faktoring odwrotny', 'Finansowanie zobowiązań wobec dostawców. Ma charakter finansowy, więc trafia do długu brutto, a nie do NWC.'],
    ['GICS', 'Global Industry Classification Standard: 11 sektorów i 25 grup branżowych. Jedyna klasyfikacja stosowana w Funduszu.'],
    ['Gordon (model)', 'TV = FCFFₜ × (1 + g) / (WACC − g), przy g ≤ 2,50%. Jedyna metoda TV w wycenie fundamentalnej Funduszu.'],
    ['Hamada', 'βL = βU × [1 + (1 − T) × D/E], D/E w wartościach rynkowych.'],
    ['kd (koszt długu)', 'YTM obligacji z Catalyst, WIBOR 6M / EURIBOR + marża z not albo rating syntetyczny Damodarana. Metoda księgowa (odsetki / dług) jest zakazana.'],
    ['KI', 'Komitet Inwestycyjny: weryfikuje modele, prowadzi checklistę i zatwierdza publikacje.'],
    ['Konsensus rynkowy', 'Średnia prognoz analityków (źródło, np. PAP Biznes).'],
    ['Most Kapitałowy', 'Przejście od EV do wartości jednej akcji przez gotówkę, dług brutto, MSSF 16, NCI i uchwalone dywidendy.'],
    ['Mid-year', 'Konwencja środka roku: FCFFₜ dyskontuje się wykładnikiem (t − 0,5), a TV pełnym wykładnikiem T.'],
    ['MSSF 16', 'Leasing w bilansie: zobowiązanie leasingowe w długu, prawo do użytkowania (ROU) w aktywach. Model stosuje jedną spójną konwencję.'],
    ['NCI', 'Udziały niekontrolujące. Odejmuje się je w Moście Kapitałowym, bo skonsolidowany FCFF obejmuje 100% spółek zależnych.'],
    ['NOPAT', 'EBIT − MAX(0; EBIT × T). Hipotetyczny podatek 19% od EBIT, bez tarczy z odsetek.'],
    ['NWC (KON)', 'Zapasy + należności handlowe + RMK operacyjne − zobowiązania handlowe − rezerwy operacyjne. Bez gotówki, długu, CIT, dywidend i faktoringu odwrotnego.'],
    ['Odchylenie od kursu rynkowego', 'Wynik wyceny / kurs rynkowy z dnia analizy − 1. Fundusz nie stosuje etykiet kierunkowych.'],
    ['Podatek operacyjny', 'MAX(0; EBIT × T), T = 19%. Tarcza podatkowa z odsetek jest już w WACC (kd × (1 − T)).'],
    ['Prognoza funduszu', 'Prognoza z modelu Funduszu z poprzedniej analizy spółki.'],
    ['PV(TV)/EV', 'Udział wartości rezydualnej w EV. Limit 80%; w dojrzałych modelach typowo 55–75%.'],
    ['Rf', 'Rentowność polskich 10-letnich obligacji skarbowych (10PLY.B, Stooq): średnia z 1–3 miesięcy, nie odczyt z jednego dnia.'],
    ['ROIC', 'Zwrot z zainwestowanego kapitału. g = ROIC × stopa reinwestycji, stopa reinwestycji = (CAPEX − D&A + ΔNWC) / NOPAT.'],
    ['Średnia harmoniczna', '=HARMEAN(): obok mediany jedyna dopuszczalna funkcja agregacji mnożników.'],
    ['Tabela wrażliwości', 'Minimum 5 × 5 (WACC × g), komórka centralna = wycena bazowa, formuły powiązane z modelem.'],
    ['TAM', 'Total Addressable Market: wartość rynku docelowego, ze źródłem i datą publikacji.'],
    ['WACC', 'E/(E+D) × ke + D/(E+D) × kd × (1 − T), wagi rynkowe (Market Cap z dnia analizy, dług brutto z tego samego momentu).'],
    ['Wnioski z analizy', 'Podsumowanie wyceny (zamiast „rekomendacji”).'],
    ['Wycena metodą DCF', 'Wartość jednej akcji z modelu DCF.'],
    ['Wycena metodą porównawczą', 'Wartość jednej akcji z mnożników grupy porównawczej, przez ten sam Most Kapitałowy.'],
    ['Wynik wyceny (cena modelowa)', 'Wartość akcji z zastosowanych metod, ważona ich udziałem (baza 90% DCF / 10% porównawcza).'],
    ['Zero Naked Inputs', 'Każda liczba wpisana ręcznie (kolor niebieski) ma źródło: dokument, notę, stronę i datę pobrania.'],
  ];

  // drivery branżowe i wyjątki od standardowego modelu FCFF (Starter wyceny, 2.4)
  const sectors = [
    { id: 'retail', t: 'Sieć handlowa', ex: 'Dino Polska, Auto Partner, LPP', model: 'Przychody rosną przez nowe placówki i sprzedaż w istniejących.',
      drivers: ['Liczba placówek × powierzchnia × sprzedaż z m²', 'Przychód = średnia liczba sklepów × przychód na sklep', 'Przychód na sklep rośnie o LFL (realny + inflacja koszyka)'],
      kpi: ['Otwarcia netto rocznie', 'LFL', 'Sprzedaż z m²', 'Marża brutto', 'DIOH i DPO (często ujemne CCC)'],
      capex: 'CAPEX rozwojowy = nowe placówki × nakład; odtworzeniowy ≈ amortyzacja. Czynsze indeksowane inflacją. Leasing MSSF 16 zwykle istotny.',
      traps: ['Przedłużanie historycznego tempa otwarć bez analizy rynku', 'Brak kanibalizacji w LFL', 'Marża ponad medianę sektora bez uzasadnienia'], method: 'Standard: FCFF + EV/EBITDA, EV/EBIT, P/E.' },
    { id: 'saas', t: 'Oprogramowanie / SaaS', ex: 'Vercom, Shoper, Text', model: 'Przychody powtarzalne z abonamentów, wysoka marża brutto, rosnące koszty sprzedaży.',
      drivers: ['Baza klientów × ARPU (lub MRR × 12)', 'Klienci_t = klienci_t−1 × (1 − churn) + nowi', 'Ekspozycja walutowa przy sprzedaży w USD'],
      kpi: ['MRR / ARR', 'Churn', 'ARPU', 'Net revenue retention'],
      capex: 'Niski CAPEX, często aktywowane prace rozwojowe (WNiP). Sprawdź, czy koszty programistów nie są ukryte w CAPEX.',
      traps: ['Mechaniczne klienci × ARPU przy bardzo zróżnicowanych klientach', 'Ignorowanie kursu USD/PLN i hedgingu', 'Wzrost ponad rynek bez wskazania przewag'], method: 'Standard: FCFF + mnożniki EV.' },
    { id: 'constr', t: 'Budownictwo i infrastruktura', ex: 'Mirbud, Elektrotim, Mostostal Zabrze', model: 'Przychody z kontraktów; widoczność daje portfel zamówień.',
      drivers: ['Przychód ≈ realizacja portfela zamówień (backlog) według harmonogramu', 'Backlog_t = backlog_t−1 + nowe zlecenia − realizacja', 'Programy publiczne jako driver nowych zleceń'],
      kpi: ['Portfel zamówień i jego pokrycie przychodów', 'Marża brutto na kontraktach', 'Należności i kwoty zatrzymane', 'Rezerwy'],
      capex: 'Umiarkowany CAPEX, wysoki i zmienny kapitał obrotowy. Klauzule waloryzacyjne decydują o marży.',
      traps: ['Stała marża mimo inflacji materiałów', 'Pomijanie cykliczności zamówień publicznych', 'NWC jako % przychodów zamiast rotacji'], method: 'Standard: FCFF + EV/EBIT.' },
    { id: 'fmcg', t: 'Producent spożywczy / FMCG', ex: 'Wawel, Śnieżka, Ambra, Grupa Kęty', model: 'Wolumen × cena, sezonowość, presja cen surowców i siła marki.',
      drivers: ['Moce produkcyjne × wykorzystanie × cena jednostkowa', 'Sezonowość kwartalna (prognoza r/r dla tego samego kwartału)', 'Eksport i kursy walut'],
      kpi: ['Wolumen sprzedaży', 'Ceny surowców', 'Marża brutto', 'Udziały rynkowe'],
      capex: 'Przy wzroście wolumenu sprawdź wolne moce i koszt rozbudowy zakładów (Checklista pkt 13).',
      traps: ['Prognoza roczna bez kwartałów', 'Brak opóźnienia przenoszenia cen surowców', 'Scenariusze geopolityczne w wariancie bazowym'], method: 'Standard: FCFF + EV/EBITDA, P/E.' },
    { id: 'health', t: 'Medycyna i diagnostyka', ex: 'Diagnostyka, Voxel, Neuca', model: 'Część przychodów z NFZ (stabilna), część komercyjna; regulacje i wyceny świadczeń.',
      drivers: ['Liczba badań lub punktów × średnia cena', 'Kontrakty z NFZ i ich indeksacja', 'Segment komercyjny zależny od siły nabywczej'],
      kpi: ['Liczba badań', 'Udział NFZ w przychodach', 'Koszty pracy (płaca minimalna)', 'Wykorzystanie sprzętu'],
      capex: 'Sprzęt medyczny o krótszym okresie amortyzacji; leasing MSSF 16 istotny w długu.',
      traps: ['Pomijanie presji płacowej', 'Leasing ujęty niespójnie w długu i FCFF', 'Beta sektora bez uzasadnienia doboru branży'], method: 'Standard: FCFF + mnożniki EV.' },
    { id: 'fin', t: 'Finanse, brokerzy, TFI, giełda', ex: 'GPW, XTB, Quercus TFI, Kruk', model: 'Dług i środki klientów są częścią działalności operacyjnej, więc klasyczne NWC, CAPEX − D&A i EV/EBITDA tracą sens.',
      drivers: ['Wartość obrotów × stawka opłat', 'Aktywa pod zarządzaniem × opłata', 'Liczba aktywnych klientów'],
      kpi: ['Obroty', 'Aktywa pod zarządzaniem', 'Udział opłat stałych', 'Wymogi kapitałowe'],
      capex: 'Niski CAPEX; gotówka klientów i środki regulacyjne nie są wolną gotówką spółki.',
      traps: ['Stosowanie FCFF i EV/EBITDA', 'Ekstrapolacja rekordowego roku obrotów', 'Gotówka klientów w Moście Kapitałowym'], method: 'Wyjątek: modele kapitałowe (FCFE, DDM, Residual Income) z kosztem ke oraz mnożniki P/E i P/BV. Konstrukcję uzgadnia się z weryfikatorem KI.' },
    { id: 'realestate', t: 'Deweloperzy i nieruchomości', ex: 'Dom Development, Archicom, MLP Group', model: 'Wynik księgowy skacze zgodnie z harmonogramem przekazań lokali albo przeszacowań aktywów.',
      drivers: ['Liczba przekazanych lokali × cena za m²', 'Najem: m² × stawka × obłożenie', 'Bank ziemi i harmonogram projektów'],
      kpi: ['Przedsprzedaż', 'Marża brutto na projektach', 'Obłożenie i stawki czynszu', 'Wartość banku ziemi'],
      capex: 'Inwestycje w nieruchomości to rdzeń biznesu, a nie CAPEX w rozumieniu FCFF.',
      traps: ['Wycena czystym FCFF', 'Pomijanie stóp procentowych w popycie', 'Brak NAV obok wyceny przepływów'], method: 'Wyjątek: NAV / RNAV, analiza przepływów projektowych, mnożnik P/BV.' },
    { id: 'rnd', t: 'Wczesna faza i R&D ze stratą', ex: 'Selvita, XTPL', model: 'Wieloletni ujemny EBIT i projekty badawcze sprawiają, że horyzont 5-letni nie wystarcza.',
      drivers: ['Kamienie milowe projektów i prawdopodobieństwo sukcesu', 'Harmonogram komercjalizacji', 'Finansowanie kolejnych etapów'],
      kpi: ['Pipeline projektów', 'Spalanie gotówki', 'Zapas gotówki w miesiącach'],
      capex: 'Nakłady na badania i finansowanie kolejnych etapów ujmuje się jawnie.',
      traps: ['Prognoza 5-letnia kończąca się przed komercjalizacją', 'Brak kosztu przyszłych emisji', 'Wartość rezydualna przy ujemnym FCFF'], method: 'Wyjątek: wydłużona prognoza do komercjalizacji albo model projektowy rNPV.' },
  ];

  // kursy: ścieżki przez lekcje i treningi
  const courses = [
    { id: 'full', t: 'Starter wyceny', d: 'Wszystkie lekcje po kolei, zgodnie z podręcznikiem Funduszu (wydanie grudzień 2026).', lessons: null, drills: [] },
    { id: 'cycle', t: 'Pierwsza wycena: 10 etapów', d: 'Kolejność prac z arkusza Członkowie_Spółki_Portfel.xlsx, od zbierania danych do wyceny gotowej.',
      steps: [['Etapy 1–2: dane i sektor', ['a1', 'b1', 'b2', 'b3', 'b4', 'c1']], ['Etapy 3–4: finanse i analiza fundamentalna', ['c2', 'c3', 'd1']], ['Etapy 5–6: prognozy przychodów i kosztów', ['d2', 'd3', 'd4', 'd5', 'd6', 'd7']], ['Etapy 7–8: WACC i wycena', ['e1', 'e2', 'e3', 'g1', 'g2', 'g3', 'g4', 'h1', 'h2', 'h3']], ['Etapy 9–10: prezentacja i KI', ['i1', 'i2', 'j1', 'j2', 'j3']]], drills: ['recenzja'] },
    { id: 'quick', t: 'Szybki start: DCF w jeden dzień', d: 'Minimum do pierwszego modelu: FCFF, WACC, wartość rezydualna i Most Kapitałowy.', lessons: ['a1', 'd2', 'e1', 'e3', 'g1', 'g2', 'g3', 'h3'], drills: ['graj'] },
    { id: 'wacc', t: 'Koszt kapitału od podszewki', d: 'Wagi rynkowe, Rf, ERP, koszt długu i beta z europejskiej bazy Damodarana.', lessons: ['e1', 'e2', 'e3'], drills: ['tematy:WACC'] },
    { id: 'end', t: 'Końcówki modelu', d: 'Konwencje dyskontowania, wartość rezydualna, Most Kapitałowy i wrażliwość 5 × 5.', lessons: ['g1', 'g2', 'g3', 'g4'], drills: ['koncowki'] },
    { id: 'pub', t: 'Publikacja bez błędów', d: 'Checklista 28 punktów, sanity checks, Słownik funduszu i 4-stronicowa aktualizacja analizy.', lessons: ['i1', 'i2', 'j1', 'j2', 'j3'], drills: ['recenzja'] },
    { id: 'recruit', t: 'Przygotowanie do rekrutacji IB/PE/ER', d: 'Szybkie liczenie, typowe pytania rekrutacyjne i model pod presją czasu.', lessons: ['a3', 'd2', 'd5', 'e3', 'g2', 'g3', 'h1'], drills: ['rush', 'graj', 'pojedynek'] },
  ];

  const standards = [
    ['Terminy i aktualność', ['Aktualizacja w ciągu 1 miesiąca od publikacji raportu okresowego.', 'Zdarzenia nadzwyczajne (emisja, przejęcie, istotny kontrakt, rewizja strategii): aktualizacja niezwłocznie.', 'Po zatwierdzeniu przez KI wpisuje się datę aktualizacji i datę ostatnich wyników w modelu.']],
    ['Wymogi spółki i portfela', ['Co najmniej 252 sesje notowań; na NewConnect średni obrót z 60 sesji ≥ 50 000 PLN.', '2–5 lat danych rocznych i 1–2 lata kwartalnych w spójnym standardzie (MSSF / ESEF).', 'Wyłącznie klasyfikacja GICS (11 sektorów, 25 grup branżowych).', 'Limity: maks. 40% części akcyjnej w jednym sektorze GICS, maks. 2 spółki z jednej grupy branżowej, maks. 3 spółki z NewConnect w portfelu 15 pozycji.']],
    ['Model i higiena arkusza', ['Zakładki: Dane_hist, Założenia, Prognoza_FCFF, WACC, DCF_Most_Wrażliwość, Porównawcza.', 'Zero Naked Inputs: każda liczba wpisana ręcznie (niebieska) ma źródło, notę i datę.', 'Bilans zamyka się co do grosza (A − P = 0,00), a zmiana gotówki w CF zgadza się z bilansem.', 'IV kwartał = rok (12M) − 9M narastająco; bilans 31.12 bez odejmowania.']],
    ['Metodyka', ['Podatek operacyjny: MAX(0; EBIT × 19%), bez tarczy z odsetek.', 'Horyzont 5–10 lat, aż wzrost ustabilizuje się przy g = 2,50%.', 'W ostatnim roku i w TV: CAPEX ≥ D&A; rotacje NWC stabilne w 2 ostatnich latach.', 'Rf = średnia 1–3M z 10PLY.B; ERP dla Polski (Damodaran); beta z totalbetaEurope.xls relewarowana raz.', 'Bez dyskontowania minionych kwartałów; PV(TV)/EV ≤ 80%; tabela wrażliwości min. 5 × 5.', 'Porównawcza: 3–5 spółek z grupy GICS, bez strat i outlierów, tylko MEDIAN() lub HARMEAN(), ten sam Most Kapitałowy.', 'Wynik wyceny: wagi neutralne z bazą 90% DCF / 10% porównawcza.']],
    ['Publikacja', ['Bez słów zakazanych w Słowniku funduszu, także w tytułach, wykresach i nazwach plików.', 'Wynik wyceny i odchylenie od kursu zamiast ceny docelowej i upside/downside.', 'Aktualizacja analizy ma dokładnie 4 strony według szablonu z Teamsa.', 'Eksport do PDF, usunięte metadane autora, liczby 1:1 z modelem, oba znaczniki czasu z godziną.']],
  ];

  // zadania „końcówek” modelu: TV, dyskontowanie w trakcie roku, Most Kapitałowy, wynik wyceny
  const endgame = ['dcf-tv-growth', 'dcf-tv-discount', 'dcf-build-tv', 'stub-discount', 'dcf-mid-year', 'dcf-bridge', 'bridge-payables', 'bridge-leases', 'bridge-nci', 'target-weights'];
  // powiązanie tematów zadań z lekcjami (do planu treningowego)
  const topicLessons = { DCF: ['d2', 'g1', 'g2', 'g3'], Excel: ['c3'], WACC: ['e1', 'e2', 'e3'], 'Wycena porównawcza': ['h1', 'h2', 'h3'], 'NOPAT → FCFF': ['d5', 'd6'], Przychody: ['d3', 'd4'], 'Koszty i podatek': ['d2', 'd4'] };

  const variants = [
    { id: 'blind', t: 'Ślepy arkusz', d: 'Widzisz tylko formuły, bez wartości. Błąd trzeba znaleźć, czytając model.' },
    { id: 'hard', t: 'Bez podpowiedzi', d: 'Brak podpowiedzi i rozwiązania, jedno sprawdzenie. Jak przed Komitetem Inwestycyjnym.' },
    { id: 'clock', t: 'Na czas: 90 sekund', d: 'Każde zadanie ma 90 sekund. Po czasie liczy się jako nierozwiązane.' },
    { id: 'double', t: 'Dwa błędy', d: 'Wyłącznie modele z dwoma niezależnymi błędami.' },
  ];

  const achievements = [
    ['first-lesson', '', 'Pierwsza lekcja', 'Ukończ dowolną lekcję.', s => Object.keys(s.lessons).length >= 1],
    ['half-manual', '', 'Połowa Startera', 'Ukończ 16 lekcji.', s => Object.keys(s.lessons).length >= 16],
    ['manual', '', 'Starter ukończony', 'Ukończ wszystkie lekcje.', (s, n) => Object.keys(s.lessons).length >= n],
    ['streak3', '', 'Seria 3 dni', 'Ćwicz trzy dni z rzędu.', s => s.best >= 3],
    ['streak7', '', 'Tydzień bez przerwy', 'Seria 7 dni.', s => s.best >= 7],
    ['streak30', '', 'Miesiąc dyscypliny', 'Seria 30 dni.', s => s.best >= 30],
    ['solve1', '', 'Pierwsze zadanie', 'Rozwiąż zadanie z rankingiem.', s => s.solved >= 1],
    ['solve25', '', '25 zadań', 'Rozwiąż 25 zadań z rankingiem.', s => s.solved >= 25],
    ['solve100', '', '100 zadań', 'Rozwiąż 100 zadań z rankingiem.', s => s.solved >= 100],
    ['r1200', '', 'Rating 1200', 'Osiągnij rating zadań 1200.', s => Math.max(s.rating, ...s.ratingHist.map(x => x.r)) >= 1200],
    ['r1500', '', 'Rating 1500', 'Osiągnij rating zadań 1500.', s => Math.max(s.rating, ...s.ratingHist.map(x => x.r)) >= 1500],
    ['rush10', '', 'Rush 10', 'Zdobądź 10 punktów w Model Rush.', s => Math.max(0, ...Object.values(s.rush || {})) >= 10],
    ['rush25', '', 'Rush 25', 'Zdobądź 25 punktów w Model Rush.', s => Math.max(0, ...Object.values(s.rush || {})) >= 25],
    ['bot1', '', 'Pierwsza wygrana', 'Pokonaj dowolnego bota.', s => (s.games || []).some(g => g.res === 'w')],
    ['botmd', '', 'Lepszy niż MD', 'Pokonaj MD Marka.', s => (s.games || []).some(g => g.res === 'w' && g.bot === 'md')],
    ['battle', '', 'Wygrany pojedynek', 'Wygraj pojedynek.', s => (s.battles || []).some(b => b.res === 'w')],
    ['case1', '', 'Pierwszy model', 'Utwórz case study.', s => s.cases.length >= 1],
    ['review90', '', 'Model gotowy na KI', 'Uzyskaj 90+ w recenzji modelu.', s => (s.bestReview || 0) >= 90],
    ['vision20', '', 'Orientacja w arkuszu', 'Zdobądź 20 punktów w treningu orientacji.', s => (s.vision || 0) >= 20],
    ['arena', '', 'Uczestnik areny', 'Zagraj w arenie tygodnia.', s => Object.keys(s.arena || {}).length >= 1],
    ['tutor', '', 'Pytanie do trenera', 'Zadaj pytanie trenerowi AI.', s => (s.tutorQs || 0) >= 1],
  ];

  // rozbiór zaakceptowanej wyceny Funduszu (model Dino Polska, luty 2026), opisany nomenklaturą Słownika
  const walkthrough = {
    t: 'Rozbiór wyceny: Dino Polska',
    d: 'Model zaakceptowany przez Komitet Inwestycyjny w lutym 2026, krok po kroku. Liczby służą wyłącznie nauce. Model powstał przed wydaniem Startera wyceny z grudnia 2026, więc przy dwóch krokach zaznaczono, co dziś liczy się inaczej.',
    steps: [
      ['Struktura pliku', 'Arkusze: RZiS, Bilans, Przepływy, Prognoza przychodów, Przychody kwartalnie, FCFF, WACC, DCF, Założenia do modelu, Wycena porównawcza, CCC. Każda liczba w DCF to odwołanie do arkusza źródłowego. Obecny standard nazywa zakładki: Dane_hist, Założenia, Prognoza_FCFF, WACC, DCF_Most_Wrażliwość, Porównawcza.'],
      ['Przychody', 'Przychody oczyszczone z inflacji koszyka (żywność 90%, alkohol i tytoń 10%). Liczba sklepów rośnie o malejące otwarcia netto (345, 390, 430, potem stopniowo mniej), a przychód na sklep o realny LFL. Nominalny LFL = (1 + LFL realny) × 1,025 − 1.'],
      ['Koszty', 'Każda pozycja jako % przychodów z osobnym wierszem udziału: koszt własny ok. 76%, koszty sprzedaży ok. 15–16%, ogólne ok. 0,7–0,8%. Udziały zmieniają się powoli i z uzasadnieniem.'],
      ['Podatek', 'Model liczył historyczną stopę jako podatek zapłacony / zysk przed opodatkowaniem i przyjmował 19% w prognozie. Według Startera wyceny stosujemy wprost hipotetyczny podatek operacyjny MAX(0; EBIT × 19%).'],
      ['Amortyzacja i CAPEX', 'Baza majątku = RAT − grunty − środki trwałe w budowie − zaliczki + WNiP amortyzowane + leasingi. Grunty wydzielono przez amortyzację budynków / 2,5%. Amortyzacja = 6,8% bazy, a CAPEX wynika z liczby nowych sklepów.'],
      ['Kapitał obrotowy', 'Arkusz CCC: DIOH, DSO i DPO, z których odwraca się zapasy, należności i zobowiązania. NWC jest ujemny, bo dostawcy finansują sieć.'],
      ['WACC', 'Rf 5,01%, βU 0,80 zrelewarowana do D/E ok. 2%, czyli βL 0,81, ERP 5,5%, więc ke ≈ 9,47%. Koszt długu policzono z not (odsetki / dług). Według Startera ta metoda księgowa jest zakazana: dziś stosujemy YTM obligacji, WIBOR 6M + marżę albo rating syntetyczny. WACC ≈ 9,4%.'],
      ['DCF', 'Bieżący rok: tylko 0,25 rocznego FCFF, a wykładnik liczony od daty analizy, czyli bez dyskontowania minionych kwartałów. g = 2,5%. Wycena metodą DCF ≈ 41,78 zł na akcję.'],
      ['Wycena metodą porównawczą', 'Grupa: Jerónimo Martins, Żabka, BIM. Średnia harmoniczna P/E, EV/S, EV/EBITDA i PEG z wagami 40/10/20/30, ok. 37,36 zł na akcję.'],
      ['Wynik wyceny', 'Wagi 90% DCF i 10% porównawcza dają ok. 41,3 zł. Przy kursie 41,30 zł odchylenie od kursu rynkowego wynosi ok. 0%. Tak zapisujemy wnioski z analizy: liczbą, bez etykiet kierunkowych.'],
    ],
  };

  return { levels, bots, nomenclature, banned, glossary, sectors, courses, standards, endgame, topicLessons, variants, achievements, walkthrough };
})();
