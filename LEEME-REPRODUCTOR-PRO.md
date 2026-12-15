# Nota Litúrgica — reproductor web premium

Actualización del proyecto anterior. La portada sigue usando `assets/assets/images/cantoral.png`.

## Archivos del reproductor
- `canto/index.html`: interfaz completa, accesible y responsive.
- `design/player.css`: estilos específicos del reproductor.
- `design/player.js`: carga del canto, controles, compartir y acceso a la app.
- `design/player-cover.webp`: portada litúrgica decorativa, común a todos los cantos.

Conserva `design/site.css`, `design/site.js`, `design/logo.webp` y los recursos del sitio.

## Publicación
Descomprime el ZIP en la raíz del repositorio existente, sin borrar `.git`. Para la actualización pequeña, copia los cuatro archivos y conserva su estructura de carpetas. Ejecuta `git add .`, `git commit -m "Rediseño reproductor web premium"` y `git push origin main`. No hace falta compilar Flutter.

## Funcionamiento
Se conserva el formato `canto/?id=123` (sustituye 123 por un ID existente). Se mantiene la función Supabase `audio-canto-web` y su respuesta `nombre`, `autor`, `audio`. El botón de apertura Android usa el intent original. El ecualizador es una animación decorativa y no un análisis de frecuencias del audio. No se añaden letras ni listas de reproducción porque la función solo entrega el audio principal y sus datos básicos. El ajuste de volumen depende del navegador; en algunos iPhone lo controla el sistema.

## Verificación
Se comprobó sintaxis JavaScript, referencias de HTML y estructura de los ZIP. El navegador de pruebas bloqueó la navegación por política del entorno; comprobar el aspecto y la reproducción en un navegador real tras publicar. No se ha modificado Supabase ni la configuración de Android App Links.
