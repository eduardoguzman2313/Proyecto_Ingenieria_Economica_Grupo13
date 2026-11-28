# Proyecto de Ingeniería Económica — Grupo 13 (UAE)

Sitio web académico interactivo desarrollado con **FastAPI**, **HTML**, **CSS** y **JavaScript**, con 23 calculadoras individuales y sus líneas de tiempo gráficas.

## Contenidos

La barra lateral se divide exclusivamente en dos bloques desplegables:

- **Interés simple — 8 ejercicios:** 3 de interés simple directo, 3 de fecha focal con interés simple, 1 de descuento simple y 1 de tasa real equivalente.
- **Interés compuesto — 15 ejercicios:** 3 ejemplos resueltos de las diapositivas, 3 ejemplos de `nuevos1.xlsx` con fechas focales y 9 actividades de `nuevos2.xlsx`.

**23 ejercicios / 23 calculadoras / 23 gráficos de línea de tiempo.** Los gráficos responden a los cambios de datos. Los cálculos se realizan en FastAPI. El visitante modifica los números pero no la fórmula ni la incógnita del enunciado.

### Documentos de origen

En `static/archivos/` se encuentran los cuatro documentos usados en el sitio, descargables desde la portada:
- `Taller_3_Grupo13.xlsx` (8 ejercicios originales).
- `nuevos_ejercicios.pdf` (16 páginas, incluye ejemplos resueltos y 9 actividades).
- `nuevos1.xlsx` (3 variantes de fecha focal del PDF).
- `nuevos2.xlsx` (9 ejercicios de la tarea del PDF).

**No se duplican los enunciados del PDF que ya están desarrollados en los dos nuevos Excel**: el PDF y los Excel se cuentan como versiones/soluciones de los mismos 12 problemas. Los ejemplos resueltos de las páginas 7–9 son otros 3 ejercicios.

## Dos diferencias entre fuentes que corregimos y documentamos

1. El **ejercicio 1 de la tarea del PDF** dice dos retiros iguales **a los 2 y 6 meses**. `nuevos2.xlsx` colocó ambos en el **mes 6**, supuesto que contradice el enunciado. La calculadora respeta las fechas originales (2 y 6) y muestra **$11.500,01 por retiro**. La hoja calcula $11.854,20 bajo su supuesto distinto. El desacuerdo está indicado también dentro del ejercicio.
2. El ejemplo resuelto 2 de las diapositivas muestra **$4.101,62**, pero la fórmula escrita `5000/(1,02)^10` da **$4.101,74**. La web utiliza el resultado de la fórmula e incluye la nota.
3. En la tarea 6 no se proporciona tasa. Se deja **1% mensual como tasa supuesta de ilustración**, editable, nunca como dato obligatorio del enunciado.

## Ejecutar en Windows

1. Abre `D:\desarrollo\Proyecto_Economia` en VS Code.
2. Mantén `.venv` y `.git` existentes si estás actualizando desde una versión anterior.
3. Instala dependencias (si es necesario):
   ```powershell
   .\.venv\Scripts\python.exe -m pip install -r requirements.txt
   ```
4. Ejecuta:
   ```powershell
   .\.venv\Scripts\python.exe -m uvicorn main:app --reload --port 8000
   ```
5. Visita `http://127.0.0.1:8000/`.

También se puede ejecutar `INICIAR_WINDOWS.bat` en Windows (consulta su contenido antes de usarlo).

## Pruebas

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -v
```

La ruta `GET /health` devuelve el número `23`. Las 8 rutas originales `POST /api/ejercicios/{1..8}` se conservan; las nuevas utilizan una ruta común `POST /api/nuevos/{codigo}`, pero cada código tiene un cálculo financiero específico.

## Actualizar GitHub y Render

El repositorio existente es:

https://github.com/eduardoguzman2313/Proyecto_Ingenieria_Economica_Grupo13

Después de copiar el paquete actualizado al directorio local (sin borrar `.git` ni `.venv`):

```powershell
git status
git add .
git commit -m "Agrega interes compuesto y 23 calculadoras con graficos"
git push origin main
```

Si Render está conectado al repositorio con despliegue automático, la nueva versión se publicará cuando termine el deploy. Si no, inicia un despliegue manual desde el panel de Render.

Sitio web de producción (versión vigente solo después de realizar el push/despliegue):

https://proyecto-ingenieria-economica-grupo13.onrender.com

## Estructura

```text
Proyecto_Economia/
├── main.py                  # 8 calculadoras originales + ruta a las nuevas
├── calculos_compuestos.py  # Cálculos de las 15 nuevas
├── templates/index.html    # Dos bloques temáticos
├── static/
│   ├── style.css
│   ├── script.js            # Interfaces, formularios, gráficos SVG
│   ├── catalogo_nuevos.json
│   ├── img/agraria-banner.png
│   └── archivos/            # 4 documentos fuente
├── tests/
│   ├── test_ejercicios.py
│   └── test_nuevos_compuestos.py
├── requirements.txt
├── render.yaml
├── .gitignore
└── INICIAR_WINDOWS.bat
```

## Integrantes

Castro Serrano Kevin Daniel; Guzman Angel Eduardo Xavier; Marín Torres Misael Gustavo; Morán Landázuri James Rolando; Vera Carbo Kevin David.
