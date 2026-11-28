"""15 calculadoras de interés compuesto de las diapositivas y los dos Excel UAE.

Cada función conserva la incógnita original. Las fechas son relativas a los
momentos indicados en el enunciado; el usuario solo modifica los datos.
"""
import math
from decimal import Decimal, ROUND_HALF_UP
from fastapi import HTTPException


def fnum(x, dec=4):
    s = f'{x:,.{dec}f}'
    a, _, b = s.partition('.')
    return a.replace(',', '.') + ((',' + b.rstrip('0')) if b.rstrip('0') else '')


def usd(x):
    z = Decimal(str(x)).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)
    s = f'{z:,.2f}'
    return '$' + s.replace(',', '|').replace('.', ',').replace('|', '.')


def pct(x):
    return fnum(x, 4) + ' %'


def item(x, desc, monto, clase='flujo'):
    return {'t': float(x), 'etiqueta': str(desc), 'monto': round(float(monto), 6), 'tipo': clase}


def resp(titulo, resultado, pasos, graficos, nota='', secundarios=None, unidad='meses'):
    return {'titulo': titulo, 'resultado': resultado, 'pasos': pasos, 'grafico': {
        'unidad': unidad, 'eventos': graficos,
    }, 'nota': nota, 'secundarios': secundarios or [], 'tabla': []}


def resolver(codigo: str, datos: dict):
    # Todas las entradas son numéricas; no se admite modificar el tipo de problema.
    if not isinstance(datos, dict):
        raise HTTPException(422, 'Se requieren los datos del ejercicio.')
    for k, value in datos.items():
        if isinstance(value, bool) or not isinstance(value, (int, float)) or not math.isfinite(value):
            raise HTTPException(422, f'El campo {k} debe contener un número válido.')
        if value < 0 or value > 1_000_000_000:
            raise HTTPException(422, f'El campo {k} está fuera del rango admitido.')
        if 'tasa' in k and value > 1000:
            raise HTTPException(422, f'La tasa {k} supera el rango admitido.')
        if any(s in k for s in ('meses', 'mes_', 'focal', 'dia_', 'dias', 'tiempo')) and value > 36000:
            raise HTTPException(422, f'El tiempo {k} supera el rango admitido.')

    def v(nombre):
        if nombre not in datos:
            raise HTTPException(422, f'Falta el dato: {nombre}.')
        return float(datos[nombre])

    def positivos(*nombres):
        for nombre in nombres:
            if v(nombre) <= 0:
                raise HTTPException(422, f'El campo {nombre} debe ser mayor que cero.')

    def fechas(condicion, error='Las fechas introducidas no respetan la estructura del problema.'):
        if not condicion:
            raise HTTPException(422, error)

    try:
        if codigo == 'c1':
            positivos('capital', 'meses')
            c, i, n = v('capital'), v('tasa_mensual')/100, v('meses')
            vf = c*(1+i)**n
            return resp('Valor futuro con interés compuesto', usd(vf), [
                'Fórmula: VF = VP × (1 + i)^n',
                f'VP = {usd(c)}; i = {pct(i*100)} mensual; n = {fnum(n)} meses.',
                f'VF = {usd(c)} × (1 + {fnum(i, 6)})^{fnum(n)} = {usd(vf)}.',
                f'Interés ganado = VF − VP = {usd(vf-c)}.',
            ], [item(0,'Depósito inicial',-c,'salida'),item(n,'Monto futuro',vf,'entrada')],
            secundarios=[{'etiqueta':'Interés generado','valor':usd(vf-c)}])
        if codigo == 'c2':
            positivos('monto_futuro','meses')
            vf, i, n = v('monto_futuro'), v('tasa_mensual')/100, v('meses')
            vp = vf/(1+i)**n
            return resp('Valor presente con interés compuesto', usd(vp), [
                'Fórmula: VP = VF / (1 + i)^n',
                f'VP = {usd(vf)} / (1 + {fnum(i, 6)})^{fnum(n)} = {usd(vp)}.',
                'El monto futuro se descuenta para conocer su equivalente hoy.',
            ], [item(0,'Valor presente',-vp,'salida'),item(n,'Monto futuro',vf,'entrada')],
            nota='Corrección aritmética: la diapositiva indica $4.101,62 para el ejemplo; al aplicar exactamente 5.000/(1,02)^10 resulta $4.101,74.')
        if codigo == 'c3':
            positivos('deuda_hoy','deuda_futura','pago_hoy','mes_deuda_2','mes_focal')
            a,b,p,i,m,f = v('deuda_hoy'),v('deuda_futura'),v('pago_hoy'),v('tasa_mensual')/100,v('mes_deuda_2'),v('mes_focal')
            fechas(f >= m, 'La fecha focal debe coincidir con o ser posterior al vencimiento de la segunda deuda.')
            da = a*(1+i)**f; db=b*(1+i)**(f-m); ph=p*(1+i)**f; x=da+db-ph
            return resp('Ecuación de valor · Pago X',usd(x),[
                'Fecha focal: trasladamos todas las obligaciones y pagos al mismo mes.',
                f'Deuda 1: {usd(a)} × (1+{fnum(i,6)})^{fnum(f)} = {usd(da)}.',
                f'Deuda 2: {usd(b)} × (1+{fnum(i,6)})^({fnum(f)}−{fnum(m)}) = {usd(db)}.',
                f'Pago hoy: {usd(p)} × (1+{fnum(i,6)})^{fnum(f)} = {usd(ph)}.',
                f'X = {usd(da)} + {usd(db)} − {usd(ph)} = {usd(x)}.',
            ],[item(0,'Deuda 1',a,'deuda'),item(0,'Pago hoy',-p,'pago'),item(m,'Deuda 2',b,'deuda'),item(f,'Pago X',-x,'pago')])
        if codigo in ('f1','f2'):
            positivos('deuda','mes_pago_1','mes_pago_2','mes_final','mes_focal')
            d,p1,p2 = v('deuda'),v('pago_1'),v('pago_2')
            r=v('tasa_nominal_anual')/1200
            t1,t2,tf,ff=v('mes_pago_1'),v('mes_pago_2'),v('mes_final'),v('mes_focal')
            fechas(0 < t1 <= t2 <= tf and 0 <= ff <= tf, 'Revisa las fechas: pago 1, pago 2, fecha focal y pago final.')
            debt=d*(1+r)**ff
            pay1=p1*(1+r)**(ff-t1)
            pay2=p2*(1+r)**(ff-t2)
            saldo_focal=debt-pay1-pay2
            x=saldo_focal*(1+r)**(tf-ff)
            interes=p1+p2+x-d
            return resp(f'Pago final con fecha focal en mes {fnum(ff)}',usd(x),[
                f'Tasa periódica: i = {fnum(v("tasa_nominal_anual"))}% / 12 = {pct(r*100)} mensual.',
                f'Deuda en mes {fnum(ff)}: {usd(d)} × (1+i)^{fnum(ff)} = {usd(debt)}.',
                f'Pago 1 en fecha focal: {usd(p1)} × (1+i)^({fnum(ff)}−{fnum(t1)}) = {usd(pay1)}.',
                f'Pago 2 en fecha focal: {usd(p2)} × (1+i)^({fnum(ff)}−{fnum(t2)}) = {usd(pay2)}.',
                f'Saldo focal: {usd(debt)} − {usd(pay1)} − {usd(pay2)} = {usd(saldo_focal)}.',
                f'Pago X al mes {fnum(tf)}: saldo × (1+i)^({fnum(tf)}−{fnum(ff)}) = {usd(x)}.',
                f'Interés total pagado: {usd(p1)} + {usd(p2)} + {usd(x)} − {usd(d)} = {usd(interes)}.',
            ],[item(0,'Préstamo',d,'entrada'),item(t1,'Pago 1',-p1,'pago'),item(t2,'Pago 2',-p2,'pago'),item(ff,'Fecha focal',0,'focal'),item(tf,'Pago final X',-x,'pago')], secundarios=[{'etiqueta':'Interés total','valor':usd(interes)}])
        if codigo == 'f3':
            positivos('deuda_1','deuda_2','base_dias')
            a,b,an,base,antes,despues=v('deuda_1'),v('deuda_2'),v('tasa_nominal_anual')/100,v('base_dias'),v('dias_antes'),v('dias_despues')
            r=an/base
            va=a*(1+r)**antes; vb=b/(1+r)**despues; x=va+vb
            return resp('Pago único en la fecha focal',usd(x),[
                f'Tasa efectiva diaria: {pct(an*100)} / {fnum(base)} = {pct(r*100)} diario.',
                f'Deuda 1 trasladada {fnum(antes)} días al futuro: {usd(a)} × (1+{fnum(r,8)})^{fnum(antes)} = {usd(va)}.',
                f'Deuda 2 descontada {fnum(despues)} días: {usd(b)} / (1+{fnum(r,8)})^{fnum(despues)} = {usd(vb)}.',
                f'Pago equivalente: X = {usd(va)} + {usd(vb)} = {usd(x)}.',
            ],[item(-antes,'Deuda 12 junio',a,'deuda'),item(0,'Fecha focal 5 noviembre',-x,'pago'),item(despues,'Deuda 10 diciembre',b,'deuda')],unidad='días')
        if codigo == 't1':
            positivos('deposito_inicial','mes_retiro_1','mes_retiro_2','mes_deposito_2','mes_final','quincenas_por_mes')
            c,r,qp = v('deposito_inicial'),v('tasa_quincenal')/100,v('quincenas_por_mes')
            t1,t2,td,tf = v('mes_retiro_1'),v('mes_retiro_2'),v('mes_deposito_2'),v('mes_final')
            add,final=v('deposito_2'),v('saldo_final')
            fechas(0 < t1 < t2 < td < tf,'Debe respetarse la secuencia: retiro mes 2, retiro mes 6, nuevo depósito mes 9, retiro final mes 12.')
            a=c*(1+r)**(tf*qp); b=add*(1+r)**((tf-td)*qp)
            f1=(1+r)**((tf-t1)*qp); f2=(1+r)**((tf-t2)*qp)
            x=(a+b-final)/(f1+f2)
            fechas(x >= 0, 'Los datos producen retiros negativos; revisa el saldo y depósitos.')
            return resp('Valor de cada retiro igual',usd(x),[
                'Fecha focal: mes final. Ambos retiros son iguales, pero ocurren en fechas distintas.',
                f'Depósito inicial acumulado: {usd(c)} × (1+{fnum(r,6)})^{fnum(tf*qp)} = {usd(a)}.',
                f'Depósito adicional acumulado: {usd(add)} × (1+{fnum(r,6)})^{fnum((tf-td)*qp)} = {usd(b)}.',
                f'Factor del retiro 1 (mes {fnum(t1)}): {fnum(f1,6)}; retiro 2 (mes {fnum(t2)}): {fnum(f2,6)}.',
                f'X = ({usd(a)} + {usd(b)} − {usd(final)}) / ({fnum(f1,6)} + {fnum(f2,6)}) = {usd(x)}.',
            ],[item(0,'Depósito inicial',c,'entrada'),item(t1,'Retiro 1',-x,'pago'),item(t2,'Retiro 2',-x,'pago'),item(td,'Nuevo depósito',add,'entrada'),item(tf,'Saldo final',-final,'pago')],
            nota='Se respetan las fechas del PDF: retiros iguales a los 2 y 6 meses. La hoja XLSX recibida ubicó ambos al mes 6; por ello su resultado de $11.854,20 NO corresponde al enunciado original.',
            secundarios=[{'etiqueta':'Total de ambos retiros','valor':usd(2*x)}])
        if codigo == 't2':
            positivos('deuda_cada','capitalizaciones_anuales','plazo_abonos_meses')
            deuda, m, peri=v('deuda_cada'),v('capitalizaciones_anuales'),v('plazo_abonos_meses')
            da,db,nom=v('mes_deuda_1'),v('mes_deuda_2'),v('tasa_nominal_anual')/100
            k2,k4 = v('factor_pagos_2y3'),v('factor_pago_4')
            fechas(0<=da<db and k2>0 and k4>0)
            i=nom/m; mesesPeriodo=12/m
            vp=deuda/(1+i)**(da/mesesPeriodo)+deuda/(1+i)**(db/mesesPeriodo)
            factor=1+k2/(1+i)**(peri/mesesPeriodo)+k2/(1+i)**(2*peri/mesesPeriodo)+k4/(1+i)**(3*peri/mesesPeriodo)
            x=vp/factor
            return resp('Primer abono semestral X',usd(x),[
                f'Tasa por capitalización: i = {pct(nom*100)} / {fnum(m)} = {pct(i*100)}.',
                f'Valor presente de deudas en meses {fnum(da)} y {fnum(db)}: VP = {usd(vp)}.',
                f'Factor de pagos [1, {fnum(k2)}, {fnum(k2)}, {fnum(k4)}] = {fnum(factor,6)}.',
                f'Primer abono: X = {usd(vp)} / {fnum(factor,6)} = {usd(x)}.',
                f'Abonos siguientes: {usd(k2*x)}, {usd(k2*x)} y {usd(k4*x)}.',
            ],[item(0,'Abono 1',-x,'pago'),item(da,'Deuda 1',deuda,'deuda'),item(peri,'Abono 2',-k2*x,'pago'),item(db,'Deuda 2',deuda,'deuda'),item(2*peri,'Abono 3',-k2*x,'pago'),item(3*peri,'Abono 4',-k4*x,'pago')],
            secundarios=[{'etiqueta':'Abonos 2 y 3','valor':usd(k2*x)+' cada uno'},{'etiqueta':'Abono 4','valor':usd(k4*x)}])
        if codigo == 't3':
            positivos('capital','meses')
            c,i,n=v('capital'),v('tasa_mensual')/100,v('meses')
            vf=c*(1+i)**n
            return resp('Valor futuro de la inversión',usd(vf),[
                'VF = VP × (1 + i)^n',
                f'VF = {usd(c)} × (1+{fnum(i,6)})^{fnum(n)} = {usd(vf)}.',
                f'Intereses: {usd(vf)} − {usd(c)} = {usd(vf-c)}.',
            ],[item(0,'Inversión',-c,'salida'),item(n,'Valor futuro',vf,'entrada')],
            secundarios=[{'etiqueta':'Interés','valor':usd(vf-c)}])
        if codigo == 't4':
            positivos('monto_futuro','meses')
            vf,i,n=v('monto_futuro'),v('tasa_mensual')/100,v('meses')
            vp=vf/(1+i)**n
            return resp('Valor actual de la obligación',usd(vp),[
                'VP = VF / (1 + i)^n',
                f'VP = {usd(vf)} / (1+{fnum(i,6)})^{fnum(n)} = {usd(vp)}.',
                f'Interés implícito = {usd(vf-vp)}.',
            ],[item(0,'Valor presente',vp,'entrada'),item(n,'Vencimiento',-vf,'pago')],secundarios=[{'etiqueta':'Interés implícito','valor':usd(vf-vp)}])
        if codigo == 't5':
            positivos('deuda_hoy','deuda_futura','mes_deuda_futura','mes_focal')
            a,b,p,i,m,f=v('deuda_hoy'),v('deuda_futura'),v('pago_hoy'),v('tasa_mensual')/100,v('mes_deuda_futura'),v('mes_focal')
            fechas(f>=m)
            va=a*(1+i)**f;vb=b*(1+i)**(f-m);vp=p*(1+i)**f;x=va+vb-vp
            return resp('Pago pendiente X',usd(x),[
                f'Deuda actual al mes {fnum(f)}: {usd(a)} × (1+i)^{fnum(f)} = {usd(va)}.',
                f'Deuda del mes {fnum(m)} al mes {fnum(f)}: {usd(b)} × (1+i)^({fnum(f)}−{fnum(m)}) = {usd(vb)}.',
                f'Pago inicial trasladado al mes {fnum(f)}: {usd(p)} × (1+i)^{fnum(f)} = {usd(vp)}.',
                f'X = {usd(va)} + {usd(vb)} − {usd(vp)} = {usd(x)}.',
            ],[item(0,'Deuda 1',a,'deuda'),item(0,'Pago hoy',-p,'pago'),item(m,'Deuda 2',b,'deuda'),item(f,'Pago X',-x,'pago')])
        if codigo == 't6':
            positivos('hoy','futuro','meses')
            a,b,m,i=v('hoy'),v('futuro'),v('meses'),v('tasa_ilustrativa')/100
            vf=a*(1+i)**m+b
            vp=a+b/(1+i)**m
            return resp('Valor equivalente al mes futuro',usd(vf),[
                'No se suman montos con fechas distintas sin convertirlos al mismo momento.',
                f'Para comparar al mes {fnum(m)}: {usd(a)} × (1+{fnum(i,6)})^{fnum(m)} + {usd(b)} = {usd(vf)}.',
                f'Para comparar hoy: {usd(a)} + {usd(b)} / (1+{fnum(i,6)})^{fnum(m)} = {usd(vp)}.',
                f'La suma directa {usd(a+b)} no es una valoración financieramente equivalente.',
            ],[item(0,'Dinero hoy',a,'entrada'),item(m,'Dinero futuro',b,'entrada')],
            nota='El enunciado NO proporciona una tasa. El 1 % mensual mostrado es una suposición didáctica editable, tomada del Excel; no es una tasa dada por la docente.',
            secundarios=[{'etiqueta':'Equivalente hoy','valor':usd(vp)}])
        if codigo == 't7':
            positivos('oferta_a','oferta_b','meses')
            a,b,m,i=v('oferta_a'),v('oferta_b'),v('meses'),v('tasa_mensual')/100
            vpB=b/(1+i)**m
            mejor='Oferta B' if vpB>a else 'Oferta A' if vpB<a else 'Ambas son equivalentes'
            return resp('Oferta con mayor valor hoy: '+mejor, usd(max(a,vpB)),[
                f'Oferta A hoy: {usd(a)}.',
                f'Oferta B hoy: {usd(b)} / (1+{fnum(i,6)})^{fnum(m)} = {usd(vpB)}.',
                f'Diferencia B − A = {usd(vpB-a)}; gana {mejor}.',
            ],[item(0,'Oferta A',a,'entrada'),item(m,'Oferta B',b,'entrada')],
            secundarios=[{'etiqueta':'Valor presente de B','valor':usd(vpB)},{'etiqueta':'Diferencia B − A','valor':usd(vpB-a)}])
        if codigo == 't8':
            positivos('capital_inicial','monto_final','meses')
            c,vf,m=v('capital_inicial'),v('monto_final'),v('meses')
            i=(vf/c)**(1/m)-1
            return resp('Tasa efectiva mensual',pct(i*100)+' mensual',[
                'i = (VF / VP)^(1 / n) − 1',
                f'i = ({usd(vf)} / {usd(c)})^(1/{fnum(m)}) − 1 = {pct(i*100)} mensual.',
                f'Tasa efectiva anual equivalente = (1+i)^12 − 1 = {pct(((1+i)**12-1)*100)}.',
                f'Comprobación: {usd(c)} × (1+i)^{fnum(m)} = {usd(vf)}.',
            ],[item(0,'Inversión inicial',-c,'salida'),item(m,'Monto final',vf,'entrada')],
            secundarios=[{'etiqueta':'Tasa efectiva anual','valor':pct(((1+i)**12-1)*100)}])
        if codigo == 't9':
            positivos('pago_1','pago_2','pago_3','mes_focal')
            a,b,c=v('pago_1'),v('pago_2'),v('pago_3')
            ta,tb,tf,i=v('mes_1'),v('mes_2'),v('mes_focal'),v('tasa_mensual')/100
            fechas(ta<=tb<=tf)
            va=a*(1+i)**(tf-ta); vb=b*(1+i)**(tf-tb); total=va+vb+c
            return resp('Equivalente de tres pagos al mes focal',usd(total),[
                f'Pago 1 del mes {fnum(ta)}: {usd(a)} × (1+i)^({fnum(tf)}−{fnum(ta)}) = {usd(va)}.',
                f'Pago 2 del mes {fnum(tb)}: {usd(b)} × (1+i)^({fnum(tf)}−{fnum(tb)}) = {usd(vb)}.',
                f'Pago 3 (ya en fecha focal): {usd(c)}.',
                f'Valor equivalente: {usd(va)} + {usd(vb)} + {usd(c)} = {usd(total)}.',
            ],[item(ta,'Pago 1',-a,'pago'),item(tb,'Pago 2',-b,'pago'),item(tf,'Pago 3',-c,'pago'),item(tf,'Fecha focal',0,'focal')])
        raise HTTPException(404, 'Ejercicio no disponible.')
    except OverflowError:
        raise HTTPException(422, 'Los datos generan un número demasiado grande; utiliza valores menores.')
