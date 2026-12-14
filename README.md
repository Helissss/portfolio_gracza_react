# Portfolio gracza – aplikacja React

Responsywna aplikacja internetowa prezentująca portfolio gracza, ulubione gry, osiągnięcia, interaktywny quiz oraz formularz kontaktowy. Projekt stanowi migrację statycznej strony HTML5/CSS3/JS do biblioteki React (Vite) wraz z konfiguracją CI/CD przy użyciu GitHub Actions.

## Wersja opublikowana (GitHub Pages)

Aplikacja działa pod adresem: https://helissss.github.io/portfolio_gracza_react/

## Wykorzystane technologie

* **React 19** – architektura komponentowa i zarządzanie stanem aplikacji (`useState`, `useEffect`)
* **Vite** – serwer deweloperski oraz budowanie paczki produkcyjnej
* **CSS3** – responsywny układ (Flexbox, CSS Grid, Media Queries) oraz obsługa motywów kolorystycznych
* **GitHub Actions** – automatyczne budowanie oraz wdrażanie aplikacji na GitHub Pages (`.github/workflows/deploy.yml`)

## Funkcjonalności

* **Wyszukiwarka i sortowanie gier (nowa funkcjonalność)** – dynamiczne filtrowanie listy gier po nazwie lub fragmencie opisu, sortowanie według oceny (malejąco) lub alfabetycznie (A–Z) oraz licznik wyświetlanych pozycji
* **Filtrowanie po gatunkach** – przełączanie kategorii (`Wszystkie`, `Soulslike`, `MOBA`, `Platformówki`, `Fabularne`)
* **Galeria Lightbox** – powiększanie okładek gier po kliknięciu, zamykane przyciskiem `✕`, kliknięciem tła lub klawiszem `Escape`
* **Przełącznik motywu (ciemny / jasny)** – zmiana motywu kolorystycznego z zapisem wyboru użytkownika w `localStorage`
* **Responsywna nawigacja i dostępność** – rozwijane menu mobilne (hamburger), link pomijania nawigacji (`skip-link`) oraz przycisk powrotu na górę strony
* **Interaktywny quiz** – zestaw pytań jednokrotnego wyboru z obliczaniem wyniku i wizualnym oznaczeniem poprawnych oraz błędnych odpowiedzi
* **Formularz kontaktowy z walidacją** – weryfikacja wypełnienia pól oraz poprawności formatu adresu e-mail z komunikatami błędów

## Struktura projektu

```text
├── .github/
│   └── workflows/
│       └── deploy.yml          # Konfiguracja CI/CD dla GitHub Pages
├── public/
│   └── img/                    # Zasoby graficzne (awatar i okładki gier)
├── src/
│   ├── components/
│   │   ├── About.jsx           # Sekcja "O mnie" ze statystykami
│   │   ├── Achievements.jsx    # Rozwijana sekcja FAQ (osiągnięcia)
│   │   ├── ContactForm.jsx     # Formularz kontaktowy z walidacją
│   │   ├── Footer.jsx          # Stopka z linkami zewnętrznymi
│   │   ├── GamesSection.jsx    # Lista gier, filtry, wyszukiwarka i sortowanie
│   │   ├── Header.jsx          # Nawigacja, menu mobilne i przełącznik motywu
│   │   ├── Hero.jsx            # Sekcja powitalna
│   │   └── Quiz.jsx            # Interaktywny quiz
│   ├── data/
│   │   └── portfolioData.js    # Dane gier, pytań FAQ oraz quizu
│   ├── App.jsx                 # Główny komponent aplikacji
│   ├── index.css               # Style globalne, zmienne motywów i media queries
│   └── main.jsx                # Punkt wejścia aplikacji React
├── index.html                  # Szablon dokumentu HTML5
├── package.json                # Zależności i skrypty projektu
├── vite.config.js              # Konfiguracja Vite (w tym ścieżka base pod GitHub Pages)
└── README.md                   # Dokumentacja projektu
```

## Instrukcja uruchomienia lokalnego

Wymagane środowisko: **Node.js** (wersja 18 lub nowsza) oraz **npm**.

1. Sklonuj repozytorium na dysk lokalny:
   ```bash
   git clone https://github.com/Helissss/portfolio_gracza_react.git
   cd portfolio_gracza_react
   ```

2. Zainstaluj wszystkie zależności projektu:
   ```bash
   npm install
   ```

3. Uruchom lokalny serwer deweloperski:
   ```bash
   npm run dev
   ```

4. Otwórz przeglądarkę i przejdź pod adres wyświetlony w terminalu:
   `http://localhost:5173/portfolio_gracza_react/`

## Budowanie wersji produkcyjnej

Aby wygenerować zoptymalizowane pliki statyczne w katalogu `dist/`:

```bash
npm run build
```

Podgląd lokalny zbudowanej wersji produkcyjnej:

```bash
npm run preview
```