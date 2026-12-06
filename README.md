# Karácsonyi ajándék Anyának és Apának

Magyar nyelvű, mobilra tervezett utazási ajándékutalvány Dávid és Alíz nevében. Az üzenet a `src/App.jsx`, a megjelenés a `src/styles.css` fájlban szerkeszthető.

## Helyi fejlesztés

Node.js 24 és npm mellett a repó gyökerében futtasd:

```sh
npm ci
git config core.hooksPath .githooks
npm run dev
```

A fejlesztői cím alapértelmezésben <http://localhost:5173>. A hook minden commit előtt lefuttatja az ESLintet és a Prettier formázás-ellenőrzését. Dockerrel használt Linuxon, helyi npm nélkül a függőségeket így telepítheted a hookhoz:

```sh
docker run --rm -u "$(id -u):$(id -g)" -e npm_config_cache=/tmp/npm -v "$PWD:/app" -w /app node:24-alpine npm ci
```

## Helyi gyártási előnézet

```sh
docker build -t karacsonyi-ajandek .
docker run --rm -p 127.0.0.1:8080:80 karacsonyi-ajandek
```

Nyisd meg a <http://localhost:8080> címet. A GitHub Actions minden push és pull request esetén megépíti az image-et, elindít egy ideiglenes konténert, és ellenőrzi a főoldal HTTP 200 válaszát.

## Az elküldhető link

A GitHubra feltöltött repót a Render felületén a **New → Blueprint** menüből csatlakoztasd. A `render.yaml` a `main` ágból statikus oldalt épít. A sikeres telepítés után a szolgáltatás adatlapjáról másold ki a végleges HTTPS-címet, és küldés előtt nyisd meg telefonon. A statikus oldal az ingyenes forgalmi és buildkereten belül használható. [Render dokumentáció](https://render.com/docs/static-sites)

Az oldal `noindex` jelölést kér a keresőktől. A link birtokában bárki megnyithatja az ajándékot.
