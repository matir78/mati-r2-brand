# mati_R2 Brand
Componente universal con Shadow DOM. Color inicial azul #3b82f6, sin dependencias de ejecución.

## Demo local
```sh
pnpm install
pnpm dev
pnpm check
```

## GitHub
Creá un repositorio vacío público `mati-r2-brand`. Desde esta carpeta:
```sh
git init -b main
git add .
git commit -m "Initial brand kit"
git remote add origin https://github.com/TU-USUARIO/mati-r2-brand.git
git push -u origin main
git tag v1.0.0
git push origin v1.0.0
```
En Settings > Pages > Build and deployment > Source, elegí GitHub Actions. Ejecutá el workflow Deploy demo to GitHub Pages desde Actions si hace falta.

## CDN
```html
<script type="module" src="https://cdn.jsdelivr.net/gh/TU-USUARIO/mati-r2-brand@v1.0.0/src/mati-r2-logo.js"></script>
<mati-r2-logo href="/" color="#3b82f6" size="lg"></mati-r2-logo>
```
## pnpm desde GitHub
```sh
pnpm add github:TU-USUARIO/mati-r2-brand#v1.0.0
```
```js
import '@matir2/brand';
```
En Next.js, importar desde un componente cliente (por ejemplo dentro de useEffect mediante import dinámico). En React con TypeScript puede ser necesario declarar el elemento personalizado en JSX según la versión del framework.

## Atributos
- color: color CSS, azul por defecto
- size: xs/sm/md/lg/xl, md por defecto
- theme: dark/light, dark por defecto
- href: enlace opcional; sin atributo es una marca no navegable
- target: _self/_blank
- icon-only: booleano por presencia

## Versiones
Usá tags nuevos para cada publicación, por ejemplo v1.0.1. Actualizá las URLs CDN o dependencias de cada proyecto cuando quieras adoptar esa versión. No se publica nada automáticamente en npm.

## Licencia
No se ha concedido una licencia de redistribución; el titular puede decidirla antes de publicar. Los iconos SVG utilizan la geometría aportada por el usuario (Lucide, licencia ISC; consultar https://lucide.dev/license).
