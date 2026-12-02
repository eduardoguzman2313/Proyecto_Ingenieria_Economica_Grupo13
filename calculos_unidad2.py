"""Unidad 2: anualidades, gradientes y equivalencia de tasas.

Solo el gradiente aritmético es un ejercicio numérico original del PDF lc2.
Los demás son prácticas didácticas nuevas, etiquetadas en el catálogo.
"""
import math
from fastapi import HTTPException
from calculos_compuestos import fnum, usd, pct, item, resp

CODIGOS = {'a1', 'a2', 'a3', 'a4', 'g1', 'g2', 'te1'}


def resolver(codigo: str, datos: dict[str, float]):
    if codigo not in CODIGOS:
        raise HTTPException(status_code=404, detail='No existe esa calculadora de la Unidad 2.')
    if not isinstance(datos, dict):
        raise HTTPException(422, 'Envía un objeto con los datos del ejercicio.')
    requeridos = {
        'a1': {'renta','tasa_periodica','periodos'},
        'a2': {'renta','tasa_periodica','periodos'},
        'a3': {'renta','tasa_periodica','periodos'},
        'a4': {'renta','tasa_periodica','periodos'},
        'g1': {'primer_pago','incremento','tasa_periodica','periodos'},
        'g2': {'primer_pago','crecimiento','tasa_periodica','periodos'},
        'te1': {'tasa_nominal','capitalizaciones'},
    }[codigo]
    if set(datos) != requeridos:
        raise HTTPException(422, 'Los campos deben ser exactamente los del ejercicio: ' + ', '.join(sorted(requeridos)))
    for clave, valor in datos.items():
        if isinstance(valor, bool) or not isinstance(valor, (int, float)) or not math.isfinite(valor):
            raise HTTPException(422, f'{clave}: introduce un número válido.')
        if abs(valor) > 1_000_000_000:
            raise HTTPException(422, f'{clave}: valor fuera de rango.')
    d={k:float(v) for k,v in datos.items()}
    if codigo == 'te1':
        j, m = d['tasa_nominal']/100, d['capitalizaciones']
        if not 0 <= j <= 10 or not 1 <= m <= 365 or not m.is_integer():
            raise HTTPException(422, 'Usa una tasa nominal de 0 a 1000 % y una cantidad entera de 1 a 365 capitalizaciones.')
        ip=j/m; tea=(1+ip)**int(m)-1
        return resp('Tasa efectiva anual equivalente',pct(100*tea)+' anual',[
            'La tasa nominal anual convertible m veces se transforma en tasa por período: i = j / m.',
            f'i = {fnum(j,6)} / {int(m)} = {fnum(ip,8)}, equivalente a {pct(100*ip)} por período.',
            'Tasa efectiva anual: TEA = (1 + j/m)^m − 1.',
            f'TEA = (1 + {fnum(ip,8)})^{int(m)} − 1 = {pct(100*tea)} anual.'
        ],[item(0,'Inicio',-1000,'salida'),item(int(m),'Monto equivalente',1000*(1+tea),'entrada')],
        secundarios=[{'etiqueta':'Tasa efectiva por período','valor':pct(100*ip)}], unidad='capitalizaciones')

    n=d['periodos']; i=d['tasa_periodica']/100
    if not n.is_integer() or not 1<=n<=120:
        raise HTTPException(422, 'El número de períodos debe ser entero, entre 1 y 120.')
    if not 0<=i<=10:
        raise HTTPException(422, 'La tasa periódica debe estar entre 0 y 1000 %.')
    n=int(n)
    pagos=[]
    if codigo.startswith('a'):
        r=d['renta']
        if not 0<r<=1e8:
            raise HTTPException(422,'La renta debe ser positiva.')
        anticipada=codigo in {'a3','a4'}
        pagos=[(t if anticipada else t+1,r) for t in range(n)]
        vp = sum(r/(1+i)**t for t,_ in pagos)
        vf = sum(r*(1+i)**(n-t) for t,_ in pagos)
        linea=[item(t, f'Renta {k}',-r,'pago') for k,(t,_) in enumerate(pagos,1)]
        # Los pagos no cambian; para más de 24 períodos la gráfica muestra ejemplos distribuidos
        if len(linea)>24:
            linea=[e for k,e in enumerate(linea) if k<3 or k>=n-3 or k%(max(1,n//15))==0]
        result_pv=codigo in {'a1','a3'}
        principal=vp if result_pv else vf
        nombre='anticipada' if anticipada else 'ordinaria (vencida)'
        formula=('C = R × [1 − (1+i)^(-n)] / i' if result_pv else 'M = R × [(1+i)^n − 1] / i')
        if anticipada: formula += ' × (1+i)'
        if i==0: formula='Sin intereses (i=0): monto = valor presente = R × n'
        titulo=('Valor presente' if result_pv else 'Monto futuro')+' de anualidad '+nombre
        pasos=[
            f'Los pagos se hacen al {"inicio" if anticipada else "final"} de cada período: n = {n}, renta = {usd(r)}.',
            f'Tasa por período: i = {pct(d["tasa_periodica"])} = {fnum(i,8)} en decimal.',
            'Fórmula: '+formula+'.',
            f'Valor presente: suma de cada renta descontada = {usd(vp)}.',
            f'Monto al final del período {n}: suma de cada renta capitalizada = {usd(vf)}.',
            f'Resultado buscado: {usd(principal)}.'
        ]
        linea.insert(0,item(0,'Fecha focal VP',0,'focal'))
        linea.append(item(n,'Fecha focal VF',0,'focal'))
        return resp(titulo,usd(principal),pasos,linea,
                    nota='Práctica didáctica creada a partir de las fórmulas de lc1.pdf; no es uno de los dos ejercicios de Excel asignados al Grupo 13.',
                    secundarios=[{'etiqueta':'Valor presente','valor':usd(vp)}, {'etiqueta':'Valor futuro','valor':usd(vf)}],unidad='períodos')

    a1=d['primer_pago']
    if not 0<a1<=1e8:
        raise HTTPException(422,'El primer pago debe ser positivo.')
    if codigo=='g1':
        g=d['incremento']
        pagos=[a1+g*(t-1) for t in range(1,n+1)]
        if min(pagos)<=0:
            raise HTTPException(422,'El incremento no debe producir pagos nulos ni negativos.')
        regla=f'Aₜ = {usd(a1)} + (t−1) × {usd(g)}'
        titulo='Gradiente aritmético: mantenimiento creciente o decreciente'
        nota='Ejercicio del PDF lc2, páginas 9 y 10. En la página 10 se muestra una fórmula geométrica junto a un ejemplo aritmético; aquí se usa correctamente la regla aritmética de la página 6.'
    else:
        g=d['crecimiento']/100
        if not -1<g<=10:
            raise HTTPException(422,'El crecimiento debe ser mayor que −100 % y no superar el 1000 %.')
        pagos=[a1*(1+g)**(t-1) for t in range(1,n+1)]
        regla=f'Aₜ = {usd(a1)} × (1 + {fnum(g,6)})^(t−1)'
        titulo='Gradiente geométrico: pagos que varían porcentualmente'
        nota='Práctica didáctica basada en la secuencia de lc2.pdf, página 7; la tasa financiera es un dato de práctica, no un enunciado oficial.'
    vp=sum(p/(1+i)**t for t,p in enumerate(pagos,1))
    vf=sum(p*(1+i)**(n-t) for t,p in enumerate(pagos,1))
    linea=[item(0,'Valor presente',0,'focal')]
    for t,p in enumerate(pagos,1):
        if n<=24 or t<=3 or t>n-3 or t%max(1,n//15)==0:
            linea.append(item(t,f'Pago año {t}',-p,'pago'))
    linea.append(item(n,'Valor futuro',0,'focal'))
    pasos=[
        'Serie de pagos periódicos: '+regla+'.',
        'Tasa de interés periódica: '+pct(d['tasa_periodica'])+'.',
        'Valor presente = suma desde t=1 hasta n de [pago_t / (1+i)^t].',
        f'VP = {usd(vp)}.',
        'Valor futuro al final del último período = suma de [pago_t × (1+i)^(n−t)].',
        f'VF = {usd(vf)}.'
    ]
    tabla=[{'concepto':f'Pago {t}', 'dato':usd(p), 'resultado':usd(p/(1+i)**t)} for t,p in enumerate(pagos,1)]
    resultado=resp(titulo,usd(vp),pasos,linea,nota=nota,
                    secundarios=[{'etiqueta':'Valor futuro al final','valor':usd(vf)}],unidad='años')
    resultado['tabla']=tabla
    resultado['tabla_encabezados']=['Período','Pago','Valor presente']
    return resultado
