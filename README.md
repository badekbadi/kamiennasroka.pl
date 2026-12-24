# kamiennasroka.pl

Strona Kamiennej Sroki: czysty HTML i CSS na GitHub Pages. Każda zmiana na gałęzi `main` od razu trafia na stronę.

## Podgląd lokalny

```sh
python3 -m http.server 8000
```

Potem otwórz http://localhost:8000.

## Wymiana naszyjnika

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
