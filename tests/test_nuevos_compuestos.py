"""Pruebas de los 15 ejercicios de interés compuesto incorporados desde 3 archivos.
Las discrepancias materiales entre PDF y Excel se prueban explícitamente.
"""
import json
import re
import unittest
from pathlib import Path
from fastapi.testclient import TestClient
from main import app

CATALOGO = json.loads((Path(__file__).parents[1] / 'static/catalogo_nuevos.json').read_text(encoding='utf8'))
RESULTADOS = {
    'c1': '$2.388,10', 'c2': '$4.101,74', 'c3': '$3.101,21',
    'f1': '$38.443,84', 'f2': '$38.443,84', 'f3': '$80.038,94',
    't1': '$11.500,01', 't2': '$48.437,77', 't3': '$1.689,74',
    't4': '$4.159,83', 't5': '$2.421,87', 't6': '$2.326,83',
    't7': '$3.624,93', 't8': '1,6846 % mensual', 't9': '$2.770,34',
}

class TestsNuevos(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.http = TestClient(app)

    def test_15_nuevas_calculadoras_y_graficos(self):
        self.assertEqual(len(CATALOGO), 15)
        for ejercicio in CATALOGO:
            codigo = ejercicio['codigo']
            datos = {campo[0]: campo[2] for campo in ejercicio['campos']}
            with self.subTest(codigo=codigo):
                resultado = self.http.post(f'/api/nuevos/{codigo}', json=datos)
                self.assertEqual(resultado.status_code, 200, resultado.text)
                payload = resultado.json()
                self.assertIn(RESULTADOS[codigo], payload['resultado'])
                self.assertGreaterEqual(len(payload['pasos']), 3)
                self.assertGreaterEqual(len(payload['grafico']['eventos']), 2)

    def test_retiros_en_meses_2_y_6_no_dos_en_mes_6(self):
        e = next(x for x in CATALOGO if x['codigo'] == 't1')
        datos = {campo[0]: campo[2] for campo in e['campos']}
        r = self.http.post('/api/nuevos/t1', json=datos).json()
        self.assertEqual(r['resultado'], '$11.500,01')
        self.assertEqual([r['grafico']['eventos'][1]['t'], r['grafico']['eventos'][2]['t']], [2,6])
        self.assertIn('XLSX', r['nota'])

    def test_diapositiva_usa_resultado_aritmetico_comprobado(self):
        e = next(x for x in CATALOGO if x['codigo'] == 'c2')
        datos = {campo[0]: campo[2] for campo in e['campos']}
        r = self.http.post('/api/nuevos/c2', json=datos).json()
        self.assertEqual(r['resultado'], '$4.101,74')
        self.assertIn('$4.101,62', r['nota'])

    def test_proteger_fechas_incompatibles(self):
        e = next(x for x in CATALOGO if x['codigo'] == 't1')
        datos = {campo[0]: campo[2] for campo in e['campos']}
        datos['mes_retiro_2'] = 1
        self.assertEqual(self.http.post('/api/nuevos/t1', json=datos).status_code,422)

    def test_servicio_y_archivos(self):
        self.assertEqual(self.http.get('/health').json()['ejercicios'],30)
        self.assertEqual(self.http.get('/').status_code,200)
        for ruta in ('/static/catalogo_nuevos.json','/static/archivos/nuevos1.xlsx','/static/archivos/nuevos2.xlsx','/static/archivos/nuevos_ejercicios.pdf'):
            self.assertEqual(self.http.get(ruta).status_code,200)
