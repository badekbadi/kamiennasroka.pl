# kamiennasroka.pl

Strona Kamiennej Sroki: HTML i CSS na GitHub Pages, galerię składa wbudowany w Pages Jekyll. Każda zmiana na gałęzi `main` od razu trafia na stronę.

## Podgląd lokalny

```sh
gem install jekyll -v 3.10.0
gem install kramdown-parser-gfm webrick
jekyll serve
```

Potem otwórz http://localhost:4000.

## Nowa praca w galerii

1. Zapisz zdjęcie w folderze `naszyjniki`, najlepiej pionowe 3:4 na jasnym tle, szerokość 1000 px.
2. Skopiuj dowolny plik z folderu `_prace` pod nową nazwą i zmień w nim dane:

   - `nazwa`, `zdjecie`, `opis` (co widać na zdjęciu, dla osób niewidomych i wyszukiwarek),
   - `szerokosc` i `wysokosc` zdjęcia w pikselach,
   - `kamienie` i `wymiary`: puste pola nie pokazują się na stronie,
   - `kolejnosc`: mniejsza liczba jest bliżej początku.

## Wymiana naszyjnika na górze strony

1. Przygotuj zdjęcie na czysto białym tle, przycięte tak, żeby sznur dochodził do górnej krawędzi. Szerokość 700–1000 px.
2. Zapisz je w folderze `naszyjniki`:

   ```sh
   cwebp -metadata none -q 84 zdjecie.png -o naszyjniki/nazwa.webp
   ```

3. W `index.html` zmień `src`, `alt`, `width` i `height` wybranego obrazka. `--w` to jego szerokość w procentach okna.

Na telefonie widać tylko dwa naszyjniki bez klasy `wide-only`.

## Sroka

Rysunek jest wpisany jako SVG w `index.html` (`class="magpie"`), a animacje są w `style.css`. Grają raz po wejściu, potem ruch jest tylko po najechaniu. Przy włączonym ograniczeniu ruchu w systemie wszystko stoi.

## Krój pisma

Bricolage Grotesque, licencja SIL OFL 1.1 (`fonts/OFL.txt`).
