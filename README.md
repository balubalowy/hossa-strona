# KNRK Hossa ProCapital - prototyp strony i intranetu

Statyczna strona Koła Naukowego Rynków Kapitałowych Hossa ProCapital (UE we Wrocławiu) oraz Funduszu Hossa ProCapital, przygotowana pod GitHub Pages przed przeniesieniem na docelowy hosting i backend.

## Struktura plików

- `index.html` - strona główna (widoki publiczne oraz ukryte widoki intranetu).
- `05_base.css` - zmienne kolorów, typografia, nawigacja, przyciski i okno logowania.
- `05_sections.css` - układ sekcji wspólnych (hero, kafle, Zarząd, tabele).
- `05_fundusz.css` - karta portfela, pasek SAA, tabela Case Studies, lista pozycji i sekcja wsparcia.
- `05_intranet.css` - pulpit członka, tabele działów oraz układ podstron spółek.
- `05_auth.js` - obsługa sesji demonstracyjnej w `sessionStorage`.
- `05_nav.js` - routing po `#hash`, menu mobilne i blokada zakładek intranetu dla gości.
- `05_fundusz.js` - przełącznik `Case Studies` / `Lista pozycji`, filtr, sortowanie po odchyleniu, wykres SVG oraz kopiowanie IBAN.
- `<spolka>/index.html` - osobna podstrona Case Study dla każdej spółki (np. `diagnostyka/index.html`, `rainbow-tours/index.html`, `text/index.html`), dostępna na serwerze pod czystym adresem `/<spolka>/`.

## Jak działa strefa publiczna i intranet

1. **Strefa publiczna:** domyślnie widoczne są zakładki `Koło` (`#start`), `Fundusz` (`#fundusz`) i `Rekrutacja` (`#rekrutacja`).
2. **Intranet (makieta UX):** po kliknięciu `Zaloguj` i podaniu danych testowych (`hossaprocapital` / `200200200`) skrypt `05_auth.js` zapisuje flagę w `sessionStorage` i przełącza klasę na `body` z `is-guest` na `is-auth`. Odblokowuje to zakładki `Pulpit`, `Nauka`, `Projekty`, `PR`, `Marketing`, `Finanse` oraz `HR`.
3. **Ograniczenie GitHub Pages:** walidacja loginu i hasła odbywa się po stronie przeglądarki wyłącznie jako makieta interfejsu. Przed publikacją prawdziwych danych wewnętrznych logowanie i pobieranie treści działów musi zostać przeniesione na serwer (np. własny hosting lub API z autoryzacją).

## Jak aktualizować dane Funduszu

- **Wykres portfela:** w `index.html` znajduje się blok `<script type="application/json" id="perf-data">`. Dopóki tablice `portfolio` i `benchmark` są puste, w karcie portfela wyświetla się komunikat o braku danych. Po wpisaniu serii liczbowych `05_fundusz.js` rysuje wykres SVG automatycznie.
- **Nowa spółka Case Study:** utwórz katalog `<nazwa-spolki>/index.html` na wzór `diagnostyka/index.html` i dopisz wiersz `<a class="vrow" href="<nazwa-spolki>/index.html" ...>` w `index.html`.
- **Zgodność ze Słownikiem funduszu:** wszystkie treści i etykiety mają charakter edukacyjny. Obowiązują nazwy `Cena modelowa`, `Odchylenie` i `Case Study` bez terminologii rekomendacyjnej.

## Uruchomienie lokalne

Projekt nie wymaga bundlera ani serwera. Plik `index.html` otwiera się bezpośrednio w przeglądarce (`file://`).
