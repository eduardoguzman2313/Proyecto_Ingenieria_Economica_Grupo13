"""Cotejo de los once ejercicios de JC4 y sus diagramas con las respuestas del Excel."""
import json
from pathlib import Path
import pytest
from fastapi.testclient import TestClient
from main import app

ROOT=Path(__file__).resolve().parents[1]
CATALOGO=json.loads((ROOT/'static/catalogo_jc4.json').read_text(encoding='utf-8'))
ORIGINALES=json.loads((ROOT/'static/soluciones_originales.json').read_text(encoding='utf-8'))['ejercicios']
VALORES={
    'jc5':12013.874757417385,
    'jc6':50486.12378089122,
    'jc7':6.195476598931664,
    'jc8':18.650269697739752,
    'jc9':36355.891606015626,
    'jc10':13.207308162648092,
    'jc11':15295.151850121949,
    'jc12':34.951552992574086,
    'jc13':247.45480677023846,
    'jc14':22394.433049027815,
    'jc15':28.54607370595184,
}
client=TestClient(app)

def numero_resultado(texto):
    txt=texto.split(' ')[0].replace('$','').replace('.','').replace(',','.')
    return float(txt)

@pytest.mark.parametrize('ej',CATALOGO,ids=[x['codigo'] for x in CATALOGO])
def test_resultados_de_jc4(ej):
    datos={campo[0]:campo[2] for campo in ej['campos']}
    result=client.post('/api/jc4/'+ej['codigo'],json=datos)
    assert result.status_code==200, result.text
    out=result.json()
    assert abs(numero_resultado(out['resultado'])-VALORES[ej['codigo']]) < 0.011
    assert len(out['pasos'])>=4
    assert len(out['grafico']['eventos'])>=2
    assert out['grafico']['unidad'] in {'meses','años','días','bimestres','semanas'}
    assert str(ej['codigo']) in ORIGINALES

@pytest.mark.parametrize('ej',CATALOGO,ids=[x['codigo'] for x in CATALOGO])
def test_recalculo_jc4(ej):
    datos={campo[0]:campo[2] for campo in ej['campos']}
    clave=next((k for k in datos if k in {'capital','monto_futuro','precio_contado','abono_1','anticipo','factor_crecimiento','tasa_nominal_anual'}),None)
    assert clave
    datos[clave]=datos[clave]*1.01
    r=client.post('/api/jc4/'+ej['codigo'],json=datos)
    assert r.status_code==200, r.text
    assert r.json()['resultado']!=ej['original']

@pytest.mark.parametrize('ej',CATALOGO,ids=[x['codigo'] for x in CATALOGO])
def test_campos_obligatorios(ej):
    datos={campo[0]:campo[2] for campo in ej['campos']}
    datos.pop(next(iter(datos)))
    assert client.post('/api/jc4/'+ej['codigo'],json=datos).status_code==422

def test_total_y_catalogos():
    assert client.get('/health').json()['ejercicios']==41
    assert sum(len(json.loads((ROOT/f'static/{name}.json').read_text(encoding='utf-8'))) for name in ['catalogo_nuevos','catalogo_unidad2','catalogo_jc4']) + 8 == 41
    assert len(ORIGINALES)==41
    assert client.get('/static/catalogo_jc4.json').status_code==200

@pytest.mark.parametrize('code', ['jc5','jc14'])
def test_fechas_invalidas_o_ceros(code):
    e=next(e for e in CATALOGO if e['codigo']==code)
    datos={campo[0]:campo[2] for campo in e['campos']}
    if code=='jc5':datos['meses']=0
    if code=='jc14':datos['anticipo_pct']=100
    assert client.post('/api/jc4/'+code,json=datos).status_code==422
