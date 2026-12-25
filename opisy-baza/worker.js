// Zapis opisów i wag z formularza /opisy/ w bazie D1.
// GET /api/opisy        -> wszystkie wpisy
// PUT /api/opisy/<id>   -> zapis pola "opis" i/lub "waga"
// Reszta adresów to zwykłe pliki strony.
// Każde żądanie do /api musi mieć klucz z linku (sekret KLUCZ).
const LIMIT = { opis: 5000, waga: 50 };

const zgodne = async (a, b) => {
  const skrot = t => crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
  const [x, y] = await Promise.all([skrot(a), skrot(b)]);
  return crypto.subtle.timingSafeEqual(x, y);
};

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const { pathname } = url;

    // Jeden adres strony: https, bez www.
    if (/^(www\.)?kamiennasroka\.pl$/.test(url.hostname) && (url.protocol === 'http:' || url.hostname.startsWith('www.'))) {
      url.protocol = 'https:';
      url.hostname = 'kamiennasroka.pl';
      return Response.redirect(url, 301);
    }

    if (!pathname.startsWith('/api/')) return env.ASSETS.fetch(req);

    const cors = {
      'Access-Control-Allow-Origin': env.ORIGIN,
      'Access-Control-Allow-Methods': 'GET, PUT',
      'Access-Control-Allow-Headers': 'Authorization, Content-Type',
      'Access-Control-Max-Age': '86400',
      'Cache-Control': 'no-store',
      Vary: 'Origin',
    };
    const odp = (dane, status = 200) => Response.json(dane, { status, headers: cors });

    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });

    const klucz = (req.headers.get('Authorization') || '').replace(/^Bearer /, '');
    // KLUCZ może mieć kilka kluczy po przecinku, np. nowy i stary.
    const klucze = (env.KLUCZ || '').split(',').filter(Boolean);
    const pasuje = await Promise.all(klucze.map(k => zgodne(klucz, k)));
    if (!pasuje.includes(true)) return odp({ blad: 'Zły klucz' }, 401);

    try {
      if (req.method === 'GET' && pathname === '/api/opisy') {
        const { results } = await env.DB.prepare('SELECT id, opis, waga, zmieniono FROM opisy').all();
        return odp(results);
      }

      const id = pathname.match(/^\/api\/opisy\/([A-Za-z0-9_-]{11})$/)?.[1];
      if (req.method === 'PUT' && id) {
        const dane = await req.json().catch(() => null);
        const pole = p => dane?.[p] ?? null;
        const zle = p => pole(p) !== null && (typeof pole(p) !== 'string' || pole(p).length > LIMIT[p]);
        if ((pole('opis') === null && pole('waga') === null) || zle('opis') || zle('waga')) return odp({ blad: 'Złe dane' }, 400);

        // Pole, którego nie przysłano, zostaje bez zmian.
        const wpis = await env.DB.prepare(
          `INSERT INTO opisy (id, opis, waga, zmieniono)
           VALUES (?1, coalesce(?2, ''), coalesce(?3, ''), strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
           ON CONFLICT (id) DO UPDATE SET
             opis = coalesce(?2, opis), waga = coalesce(?3, waga), zmieniono = excluded.zmieniono
           RETURNING id, opis, waga, zmieniono`
        ).bind(id, pole('opis'), pole('waga')).first();
        return odp(wpis);
      }
    } catch (e) {
      console.error(e);
      return odp({ blad: 'Błąd bazy' }, 500);
    }
    return odp({ blad: 'Nie ma takiego adresu' }, 404);
  },
};
