# kamiennasroka.pl

Strona Kamiennej Sroki: czysty HTML i CSS na GitHub Pages. Każda zmiana na gałęzi `main` od razu trafia na stronę.

## Podgląd lokalny

```sh
python3 -m http.server 8000
```

Potem otwórz http://localhost:8000.

## Włączenie galerii

Galeria „Prace” jest ukryta, dopóki nie ma zdjęć. Żeby ją pokazać, usuń atrybut `hidden` w trzech miejscach: przy sekcji `prace` i linku „Prace” w `index.html` oraz przy linku „Prace” w `404.html`.

## Dodanie pracy do galerii

1. Przygotuj dwa rozmiary zdjęcia. Najpierw przytnij je do kwadratu. `-metadata none` usuwa dane EXIF, w tym lokalizację.

   ```sh
   mkdir -p prace
   cwebp -metadata none -q 80 -resize 600 600 zdjecie.jpg -o prace/nazwa-600.webp
   cwebp -metadata none -q 80 -resize 1200 1200 zdjecie.jpg -o prace/nazwa-1200.webp
   ```

   Zdjęcie z telefonu bywa obrócone tylko w danych EXIF. Jeśli wynik leży na boku, otwórz oryginał w Podglądzie, obróć go i zapisz przed konwersją.

2. W `index.html` zastąp jeden element `<div class="miejsce">` zdjęciem i podpisem:

   ```html
   <img src="/prace/nazwa-600.webp"
        srcset="/prace/nazwa-600.webp 600w, /prace/nazwa-1200.webp 1200w"
        sizes="(max-width: 52rem) 50vw, 30vw"
        width="1200" height="1200" loading="lazy"
        alt="Co widać na zdjęciu">
   <figcaption>Rodzaj biżuterii i kamień</figcaption>
   ```

   Pierwsze zdjęcie w galerii jest duże, więc ma `sizes="(max-width: 52rem) 90vw, 60vw"`.

3. Gdy nie będzie już żadnego elementu `miejsce`, usuń jego styl ze `style.css`.

Galeria jest ułożona na 6 prac. Kolejne dodawaj po 3, żeby ostatni rząd był pełny.

## Jak robić zdjęcia

- Światło dzienne przy oknie, bez lampy błyskowej.
- Jedno spokojne tło dla wszystkich prac: łupek, len lub papier.
- Każda praca w całości i z bliska, a przynajmniej dwie także na osobie, dla skali.
- Oryginalne pliki od 2000 px, bez filtrów. Komunikatory zmniejszają zdjęcia, więc lepiej przesłać je inaczej.

## Krój pisma

Bona Nova, licencja SIL OFL 1.1 (`fonts/OFL.txt`).
