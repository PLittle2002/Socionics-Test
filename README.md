# Test de Sociónica Clásica — prototipo

Prototipo estático que funciona en el navegador y se puede publicar con GitHub Pages.

## Archivos
- `index.html`: estructura de la interfaz.
- `style.css`: estilos.
- `questions.js`: preguntas, intensidad, dirección y grupos A/B.
- `scoring.js`: lista de 16 tipos y motor de puntuación.
- `app.js`: navegación, respuestas y visualización de resultados.

## Importante
`questions.js` contiene 8 preguntas de demostración para probar el flujo. No son el cuestionario definitivo ni una clasificación teórica validada. Sustituirlas por los 64 statements finales antes de publicar el test como terminado.

## Cómo funciona la puntuación
- Respuestas 1–5 se convierten en -2, -1, 0, +1, +2.
- `weight` define la intensidad del statement (recomendado 1–5).
- `direction: 1`: el acuerdo favorece al grupo A y desfavorece al B.
- `direction: -1`: invierte la dirección; el desacuerdo favorece al A.
- `groupC` se deduce automáticamente como los tipos que no estén en A ni B.
- Los porcentajes visuales son una escala relativa min-max, no probabilidades calibradas.

## Probar localmente
Abre `index.html` en el navegador. No necesita servidor ni instalación.

## Publicar en GitHub Pages
1. Crea un repositorio público en GitHub.
2. Sube los archivos de esta carpeta a la raíz del repositorio.
3. Ve a **Settings → Pages**.
4. En **Build and deployment**, elige **Deploy from a branch**.
5. Selecciona la rama `main` y la carpeta `/ (root)`, y guarda.

No hay backend ni se envían respuestas a ningún servidor.
