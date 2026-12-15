# Nota Litúrgica · Rediseño web

## Publicación
1. Guarda un respaldo de tu repositorio local y conserva su carpeta `.git`.
2. Copia los archivos de este ZIP dentro de la raíz del repositorio `notaliturgica.github.io` (no en una subcarpeta adicional). Acepta reemplazar archivos.
3. Ejecuta `git status`, revisa los cambios, y luego `git add .`, `git commit -m "Rediseño web Nota Litúrgica"`, `git push origin main`.
4. Cuando GitHub Pages publique el cambio, prueba la portada, un QR existente y las páginas legales. Si se conserva una versión antigua en el navegador, recarga con Ctrl+F5 o limpia los datos del sitio.

## Estructura
- `index.html`: nueva portada estática.
- `canto/index.html`: reproductor público, mismo enlace `/canto/?id=...`.
- `privacidad/index.html`, `terminos/index.html`: textos legales en español e inglés recuperados de la compilación original; se conservan las rutas históricas con hash.
- `design/site.css`: sistema visual común, navegación, animaciones de entrada y diseño responsive. Variables CSS en `:root` para ajustar colores.
- `design/site.js`: menú, animaciones y compatibilidad de enlaces legales.
- `design/player.css`, `design/player.js`: reproductor y conexión con Supabase.
- `manifest.json`: identidad visual de la aplicación web.
- `flutter-original.html`: entrada original de Flutter Web, conservada como respaldo junto con sus archivos compilados. La nueva portada no requiere Flutter.

No se modificó la Edge Function `audio-canto-web` ni se agregaron credenciales. Se conserva el intent Android existente; la apertura automática desde un QR depende de la configuración de Android App Links, no del CSS o del diseño web.

## Pruebas
Se verificaron sintaxis JS y diseño en Chromium con HTML/CSS/recursos locales incorporados, en anchos de 1440, 390 y 320 px. Se probó el reproductor con una respuesta y un audio de muestra: reproducción, pausa, avance, velocidad, silencio, error de servidor e ID inválido. El entorno no permitió navegar a una URL de prueba normal ni conectar con el servicio real, por lo que se debe comprobar en GitHub Pages la integración de Supabase, el comportamiento de App Links, las rutas legales históricas y la descarga desde las tiendas.

El archivo de actualización contiene únicamente los archivos nuevos/modificados, y debe aplicarse sobre el repositorio existente. El archivo completo incluye los recursos y compilación original, pero no el historial `.git`. El ZIP no instala dependencias ni necesita npm o flutter build web. Si en el futuro se vuelve a ejecutar `flutter build web`, no se debe sobrescribir este sitio sin volver a integrar los archivos del rediseño.

## Actualización de imágenes del cantoral
La portada utiliza `assets/assets/images/cantoral.png` con enlace a Descargas. El archivo cantoral.png no estaba en los ZIP recibidos; se incluye como sustituto la imagen PNG original compartida por el usuario anteriormente (1.png). Si ya tienes otra versión local de cantoral.png, conserva o restaura tu archivo en esa ruta. Se retiraron las cuatro imágenes anteriores de `design/`. Los recursos históricos en `assets/` se conservan para no romper el respaldo Flutter. Si copias el ZIP encima de una versión anterior, puedes borrar `design/dispositivos.webp`, `design/laptop.webp`, `design/tablet.webp` y `design/phone.webp`. La integración real de Supabase queda pendiente de comprobar tras publicar.
