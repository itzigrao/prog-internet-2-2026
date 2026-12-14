import os, sys, subprocess, signal, time
from flask import Flask, jsonify, request
from flask_cors import CORS

# def liberar_porta(porta=5000):
#     """Encerra instâncias anteriores do Python na mesma porta."""
#     if os.environ.get("WERKZEUG_RUN_MAIN") == "true":
#         return
#     meu_pid, meu_pai = os.getpid(), os.getppid()
#     try:
#         if sys.platform == "win32":
#             cmd = f"netstat -ano | findstr :{porta}"
#             saida = subprocess.check_output(cmd, shell=True, text=True)
#             for linha in saida.strip().split("\n"):
#                 partes = linha.split()
#                 if len(partes) >= 5 and "LISTENING" in partes:
#                     pid = int(partes[-1])
#                     if pid not in (meu_pid, meu_pai, 0):
#                         subprocess.run(f"taskkill /F /PID {pid}",
#                             shell=True, capture_output=True)
#         else:
#             cmd = ["lsof", "-ti", f":{porta}"]
#             res = subprocess.run(cmd, capture_output=True, text=True)
#             for pid_str in res.stdout.strip().split():
#                 pid = int(pid_str)
#                 if pid not in (meu_pid, meu_pai):
#                     cmd_ps = ["ps", "-p", str(pid), "-o", "comm="]
#                     proc = subprocess.run(cmd_ps, capture_output=True,
#                     text=True)
#                 if "python" in proc.stdout.lower():
#                     os.kill(pid, signal.SIGTERM)
#                     time.sleep(0.5)
#     except Exception:
#         pass

app = Flask(__name__)
CORS(app)

serviços_cadastrados = []

@app.route('/api/cadastrar', methods=['POST'])
def cadastrar_servico():
    dados = request.get_json()

    if not dados or 'nome' not in dados or 'preco' not in dados:
        return {
            "erro": "Campo obrigatórios ausentes"
        }, 400

    novo_id = len(serviços_cadastrados) + 1

    registro = {
        "id": novo_id,
        "nome": str(dados['nome']).strip(),
        "preco": float(dados['preco'])
    }


    serviços_cadastrados.append(registro)
    print(f"[API FLASK] Novo serviço cadastrado: {registro}")

    return {
        "mensagem": "Serviço cadastrado com sucesso",
        "registro": registro,
        "total": len(serviços_cadastrados)
    }, 201

if __name__ == "__main__":
    app.run(port=5000, debug=True)

