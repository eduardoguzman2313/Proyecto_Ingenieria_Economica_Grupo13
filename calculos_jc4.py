"""Once ejercicios originales del archivo jc4.xlsx: interés compuesto.

Cada ejercicio conserva su incógnita y la convención de capitalización de la hoja.
La conversión de períodos (12 mensuales, 6 bimestrales, 24 quincenales,
52 semanales o 365 diarios por año) es fija según su enunciado.
"""
from __future__ import annotations

import math
from fastapi import HTTPException
from calculos_compuestos import fnum, usd, pct, item, resp

CAMPOS = {
    'jc5': ('monto_futuro','tasa_nominal_anual','meses'),
    'jc6': ('capital','tasa_nominal_anual','anios'),
    'jc7': ('tasa_nominal_anual',),
    'jc8': ('factor_crecimiento','anios'),
    'jc9': ('capital','tasa_nominal_anual','meses'),
    'jc10': ('capital','monto_futuro','tasa_nominal_anual'),
    'jc11': ('anticipo','pago_futuro','meses','tasa_nominal_anual'),
    'jc12': ('precio_contado','pago_futuro','meses'),
    'jc13': ('capital','monto_futuro','tasa_nominal_anual'),
    'jc14': ('abono_1','mes_1','abono_2','mes_2','anticipo_pct','tasa_nominal_anual'),
    'jc15': ('precio_contado','anticipo_pct','pago_futuro','tasa_nominal_anual'),
}


def resolver(codigo: str, datos: dict):
    if codigo not in CAMPOS:
        raise HTTPException(404, 'El ejercicio solicitado no existe.')
    if not isinstance(datos, dict) or set(datos) != set(CAMPOS[codigo]):
        raise HTTPException(422, 'Se requieren exactamente los datos del ejercicio seleccionado.')
    for key, val in datos.items():
        if isinstance(val, bool) or not isinstance(val, (int, float)) or not math.isfinite(val):
            raise HTTPException(422, f'{key}: introduce un número válido.')
        if val < 0 or val > 1_000_000_000:
            raise HTTPException(422, f'{key}: valor fuera de rango.')
    d = {k: float(v) for k, v in datos.items()}
    def get(key):
        return d[key]
    def positivo(*keys):
        if any(d[key] <= 0 for key in keys):
            raise HTTPException(422, 'Los importes, plazos y factores indicados deben ser mayores que cero.')
    def taza(anual, frecuencia):
        if anual > 1000:
            raise HTTPException(422, 'La tasa anual no debe superar 1000 %.')
        return anual / (100*frecuencia)
    def fecha(x, nombre='plazo'):
        if x > 50_000:
            raise HTTPException(422, f'El {nombre} supera el rango permitido.')
    def simple_resp(titulo, resultado, pasos, eventos, unidad='meses', secundarios=None, tabla=None):
        r=resp(titulo, resultado, pasos, eventos, secundarios=secundarios, unidad=unidad)
        if tabla:
            r['tabla']=tabla
        return r

    if codigo == 'jc5':
        positivo('monto_futuro','meses'); fecha(get('meses'))
        m, n, j=get('monto_futuro'),get('meses'),get('tasa_nominal_anual')
        i=taza(j,12)
        c=m/(1+i)**n
        return simple_resp('Capital inicial requerido',usd(c),[
            'Tasa nominal anual convertible mensualmente: i = j / 12.',
            f'i = {pct(j)} / 12 = {pct(i*100)} por mes.',
            'Fórmula del valor presente compuesto: C = M / (1+i)^n.',
            f'C = {usd(m)} / (1 + {fnum(i,9)})^{fnum(n)} = {usd(c)}.',
        ],[item(0,'Capital inicial',-c,'salida'),item(n,'Monto futuro',m,'entrada')])

    if codigo == 'jc6':
        positivo('capital','anios'); fecha(get('anios'),'tiempo')
        c,j,an=get('capital'),get('tasa_nominal_anual'),get('anios')
        i=taza(j,6); n=an*6
        monto=c*(1+i)**n
        return simple_resp('Monto acumulado con capitalización bimestral',usd(monto),[
            'Una tasa nominal anual convertible bimestralmente tiene 6 capitalizaciones por año.',
            f'i = {pct(j)} / 6 = {pct(i*100)} bimestral; n = {fnum(an)} × 6 = {fnum(n)} bimestres.',
            'Fórmula: M = C × (1+i)^n.',
            f'M = {usd(c)} × (1 + {fnum(i,9)})^{fnum(n)} = {usd(monto)}.',
            f'Interés acumulado = {usd(monto-c)}.',
        ],[item(0,'Ahorro inicial',-c,'salida'),item(n,'Monto final',monto,'entrada')],unidad='bimestres',secundarios=[{'etiqueta':'Interés generado','valor':usd(monto-c)}])

    if codigo == 'jc7':
        j=get('tasa_nominal_anual'); i=taza(j,52)
        if i<=0:
            raise HTTPException(422, 'Para duplicar el capital, la tasa debe ser mayor que cero.')
        n=math.log(2)/math.log1p(i); anios=n/52
        fecha(n,'plazo')
        return simple_resp('Tiempo necesario para duplicar un capital',f'{fnum(anios,4)} años',[
            'Para duplicar el capital: M/C = 2.',
            f'Tasa semanal: i = {pct(j)} / 52 = {pct(i*100)}.',
            'Despeje: n = ln(2) / ln(1+i) (n en semanas).',
            f'n = ln(2) / ln(1 + {fnum(i,10)}) = {fnum(n,4)} semanas.',
            f'Años = {fnum(n,4)} / 52 = {fnum(anios,4)} años.',
        ],[item(0,'Capital C',0,'focal'),item(anios,'Capital 2C',0,'focal')],unidad='años',secundarios=[{'etiqueta':'Semanas aproximadas','valor':fnum(n,2)}])

    if codigo == 'jc8':
        factor,an=get('factor_crecimiento'),get('anios')
        positivo('anios'); fecha(an,'tiempo')
        if factor<=1:
            raise HTTPException(422,'El factor de crecimiento debe ser mayor que 1 para este ejercicio.')
        n=an*24
        j=24*(factor**(1/n)-1)
        return simple_resp('Tasa nominal anual convertible quincenalmente',pct(100*j)+' nominal anual',[
            f'El monto final equivale a {fnum(factor,6)} veces el capital inicial.',
            f'Número de quincenas: n = {fnum(an)} × 24 = {fnum(n)}.',
            'Despeje: j = 24 × [(M/C)^(1/n) − 1].',
            f'j = 24 × [{fnum(factor,6)}^(1/{fnum(n)}) − 1] = {pct(j*100)} nominal anual.',
        ],[item(0,'Valor C',0,'focal'),item(an,'Valor M = C × factor',0,'focal')],unidad='años',secundarios=[{'etiqueta':'Tasa por quincena','valor':pct(j/24*100)}])

    if codigo == 'jc9':
        positivo('capital','meses'); fecha(get('meses'))
        c,j,n=get('capital'),get('tasa_nominal_anual'),get('meses')
        i=taza(j,12); m=c*(1+i)**n
        return simple_resp('Valor nominal de un pagaré al vencimiento',usd(m),[
            f'Tasa nominal anual: {pct(j)} convertible mensualmente.',
            f'i = {pct(j)} / 12 = {pct(i*100)} mensual; plazo = {fnum(n)} meses.',
            'Fórmula: M = C × (1+i)^n.',
            f'M = {usd(c)} × (1 + {fnum(i,9)})^{fnum(n)} = {usd(m)}.',
        ],[item(0,'Valor emitido',-c,'salida'),item(n,'Pagaré al vencer',m,'entrada')])

    if codigo == 'jc10':
        positivo('capital','monto_futuro')
        c,m,j=get('capital'),get('monto_futuro'),get('tasa_nominal_anual')
        if m<=c:
            raise HTTPException(422,'El monto futuro debe ser mayor que el capital inicial.')
        i=taza(j,24)
        if i<=0: raise HTTPException(422,'La tasa debe ser positiva.')
        quincenas=math.log(m/c)/math.log1p(i)
        meses=quincenas/2
        fecha(meses)
        return simple_resp('Tiempo de liquidación del capital',f'{fnum(meses,4)} meses',[
            'Tasa nominal anual convertible quincenalmente: i = j / 24.',
            f'i = {pct(j)} / 24 = {pct(i*100)} por quincena.',
            'Tiempo en quincenas: n = ln(M/C) / ln(1+i).',
            f'n = ln({usd(m)} / {usd(c)}) / ln(1 + {fnum(i,9)}) = {fnum(quincenas,4)} quincenas.',
            f'Meses = {fnum(quincenas,4)} / 2 = {fnum(meses,4)}.',
        ],[item(0,'Capital',-c,'salida'),item(meses,'Monto a liquidar',m,'entrada')],secundarios=[{'etiqueta':'Plazo en quincenas','valor':fnum(quincenas,4)}])

    if codigo == 'jc11':
        positivo('pago_futuro','meses'); fecha(get('meses'))
        p,f,n,j=get('anticipo'),get('pago_futuro'),get('meses'),get('tasa_nominal_anual')
        i=taza(j,12); vp=f/(1+i)**n; precio=p+vp
        return simple_resp('Precio de contado equivalente',usd(precio),[
            'El precio al contado equivale al anticipo de hoy más el valor presente del pago futuro.',
            f'Tasa mensual: i = {pct(j)} / 12 = {pct(i*100)}.',
            f'VP del pago futuro = {usd(f)} / (1 + {fnum(i,9)})^{fnum(n)} = {usd(vp)}.',
            f'Precio contado = anticipo + VP = {usd(p)} + {usd(vp)} = {usd(precio)}.',
        ],[item(0,'Anticipo hoy',-p,'pago'),item(0,'Precio contado equivalente',precio,'focal'),item(n,'Pago diferido',-f,'pago')],secundarios=[{'etiqueta':'Valor presente del pago diferido','valor':usd(vp)}])

    if codigo == 'jc12':
        positivo('precio_contado','pago_futuro','meses'); fecha(get('meses'))
        c,m,me=get('precio_contado'),get('pago_futuro'),get('meses')
        if m<=c: raise HTTPException(422,'El pago futuro debe exceder el precio de contado.')
        n=me*2; j=24*((m/c)**(1/n)-1)
        return simple_resp('Tasa nominal anual convertible quincenalmente',pct(100*j)+' nominal anual',[
            f'Precio de contado: {usd(c)}; pago futuro: {usd(m)}.',
            f'Plazo: {fnum(me)} meses × 2 quincenas/mes = {fnum(n)} quincenas.',
            'Fórmula: j = 24 × [(M/C)^(1/n) − 1].',
            f'j = 24 × [({usd(m)} / {usd(c)})^(1/{fnum(n)}) − 1] = {pct(j*100)}.',
        ],[item(0,'Precio contado',-c,'salida'),item(me,'Pago aplazado',m,'entrada')],secundarios=[{'etiqueta':'Tasa quincenal','valor':pct(100*j/24)}])

    if codigo == 'jc13':
        positivo('capital','monto_futuro')
        c,m,j=get('capital'),get('monto_futuro'),get('tasa_nominal_anual')
        if m<=c: raise HTTPException(422,'El monto final debe ser superior al inicial.')
        i=taza(j,365)
        if i<=0: raise HTTPException(422,'La tasa debe ser positiva.')
        dias=math.log(m/c)/math.log1p(i)
        fecha(dias,'tiempo')
        return simple_resp('Tiempo de cancelación de la obligación',f'{fnum(dias,4)} días',[
            f'Tasa diaria: i = {pct(j)} / 365 = {pct(i*100)}.',
            'n = ln(M/C) / ln(1+i), con n expresado en días.',
            f'n = ln({usd(m)} / {usd(c)}) / ln(1 + {fnum(i,10)}) = {fnum(dias,4)} días.',
            'Para obtener una fecha calendario exacta se necesita una fecha inicial definida.',
        ],[item(0,'Valor inicial',-c,'salida'),item(dias,'Monto final',m,'entrada')],unidad='días')

    if codigo == 'jc14':
        positivo('abono_1','abono_2','mes_1','mes_2');fecha(get('mes_2'))
        p1,p2,m1,m2=get('abono_1'),get('abono_2'),get('mes_1'),get('mes_2')
        a,j=get('anticipo_pct'),get('tasa_nominal_anual')
        if not 0<=a<100:raise HTTPException(422,'El porcentaje de anticipo debe ser menor que 100 %.')
        if m2<=m1:raise HTTPException(422,'El segundo abono debe ocurrir después del primero.')
        i=taza(j,24); n1=m1*2;n2=m2*2
        vp1=p1/(1+i)**n1;vp2=p2/(1+i)**n2
        precio=(vp1+vp2)/(1-a/100)
        anticipo=precio*a/100
        return simple_resp('Precio de contado de cinco impresoras',usd(precio),[
            'Los abonos representan el saldo financiado después del anticipo.',
            f'Tasa quincenal: i = {pct(j)} / 24 = {pct(i*100)}.',
            f'Abono 1 en fecha 0: {usd(p1)} / (1 + {fnum(i,9)})^{fnum(n1)} = {usd(vp1)}.',
            f'Abono 2 en fecha 0: {usd(p2)} / (1 + {fnum(i,9)})^{fnum(n2)} = {usd(vp2)}.',
            f'Precio × (1 − {fnum(a/100,6)}) = {usd(vp1)} + {usd(vp2)}.',
            f'Precio = ({usd(vp1)} + {usd(vp2)}) / (1 − {fnum(a/100,6)}) = {usd(precio)}.',
        ],[item(0,'Anticipo',-anticipo,'pago'),item(0,'Valor contado',precio,'focal'),item(m1,'Abono 1',-p1,'pago'),item(m2,'Abono 2',-p2,'pago')],secundarios=[{'etiqueta':'Anticipo calculado','valor':usd(anticipo)},{'etiqueta':'Saldo financiado hoy','valor':usd(vp1+vp2)}])

    if codigo == 'jc15':
        positivo('precio_contado','pago_futuro')
        c,m,j=get('precio_contado'),get('pago_futuro'),get('tasa_nominal_anual')
        a=get('anticipo_pct')
        if not 0<=a<100:raise HTTPException(422,'El anticipo debe ser entre 0 % y menos de 100 %.')
        saldo=c*(1-a/100)
        if m<=saldo:raise HTTPException(422,'El pago futuro debe ser mayor que el saldo pendiente.')
        i=taza(j,52)
        if i<=0:raise HTTPException(422,'La tasa debe ser positiva.')
        semanas=math.log(m/saldo)/math.log1p(i)
        fecha(semanas,'tiempo')
        return simple_resp('Tiempo hasta completar el pago',f'{fnum(semanas,4)} semanas',[
            f'Anticipo: {pct(a)} del precio {usd(c)}.',
            f'Saldo: {usd(c)} × (1 − {fnum(a/100,6)}) = {usd(saldo)}.',
            f'Tasa semanal: i = {pct(j)} / 52 = {pct(i*100)}.',
            'Tiempo en semanas: n = ln(pago/saldo) / ln(1+i).',
            f'n = ln({usd(m)} / {usd(saldo)}) / ln(1 + {fnum(i,10)}) = {fnum(semanas,4)} semanas.',
        ],[item(0,'Precio de contado',c,'focal'),item(0,'Anticipo',-c*a/100,'pago'),item(semanas,'Pago final',-m,'pago')],unidad='semanas',secundarios=[{'etiqueta':'Saldo después del anticipo','valor':usd(saldo)}])

    raise HTTPException(404,'El ejercicio solicitado no existe.')
