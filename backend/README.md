# 🔧 Backend - FortisApp Control API

API REST construída com **Node.js + Express + PostgreSQL**

---

## 📋 Índice

- [Visão Geral](#visão-geral)
- [Instalação](#instalação)
- [Como Rodar](#como-rodar)
- [Estrutura](#estrutura)
- [Endpoints](#endpoints)

---

## 🎯 Visão Geral

O backend é responsável por:
- ✅ Autenticação e autorização
- ✅ Gestão de alunos
- ✅ Controle de mensalidades
- ✅ Registrar presença
- ✅ Enviar notificações (WhatsApp)
- ✅ Processar pagamentos (Pix)
- ✅ Integração com APIs externas

---

## 🚀 Instalação

```bash
# 1. Entre na pasta backend
cd backend

# 2. Instale as dependências
npm install

# 3. Crie o arquivo .env
cp .env.example .env

# 4. Configure o .env com suas credenciais
# (abra em um editor de texto)
```

---

## ▶️ Como Rodar

### **Desenvolvimento (com auto-reload)**
```bash
npm run dev
```

### **Produção**
```bash
npm start
```

---

## 📁 Estrutura

```
backend/
├── src/
│   ├── config/           # Configurações
│   │   ├── database.js   # Conexão PostgreSQL
│   │   └── firebase.js   # Configuração Firebase
│   │
│   ├── controllers/      # Lógica de negócio
│   │   ├── alunoController.js
│   │   ├── mensalidadeController.js
│   │   ├── presencaController.js
│   │   └── authController.js
│   │
│   ├── models/          # Definição de dados
│   │   ├── Aluno.js
│   │   ├── Mensalidade.js
│   │   └── Presenca.js
│   │
│   ├── routes/          # URLs da API
│   │   ├── alunos.js
│   │   ├── mensalidades.js
│   │   ├── presenca.js
│   │   └── auth.js
│   │
│   ├── middleware/      # Middleware
│   │   ├── auth.js      # Verificar token JWT
│   │   └── validacao.js # Validar dados
│   │
│   ├── services/        # Serviços externos
│   │   ├── whatsappService.js
│   │   ├── pixService.js
│   │   ├── geolocationService.js
│   │   └── emailService.js
│   │
│   ├── utils/           # Funções auxiliares
│   │   ├── jwt.js
│   │   ├── hash.js
│   │   └── validators.js
│   │
│   ├── app.js           # Aplicação principal
│   └── database.sql     # Script SQL
│
├── .env.example         # Variáveis de exemplo
├── package.json
└── README.md
```

---

## 🔌 Endpoints da API

### **Autenticação**

```bash
# Login
POST /api/auth/login
{
  "email": "admin@academia.com",
  "senha": "123456"
}

# Logout
POST /api/auth/logout
Authorization: Bearer {token}

# Registrar
POST /api/auth/register
{
  "nome": "João",
  "email": "joao@email.com",
  "senha": "123456",
  "tipo": "aluno" // ou "admin"
}
```

### **Alunos**

```bash
# Listar todos os alunos
GET /api/alunos
Authorization: Bearer {token}

# Buscar aluno por ID
GET /api/alunos/:id
Authorization: Bearer {token}

# Criar novo aluno
POST /api/alunos
Authorization: Bearer {token}
{
  "nome": "João Silva",
  "email": "joao@email.com",
  "telefone": "16999999999",
  "modalidade": "Musculação",
  "status": "Ativo"
}

# Atualizar aluno
PUT /api/alunos/:id
Authorization: Bearer {token}
{
  "nome": "João Silva Updated",
  "status": "Inativo"
}

# Deletar aluno
DELETE /api/alunos/:id
Authorization: Bearer {token}
```

### **Mensalidades**

```bash
# Listar mensalidades
GET /api/mensalidades
Authorization: Bearer {token}

# Buscar mensalidades de um aluno
GET /api/mensalidades/aluno/:alunoId
Authorization: Bearer {token}

# Criar mensalidade
POST /api/mensalidades
Authorization: Bearer {token}
{
  "alunoId": 1,
  "valor": 150.00,
  "dataVencimento": "2026-07-12",
  "status": "Pendente"
}

# Marcar como paga
PUT /api/mensalidades/:id/pagar
Authorization: Bearer {token}
{
  "metodoPagamento": "Pix"
}
```

### **Presença**

```bash
# Registrar presença
POST /api/presenca/checkin
Authorization: Bearer {token}
{
  "alunoId": 1,
  "latitude": -21.1234,
  "longitude": -47.5678
}

# Listar presença do aluno
GET /api/presenca/aluno/:alunoId
Authorization: Bearer {token}

# Relatório de presença
GET /api/presenca/relatorio?data=2026-06-12
Authorization: Bearer {token}
```

---

## 🔐 Autenticação JWT

Todos os endpoints (exceto login e register) requerem um token JWT.

**Como usar:**
```bash
# 1. Login para obter token
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@academia.com","senha":"123456"}'

# Resposta:
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "usuario": { ... }
}

# 2. Usar token nas requisições
curl http://localhost:5000/api/alunos \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."
```

---

## 🗄️ Banco de Dados

### **Criar banco PostgreSQL:**

```bash
# Abra o PostgreSQL
psql -U postgres

# Crie o banco
CREATE DATABASE fortisapp_db;

# Saia
\q
```

### **Criar tabelas:**

```bash
# Execute o script SQL
psql -U postgres -d fortisapp_db -f src/database.sql
```

---

## 🧪 Testar a API

### **Com cURL:**
```bash
# Teste simples
curl http://localhost:5000/health

# Com dados JSON
curl -X POST http://localhost:5000/api/alunos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {seu_token}" \
  -d '{"nome":"João","email":"joao@email.com"}'
```

### **Com Postman:**
1. Abra [Postman](https://www.postman.com/downloads/)
2. Importe: `docs/postman-collection.json`
3. Configure o token na aba "Authorization"
4. Teste os endpoints

---

## 🐛 Troubleshooting

### **"Erro: ECONNREFUSED"**
- Certifique-se de que PostgreSQL está rodando

### **"Erro: Token inválido"**
- Verifique se o token está no header `Authorization: Bearer {token}`

### **"Erro: Porta em uso"**
- Mude a porta no `.env`: `PORT=5001`

---

## 📚 Próximas Funcionalidades

- [ ] Sistema de pagamento Pix completo
- [ ] Notificações push
- [ ] Relatórios em PDF
- [ ] Integração WhatsApp completa
- [ ] Sistema de pontos/recompensas

---

## 📞 Suporte

Dúvidas? Consulte:
- [SETUP.md](../docs/SETUP.md) - Instalação
- [API.md](../docs/API.md) - Endpoints completos
- [APRENDER.md](../docs/APRENDER.md) - Conceitos

---

**Desenvolvido com ❤️ para Academia Fortis Club**