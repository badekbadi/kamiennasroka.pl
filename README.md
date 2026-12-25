# kamiennasroka.pl

Strona Kamiennej Sroki: czysty HTML i CSS w Cloudflare (Worker `kamiennasroka`, ustawienia w `wrangler.jsonc`).

## Publikowanie

Sam merge do `main` nie publikuje strony. Po zmianie uruchom w głównym folderze:

```sh
npx wrangler deploy
```

Plików i folderów z listy `.assetsignore` nie ma na stronie.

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

## Formularz z opisami prac

`/opisy/` to formularz, w którym przy każdej pracy wpisuje się opis i wagę. Wpisy trafiają od razu do bazy D1 `kamiennasroka` w Cloudflare przez Worker `kamiennasroka` (`opisy-baza/worker.js`, ustawienia w `wrangler.jsonc`).

- Formularz otwiera się tylko z linku z kluczem: `https://kamiennasroka.pl/opisy/#klucz`. Klucz jest sekretem `KLUCZ` Workera i nie może trafić do repo. Nowy ustawia `npx wrangler secret put KLUCZ`; można podać kilka po przecinku.
- Podgląd wpisów: `npx wrangler d1 execute kamiennasroka --remote --command "SELECT * FROM opisy"`.

## Krój pisma

Bricolage Grotesque, licencja SIL OFL 1.1 (`fonts/OFL.txt`).
