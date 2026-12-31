# Landing de Clutch

Web estática: `index.html`, `privacidad.html` y `terminos.html`. No hay que compilar nada.

Para verla en local: `python3 -m http.server 8000` y abre http://localhost:8000.

## Cómo cambiar lo habitual

| Qué | Dónde |
| --- | --- |
| Vídeo VSL | Ahora hay una imagen fija. Guarda `vsl-horizontal.mp4` (16:9) y `vsl-vertical.mp4` (4:5, móvil) en `assets/vsl` y sigue el comentario «HUECO DEL VSL» de `index.html`. Si lleva voz, añade subtítulos con `<track>`. |
| Destino de los botones | Busca y reemplaza `https://wa.link/xaqfqd`. |
| Días de prueba | Busca «15 días» en `index.html` y `terminos.html`. |
| Precios y límites | Sección `id="planes"` de `index.html`. |

## Antes de publicar

- [ ] Poner el VSL en su hueco.
- [ ] Completar los campos marcados en amarillo en las páginas legales: NIF. Comprobar si hace falta la calle en el domicilio.
- [ ] Pasar `og:image` a una dirección completa (`https://tu-dominio/assets/img/compartir.jpg`): LinkedIn y WhatsApp la necesitan para mostrar la vista previa.
- [ ] Pasar Vercel al plan Pro: el plan Hobby no permite uso comercial. Si se cambia de alojamiento, actualizar el apartado 5 de `privacidad.html`.
- [ ] Revisar los textos legales con un profesional.
- [ ] Si se añade analítica o el píxel de Meta, pedir consentimiento antes y actualizar la política de privacidad.

## Herramientas gratis

`herramientas/` es una copia de https://clutch-herramientas.vercel.app y de la calculadora de asimetría (repositorio clutchharness, PR 31 y 29). Los cálculos y los textos son los mismos. Cambian la cabecera, el pie, los botones (`herramientas/marco.css`), las tipografías, que ya no se piden a Google, y los días de prueba. `herramientas/index.html` usa `css/estilos.css`. Los días se editan en `herramientas/base.js` (`DIAS_PRUEBA`) y en `herramientas/asimetria/index.html`.
