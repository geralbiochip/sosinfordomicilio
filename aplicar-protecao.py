#!/usr/bin/env python3
"""Liga a protecao de conteudo a todas as paginas HTML do site.
Uso (na pasta do repositorio): python aplicar-protecao.py
Para testar sem alterar: python aplicar-protecao.py --simular
Para desfazer: python aplicar-protecao.py --remover
"""
import os, re, sys

SALTAR_DIRS = {".git", "node_modules", "assets"}
LINK = '<link href="{p}assets/protecao-conteudo.css" rel="stylesheet"/>'
SCRIPT = '<script defer src="{p}assets/protecao-conteudo.js"></script>'
PADRAO = re.compile(r'<link href="[^"]*assets/protecao-conteudo\.css" rel="stylesheet"/>|<script defer src="[^"]*assets/protecao-conteudo\.js"></script>')

def main():
    simular = "--simular" in sys.argv
    remover = "--remover" in sys.argv
    raiz = os.getcwd()
    if not os.path.isdir(os.path.join(raiz, "assets")):
        print("Erro: corre este script na pasta do repositorio (a que tem a pasta assets).")
        sys.exit(1)
    alterados = ja = saltados = 0
    for pasta, dirs, ficheiros in os.walk(raiz):
        dirs[:] = [d for d in dirs if d not in SALTAR_DIRS]
        for nome in ficheiros:
            if not nome.lower().endswith(".html"):
                continue
            caminho = os.path.join(pasta, nome)
            rel = os.path.relpath(caminho, raiz)
            if nome.lower().startswith("google"):
                saltados += 1
                continue
            with open(caminho, "r", encoding="utf-8", newline="") as f:
                txt = f.read()
            if "</head>" not in txt:
                saltados += 1
                continue
            if remover:
                novo = PADRAO.sub("", txt)
            else:
                if "protecao-conteudo" in txt:
                    ja += 1
                    continue
                prefixo = "../" * rel.count(os.sep)
                bloco = LINK.format(p=prefixo) + SCRIPT.format(p=prefixo)
                novo = txt.replace("</head>", bloco + "</head>", 1)
            if novo != txt:
                alterados += 1
                print(("[simular] " if simular else "") + rel)
                if not simular:
                    with open(caminho, "w", encoding="utf-8", newline="") as f:
                        f.write(novo)
    print("Paginas alteradas: %d | ja tinham: %d | ignoradas: %d" % (alterados, ja, saltados))

main()
