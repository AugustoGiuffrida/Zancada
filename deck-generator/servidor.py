#!/usr/bin/env python3
"""
Servidor local para el pipeline de arte.

    python3 servidor.py        sirve deck-generator/ en el puerto 8799

Sirve los archivos por GET y acepta por POST los PNG que rasteriza el
navegador: el cuerpo es JSON {"nombre": "<base64 del png>", ...} y cada uno
se guarda en assets/<nombre>.png.

Hace falta porque los SVG hay que rasterizarlos con las fuentes y el
antialiasing del navegador, y desde una página no se puede escribir en disco.
"""

import base64
import http.server
import json
import os

DIR = os.path.dirname(os.path.abspath(__file__))
ASSETS = os.path.join(DIR, 'assets')
PUERTO = 8799


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=DIR, **kw)

    def do_POST(self):
        largo = int(self.headers.get('Content-Length', 0))
        try:
            datos = json.loads(self.rfile.read(largo))
        except Exception as e:
            self.send_error(400, str(e))
            return

        guardados = []
        os.makedirs(ASSETS, exist_ok=True)
        for nombre, b64 in datos.items():
            if '/' in nombre or '\\' in nombre or not nombre:
                continue                       # nada de rutas raras
            destino = os.path.join(ASSETS, nombre + '.png')
            with open(destino, 'wb') as f:
                f.write(base64.b64decode(b64))
            guardados.append(f'{nombre}.png ({os.path.getsize(destino)} bytes)')

        cuerpo = json.dumps({'guardados': guardados}).encode()
        self.send_response(200)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Content-Length', str(len(cuerpo)))
        self.end_headers()
        self.wfile.write(cuerpo)
        for g in guardados:
            print('  guardado', g)

    def log_message(self, *a):
        pass                                    # sin ruido de GET


if __name__ == '__main__':
    print(f'sirviendo {DIR} en http://127.0.0.1:{PUERTO}')
    http.server.HTTPServer(('127.0.0.1', PUERTO), Handler).serve_forever()
