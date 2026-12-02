# Ingeniería Económica — Grupo 13 (Universidad Agraria del Ecuador)

Proyecto web académico en **Python / FastAPI, HTML, CSS y JavaScript** con **30 calculadoras y 30 diagramas de tiempo**. Es una ampliación del proyecto ya publicado en Render. Mantiene el mismo repositorio GitHub y el mismo servicio web.

## Navegación del primer parcial

La barra lateral sigue los temas de la imagen proporcionada:

1. **Interés simple (8 calculadoras)**: interés simple, descuento simple, diagrama de tiempo, ecuaciones equivalentes y ecuaciones de valor.
2. **Interés compuesto (16 calculadoras)**: interés compuesto; tasas equivalentes, efectiva y nominal; ecuaciones de valor equivalente.
3. **Anualidades (4 calculadoras)**: tipos y fórmulas de anualidades vencidas y anticipadas.
4. **Gradientes (2 calculadoras)**: gradientes aritméticos y geométricos.

Los **23 ejercicios que ya funcionaban no se han eliminado**, y sus rutas originales continúan disponibles.

## Origen de los nuevos ejercicios

- `lc1_anualidades.pdf` (semana 6) presenta tipos y fórmulas de anualidades, pero **no proporciona los dos enunciados numéricos del Grupo 13**. Para tener práctica interactiva se agregaron **cuatro ejercicios didácticos propios**, claramente rotulados como ejemplos nuevos. No deben presentarse como los ejercicios oficiales asignados por la docente.
- `lc2_gradientes.pdf` (semana 7) incluye un **ejercicio resuelto de gradiente aritmético**: primer pago de $1.000, incremento de $200, cinco años, 10 % anual, **VP = $5.163,15** y **VF = $8.315,30**. Este sí se incorporó respetando los datos y resultados originales. La diapositiva de la página 10 mezcla la fórmula geométrica con un planteamiento aritmético; la calculadora utiliza la regla aritmética correcta de la página 6.
- `lc2_gradientes.pdf` también ilustra un **gradiente geométrico** con pagos 1.000 → 1.050 → 1.102,50 → 1.157,63. Para su calculadora didáctica, se añadió como **hipótesis de práctica** una tasa financiera del 10 % por período.
- Se añadió además una **práctica propia** sobre conversión nominal a efectiva anual (18 % nominal, seis capitalizaciones por año), para completar el subtema indicado en el temario.

En total: 23 ejercicios previos + 7 prácticas/ejercicios adicionales = **30 calculadoras**, todas con procedimiento y diagrama de tiempo. Los PDF originales están incluidos en `static/archivos` para descargarlos desde la web.

## Actualizar la versión ya publicada

1. **Respalda la carpeta** `D:\desarrollo\Proyecto_Economia`.
2. Descomprime el ZIP y copia **los archivos y carpetas de su interior** dentro de `D:\desarrollo\Proyecto_Economia`. Selecciona *Reemplazar archivos*. **No borres ni reemplaces `.git` ni `.venv`**.
3. En VS Code abre esa carpeta. En la terminal ejecuta:

   ```powershell
   .\.venv\Scripts\python.exe -m pip install -r requirements.txt
   .\.venv\Scripts\python.exe -m pytest -q
   .\.venv\Scripts\python.exe -m uvicorn main:app --reload --port 8000
   ```

4. Comprueba la web en `http://127.0.0.1:8000/` y el gráfico del gradiente aritmético. Detén el servidor con `Ctrl+C`.
5. Para publicar la **misma** página de Render:

   ```powershell
   git status
   git add .
   git commit -m "Reorganiza parcial y agrega anualidades y gradientes"
   git push origin main
   ```

6. En Render / Deploys comprueba que el nuevo commit figura como **Live**. Si Auto Deploy está desactivado, usa **Manual Deploy → Deploy latest commit**. Actualiza el navegador con `Ctrl+F5`.

Sitio: https://proyecto-ingenieria-economica-grupo13.onrender.com

Repositorio: https://github.com/eduardoguzman2313/Proyecto_Ingenieria_Economica_Grupo13

## Estructura clave

- `main.py`: aplicación y rutas FastAPI, `GET /health` muestra 30 calculadoras.
- `calculos_compuestos.py`: 15 ejercicios previos de interés compuesto.
- `calculos_unidad2.py`: 7 calculadoras nuevas de anualidades, gradientes y tasas.
- `static/catalogo_nuevos.json`: catálogo de 15 ejercicios previos, reordenado por tema.
- `static/catalogo_unidad2.json`: datos iniciales y enunciados de los 7 nuevos.
- `static/script.js`: formularios, consumo de API y líneas de tiempo SVG.
- `static/style.css`: presentación adaptativa, menús y diagramas.
- `templates/index.html`: portada, temario y secciones.
- `tests/`: pruebas de regresión y de la ampliación.

No hay base de datos ni claves externas. Las calculadoras reciben datos por `POST` JSON. La web no requiere archivos Excel instalados en el servidor para calcular, pero los incluye como materiales descargables.
