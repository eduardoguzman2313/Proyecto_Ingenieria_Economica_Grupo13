# Ingeniería Económica · Grupo 13 · Primer parcial

Proyecto web de la Universidad Agraria del Ecuador desarrollado con Python/FastAPI, HTML, CSS y JavaScript. Versión preparada para actualización del servicio Render existente.

## Contenido

- **41 calculadoras con procedimientos y diagramas financieros de tiempo** (soluciones originales visibles desde el inicio; modificación y recálculo de datos).
- **Interés simple: 8** ejercicios del archivo inicial (también duplicados en `jc3.xlsx`).
- **Interés compuesto: 27** ejercicios: 15 del material anterior, una conversión de tasas y 11 nuevos de `jc4.xlsx` (ejercicios numerados 5 al 15 en ese documento).
- **Anualidades: 4** ejemplos aplicados con sus fórmulas.
- **Gradientes: 2** ejercicios, incluido el ejemplo numérico de mantenimiento del material LC2.
- **Ecuaciones de valor equivalente:** índice visible a 12 ejercicios de interés compuesto (incluidos compra a plazos de computadora y precio de cinco impresoras de JC4).
- Menú lateral con cuatro bloques: interés simple, interés compuesto, anualidades y gradientes.

## Comprobación de fuentes

- `jc3.xlsx` tiene 8 hojas («Ejercicio 1» a «Ejercicio 8») que repiten los datos de los ocho ejercicios originales del proyecto. **No se agregan copias duplicadas**.
- `jc4.xlsx` contiene once ejercicios numerados **5 a 15**. Los once están incorporados mediante `POST /api/jc4/{codigo}`, donde `codigo` va de `jc5` a `jc15`.
- El ejercicio JC4 13 tiene un resultado de **247,4548 días** con tasa nominal convertible diariamente. No se asigna una fecha de calendario concreta porque el resumen del archivo no proporciona una fecha de inicio verificable.
- Las fórmulas de anualidades proporcionadas en LC1 permiten generar aplicaciones, pero ese PDF no trae los dos enunciados particulares requeridos al Grupo 13. Los cuatro problemas de anualidades ya existentes siguen siendo **ejemplos de aplicación**, sin atribuirse falsamente al material docente.
- Algunos materiales anteriores contienen diferencias entre una tabla y su fórmula (como el valor presente de un ejemplo compuesto). Se conserva la solución que corresponde matemáticamente a las fórmulas y valores introducidos.

## Instalación y actualización de la web ya publicada

**No crear otro repositorio ni otro servicio Render.**

1. Respalda `D:\desarrollo\Proyecto_Economia`.
2. Descomprime el ZIP y copia **su contenido** dentro de `D:\desarrollo\Proyecto_Economia`, reemplazando archivos existentes. **Conserva `.venv` y `.git`** de tu carpeta original.
3. En VS Code, en la terminal de esa carpeta, ejecuta estos comandos **uno por uno**:

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m pytest -q
```

4. Para probar localmente de forma opcional:

```powershell
.\.venv\Scripts\python.exe -m uvicorn main:app --reload --port 8000
```

5. Para publicar en **el mismo GitHub y Render**, cierra Uvicorn si está abierto y ejecuta **uno por uno**:

```powershell
git status
```

```powershell
git add .
```

```powershell
git commit -m "Completa 41 calculadoras y ecuaciones de valor equivalente"
```

```powershell
git push origin main
```

6. En Render comprueba el nuevo commit en **Deploys**. Si Auto-Deploy sigue activado, la página se actualiza automáticamente. Tras aparecer **Live**, recarga la web con **Ctrl + F5**.

**Sitio actual:** https://proyecto-ingenieria-economica-grupo13.onrender.com

**Repositorio:** https://github.com/eduardoguzman2313/Proyecto_Ingenieria_Economica_Grupo13

## Verificación

- Las pruebas automatizadas existentes y nuevas pasan: `64 passed`, más subpruebas.
- Verificación visual en navegador: `41` tarjetas, `41` resultados desarrollados y `41` diagramas de tiempo; también se revisó formato móvil.
- Se probó recálculo real del ejercicio JC4 11 tras cambiar el pago futuro de `$10.000` a `$11.000`: pasó de `$15.295,15` a `$16.264,67`.
- El servicio publicado en Render **no ha sido actualizado automáticamente por este ZIP**; la actualización ocurre después de `git push origin main` desde tu computadora.
