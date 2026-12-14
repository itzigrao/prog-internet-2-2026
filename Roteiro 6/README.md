# Roteiro 6 — CRUD com MariaDB

Implementação das duas partes do roteiro de Programação para Internet 2: categorias e Vitrine Comunitária. Os arquivos da aplicação e os scripts SQL são os pacotes fornecidos nos próprios roteiros. Cada parte tem sua própria API e sua própria tela; execute uma parte por vez, pois ambas usam as portas 5000 e 5500.

## Preparar o banco no Windows

1. No painel do XAMPP, inicie **MySQL** e **Apache** e abra http://localhost/phpmyadmin/.
2. Na aba SQL do servidor, execute `sql/00-preparar-banco.sql`. Depois selecione o banco `progweb2_mariadb` e execute `sql/01-categorias.sql` e `sql/02-servicos.sql`. O primeiro script cria um usuário de exemplo para uso local; se ele já existir, `CREATE USER IF NOT EXISTS` não altera a senha existente.
3. Em cada pasta `parte-1/backend` e `parte-2/backend`, copie `.env.example` para `.env` e ajuste a senha caso tenha configurado outra no banco. No PowerShell: `Copy-Item .env.example .env`. O `.env` não deve ser enviado ao repositório.

## Executar

No PowerShell, abra um terminal na pasta `Roteiro 6` e escolha a parte desejada. Exemplo para a parte 1:

```powershell
cd parte-1/backend
python -m pip install -r requirements.txt
Copy-Item .env.example .env # apenas se o arquivo ainda não existir
python app.py
```

Mantenha esse terminal aberto. Em outro terminal, também a partir de `Roteiro 6`:

```powershell
cd parte-1/frontend
python -m http.server 5500 --bind 127.0.0.1
```

Abra http://127.0.0.1:5500 e confira a conexão em http://127.0.0.1:5000/api/status. Para a parte 2, encerre os dois servidores com Ctrl+C e repita os comandos substituindo `parte-1` por `parte-2`. Se a tela carregar código antigo, desative o cache na aba Rede das ferramentas do navegador e recarregue. Bootstrap é carregado por CDN e precisa de conexão com a internet.

## Rotas da API

| Método | Rota | Operação SQL | Resposta de sucesso |
| --- | --- | --- | --- |
| GET | `/api/status` | SELECT 1 | 200 |
| GET | `/api/categorias` ou `/api/servicos` | SELECT | 200 |
| POST | `/api/categorias` ou `/api/servicos` | INSERT | 201 |
| PUT | `/api/categorias/<id>` ou `/api/servicos/<id>` | SELECT e UPDATE | 200 |
| DELETE | `/api/categorias/<id>` ou `/api/servicos/<id>` | DELETE | 204 |

As rotas de categorias pertencem à parte 1; as de serviços, à parte 2. A API retorna 400 para JSON inválido, 415 para tipo incorreto, 422 para dados inválidos, 404 para ID ausente, 409 para conflito de integridade e 503 quando o banco está indisponível.

## Comprovação para entrega

Na parte 1, cadastre Tecnologia e Artesanato; recarregue; edite Artesanato para Artesanato local; exclua-a; tente cadastrar Tecnologia novamente; reinicie o Flask e confira que Tecnologia permanece. Confira o banco no phpMyAdmin:

```sql
SELECT id, nome FROM categorias ORDER BY id;
```

Na parte 2, cadastre Oficina Web, categoria Tecnologia, bairro Centro, preço 35.50, telefone 48999990000 e descrição Criação de páginas. Recarregue, altere o preço para 42.00 e confira o mesmo ID. Cadastre e exclua um serviço de Artesanato; cadastre outro e verifique o filtro por Tecnologia. Reinicie o Flask e confira a persistência. Com o MariaDB parado, tente salvar: o modal deve permanecer aberto, com os dados e a mensagem de erro. Reinicie o banco depois do teste.

```sql
SELECT id, nome, precoBase FROM servicos ORDER BY id DESC;
```

Para a entrega, registre capturas reais identificadas C, R, U e D de cada parte, o SELECT após reiniciar a API e, na parte 2, a falha controlada com o banco parado. Entregue também a URL do repositório. Em dupla, cada integrante deve praticar explicar a rota e o comando SQL de cada operação. Não inclua `.env` ou senhas reais.

## Resposta: SQLite e MariaDB

O SQLite armazena o banco em um arquivo acessado pela aplicação; o MariaDB funciona como um servidor de banco, acessado pelo Flask com conexão, usuário e senha. A troca exige outro conector, configuração e adaptações de SQL, mas o frontend continua usando as mesmas rotas e campos porque o contrato HTTP/JSON da API foi preservado. Trocar o backend não migra automaticamente os registros; a parte 2 inclui o script opcional `migrar_sqlite.py`, descrito no PDF.

## Desafio complementar: categorias relacionadas

Uma evolução seria cadastrar `categoria_id` em `servicos` como chave estrangeira para `categorias(id)`, migrando os nomes existentes antes de tornar o campo obrigatório. A consulta poderia usar `SELECT s.*, c.nome AS categoria FROM servicos s JOIN categorias c ON c.id = s.categoria_id`, e o formulário preencheria o seletor a partir de `GET /api/categorias`. Uma exclusão de categoria em uso deve ser recusada com `ON DELETE RESTRICT` até que os serviços sejam reclassificados ou removidos. O desafio é apenas uma proposta; as duas partes atuais seguem o modelo dos roteiros.
