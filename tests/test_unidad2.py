"""Verifica la nueva unidad y la conservación de los 23 ejercicios originales."""
import json
import math
from pathlib import Path

import pytest
from fastapi.testclient import TestClient
from main import app

BASE = Path(__file__).resolve().parent.parent
client = TestClient(app)

@pytest.mark.parametrize('code,valor,esperado', [
    ('g1','resultado','$5.163,15'),
    ('g2','resultado','$3.395,86'),
    ('a1','resultado','$2.813,77'),
    ('a2','resultado','$3.170,63'),
    ('a3','resultado','$2.841,91'),
    ('a4','resultado','$3.202,33'),
    ('te1','resultado','19,4052 % anual'),
])
def test_nuevos_calculos(code, valor, esperado):
    cat=json.loads((BASE/'static/catalogo_unidad2.json').read_text(encoding='utf8'))
    e=next(e for e in cat if e['codigo']==code)
    body={field[0]:field[2] for field in e['campos']}
    response=client.post(f'/api/unidad2/{code}', json=body)
    assert response.status_code==200, response.text
    assert response.json()[valor]==esperado
    assert len(response.json()['grafico']['eventos'])>=2
    assert response.json()['pasos']


def test_gradiente_valor_futuro_original():
    d={'primer_pago':1000,'incremento':200,'tasa_periodica':10,'periodos':5}
    salida=client.post('/api/unidad2/g1',json=d).json()
    assert salida['secundarios'][0]['valor']=='$8.315,30'
    assert len(salida['tabla'])==5


def test_a_cero_interes():
    r=client.post('/api/unidad2/a3',json={'renta':100,'tasa_periodica':0,'periodos':5})
    assert r.status_code==200 and r.json()['resultado']=='$500,00'


def test_decreciente_rechaza_pagos_negativos():
    r=client.post('/api/unidad2/g1',json={'primer_pago':100,'incremento':-200,'tasa_periodica':8,'periodos':5})
    assert r.status_code==422


def test_api_inexistente():
    r=client.post('/api/unidad2/otro',json={})
    assert r.status_code==404


def test_catalogos_y_pdfs():
    assert client.get('/health').json()['ejercicios']==41
    assert len(json.loads(client.get('/static/catalogo_unidad2.json').text))==7
    assert len(json.loads(client.get('/static/catalogo_nuevos.json').text))==15
    for archivo in ['lc1_anualidades.pdf','lc2_gradientes.pdf']:
        assert client.get('/static/archivos/'+archivo).status_code==200
    html=client.get('/').text
    for id_ in ['nav-simple','nav-compuesto','nav-anualidades','nav-gradientes','tipos-gradientes','tasas-equivalentes-compuestas']:
        assert id_ in html
