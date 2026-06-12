# 🚀 Guia Completo de Instalação e Setup

Bem-vindo ao **FortisApp Control**! Este guia vai te ajudar a configurar o projeto **passo a passo**.

---

## 📋 Pré-requisitos

Antes de começar, você precisa ter instalado:

### **1. Node.js (obrigatório)**
- Acesse: https://nodejs.org/
- Baixe a versão **LTS (18.x ou superior)**
- Instale e verifique:
```bash
node --version
npm --version
```

### **2. Git (obrigatório)**
- Acesse: https://git-scm.com/
- Instale e verifique:
```bash
git --version
```

### **3. PostgreSQL (obrigatório para backend)**
- Acesse: https://www.postgresql.org/download/
- Instale e anote suas credenciais (usuário, senha, porta)

### **4. Visual Studio Code (recomendado)**
- Acesse: https://code.visualstudio.com/
- Ferramenta de desenvolvimento mais fácil para iniciantes

### **5. Git Desktop (opcional, para iniciantes)**
- Acesse: https://desktop.github.com/
- Interface visual do Git (mais fácil que linha de comando)

---

## 🔧 Instalação Passo a Passo

### **Passo 1: Clonar o Repositório**

Abra o terminal/prompt de comando e execute:

```bash
# Navegue para a pasta onde quer guardar o projeto
cd Desktop

# Clone o repositório
git clone https://github.com/FlavioFortis/fortisapp-control.git

# Entre na pasta do projeto
cd fortisapp-control
```

---

### **Passo 2: Instalar Dependências do Backend**

```bash
# Entre na pasta backend
cd backend

# Instale as dependências
npm install

# Copie o arquivo de exemplo
cp .env.example .env

# Edite o arquivo .env com seus dados
# (abra em editor de texto e preencha os campos)
```

**Arquivo `.env` que você precisa criar:**
```env
# Banco de dados
DATABASE_URL=postgresql://seu_usuario:sua_senha@localhost:5432/fortisapp_db
DB_HOST=localhost
DB_PORT=5432
DB_USER=seu_usuario_postgres
DB_PASSWORD=sua_senha_postgres
DB_NAME=fortisapp_db

# Aplicação
NODE_ENV=development
PORT=5000
JWT_SECRET=sua_chave_secreta_super_complexa_aqui_123456

# WhatsApp (deixe em branco por enquanto)
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_PHONE_NUMBER=

# Pix (deixe em branco por enquanto)
MERCADOPAGO_ACCESS_TOKEN=

# Google Maps (deixe em branco por enquanto)
GOOGLE_MAPS_API_KEY=

# Firebase (deixe em branco por enquanto)
FIREBASE_API_KEY=
FIREBASE_PROJECT_ID=
```

**Testar o backend:**
```bash
npm run dev
```

Se tudo estiver OK, você verá:
```
✓ Servidor rodando na porta 5000
✓ Banco de dados conectado
```

Pressione `Ctrl + C` para parar.

---

### **Passo 3: Instalar Dependências do Frontend Web**

Em **outro terminal** (abra um novo), execute:

```bash
# Volte para a raiz do projeto
cd ..

# Entre na pasta web
cd web

# Instale as dependências
npm install

# Inicie o servidor web
npm run dev
```

Você verá algo como:
```
✓ Local: http://localhost:5173/
```

Abra esse link no navegador. Se tudo estiver OK, verá a página inicial!

---

### **Passo 4: Instalar Dependências do App Mobile**

Em **outro terminal**, execute:

```bash
# Volte para a raiz do projeto
cd ..

# Entre na pasta mobile
cd mobile

# Instale as dependências
npm install

# Inicie o Expo
expo start
```

Você verá um QR code. Escaneie com seu celular usando o app **Expo Go** para visualizar o app!

---

## 🗄️ Configurar Banco de Dados

### **Criar o banco PostgreSQL:**

```bash
# Abra o PostgreSQL
psql -U postgres

# Crie o banco
CREATE DATABASE fortisapp_db;

# Saia
\q
```

---

## ✅ Verificação Final

Se tudo estiver funcionando, você deve ver:

- ✅ **Backend**: rodando em `http://localhost:5000`
- ✅ **Web**: rodando em `http://localhost:5173`
- ✅ **Mobile**: rodando no Expo (escaneie o QR code)

---

## 🐛 Troubleshooting (Soluções de Problemas)

### **"npm: comando não encontrado"**
- Reinstale o Node.js
- Reinicie o computador

### **"Erro ao conectar ao banco de dados"**
- Verifique se PostgreSQL está rodando
- Verifique se o `DATABASE_URL` está correto no `.env`

### **"Porta 5000 já está em uso"**
```bash
# Mude a porta no .env
PORT=5001
```

### **"node_modules está muito pesado"**
- Isso é normal (100MB+)
- Nunca envie para o Git (está no .gitignore)

---

## 📚 Próximas Etapas

1. **Ler [APRENDER.md](./APRENDER.md)** - Entenda conceitos básicos
2. **Ler [ARQUITETURA.md](./ARQUITETURA.md)** - Entenda a estrutura
3. **Ler [API.md](./API.md)** - Aprenda a usar a API
4. **Ler [CONFIGURACOES.md](./CONFIGURACOES.md)** - Configure APIs externas

---

## 💡 Dicas

- Mantenha 3 terminais abertos (backend, web, mobile)
- Use o VS Code para editar código
- Consulte os comentários no código
- Não hesite em perguntar dúvidas!

---

**Sucesso! 🎉**