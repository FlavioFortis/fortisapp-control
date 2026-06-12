# 🏋️ FortisApp Control

**Sistema Completo de Controle de Alunos - Academia Fortis Club**

Um aplicativo web e mobile totalmente integrado para gerenciamento de alunos, mensalidades, presença com geolocalização e notificações automáticas via WhatsApp e Pix.

---

## 📋 Índice

- [Visão Geral](#visão-geral)
- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Instalação](#instalação)
- [Documentação](#documentação)

---

## 🎯 Visão Geral

**FortisApp Control** é uma solução completa para Academia Fortis Club que permite:

- ✅ Gestão total de alunos (Musculação, Jiujitsu, Muay Thai)
- ✅ Controle de mensalidades com avisos automáticos
- ✅ Presença por geolocalização (GPS)
- ✅ Notificações via WhatsApp
- ✅ Pagamentos Pix integrados
- ✅ Dashboard administrativo
- ✅ App mobile responsivo

---

## ✨ Funcionalidades

### **Backend (API)**
- [x] Autenticação segura (Academia + Alunos)
- [x] CRUD completo de alunos
- [x] Gestão de mensalidades
- [x] Controle de presença com GPS
- [x] Integração WhatsApp Business
- [x] Integração Pix (Mercado Pago)
- [x] Notificações automáticas
- [x] Relatórios e estatísticas

### **Frontend Web (Dashboard)**
- [x] Interface administrativo
- [x] Gráficos e estatísticas
- [x] Gestão de alunos
- [x] Controle de mensalidades
- [x] Relatórios detalhados
- [x] Responsivo para tablets

### **App Mobile (Alunos)**
- [x] Cadastro com WhatsApp
- [x] Check-in por geolocalização
- [x] Visualizar mensalidade
- [x] Receber notificações
- [x] Histórico de presença
- [x] Pagar Pix

---

## 🛠️ Tecnologias

### **Backend**
- Node.js 18+
- Express.js
- PostgreSQL
- JWT (autenticação)
- Twilio (WhatsApp API)
- Mercado Pago SDK (Pix)
- Google Maps API (geolocalização)
- Firebase (notificações em tempo real)

### **Frontend Web**
- React 18+
- TypeScript
- Tailwind CSS
- React Router
- Axios
- Chart.js (gráficos)
- Vite (build tool)

### **App Mobile**
- React Native
- Expo
- Redux (gerenciamento estado)
- Axios
- React Navigation
- Expo Location (GPS)
- React Native Maps

### **DevOps**
- GitHub Actions (CI/CD)
- Vercel (Deploy web)
- Railway/Render (Deploy backend)
- Firebase Hosting (Deploy mobile)

---

## 📁 Estrutura do Projeto

```
fortisapp-control/
│
├── backend/                          # API REST Node.js
│   ├── src/
│   │   ├── config/                   # Configurações (DB, Auth)
│   │   ├── controllers/              # Lógica de negócio
│   │   ├── models/                   # Modelos de dados
│   │   ├── routes/                   # Rotas da API
│   │   ├── middleware/               # Middlewares
│   │   ├── services/                 # Serviços externos (WhatsApp, Pix)
│   │   ├── utils/                    # Funções auxiliares
│   │   └── app.js                    # Configuração principal
│   ├── .env.example                  # Variáveis de ambiente
│   ├── package.json
│   ├── Dockerfile
│   └── README.md
│
├── web/                              # Dashboard React
│   ├── src/
│   │   ├── components/               # Componentes reutilizáveis
│   │   ├── pages/                    # Páginas da aplicação
│   │   ├── services/                 # Chamadas API
│   │   ├── store/                    # Estado global (Redux)
│   │   ├── styles/                   # Tailwind CSS
│   │   ├── utils/                    # Funções auxiliares
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   └── README.md
│
├── mobile/                           # App React Native (Expo)
│   ├── app/
│   │   ├── screens/                  # Telas do app
│   │   ├── components/               # Componentes
│   │   ├── services/                 # Serviços (API, GPS, etc)
│   │   ├── navigation/               # Navegação
│   │   ├── store/                    # Estado Redux
│   │   ├── App.js
│   │   └── app.json
│   ├── package.json
│   └── README.md
│
├── docs/                             # Documentação
│   ├── API.md                        # Documentação da API
│   ├── SETUP.md                      # Guia de instalação
│   ├── CONFIGURACOES.md              # Chaves de API
│   ├── ARQUITETURA.md                # Arquitetura geral
│   └── APRENDER.md                   # Guia para aprender
│
├── .github/
│   └── workflows/                    # GitHub Actions
│       ├── backend-test.yml
│       ├── web-deploy.yml
│       └── mobile-build.yml
│
└── README.md                         # Este arquivo
```

---

## 🚀 Instalação Rápida

### **Pré-requisitos**
- Node.js 18+
- npm ou yarn
- Git
- PostgreSQL
- Chaves de API (WhatsApp, Pix, Google Maps)

### **1. Clonar repositório**
```bash
git clone https://github.com/FlavioFortis/fortisapp-control.git
cd fortisapp-control
```

### **2. Instalar dependências Backend**
```bash
cd backend
npm install
cp .env.example .env
# Editar .env com suas configurações
npm run dev
```

### **3. Instalar dependências Web**
```bash
cd ../web
npm install
npm run dev
```

### **4. Instalar dependências Mobile**
```bash
cd ../mobile
npm install
expo start
```

---

## 📚 Documentação

Consulte os arquivos na pasta `docs/`:

- **[API.md](./docs/API.md)** - Documentação completa da API
- **[SETUP.md](./docs/SETUP.md)** - Guia passo a passo de instalação
- **[CONFIGURACOES.md](./docs/CONFIGURACOES.md)** - Como configurar APIs externas
- **[ARQUITETURA.md](./docs/ARQUITETURA.md)** - Entenda a arquitetura
- **[APRENDER.md](./docs/APRENDER.md)** - Guia para aprender programação

---

## 📧 Informações da Academia

**Academia Fortis Club**
- 📍 Walter Barreto na Costa, 64 - Brodowski-SP - CEP: 14340-011
- 📧 Email: academiafortisclub@gmail.com
- 📱 WhatsApp: (16) 99149-7352

---

## 🔐 Variáveis de Ambiente

```env
# Backend
DATABASE_URL=postgresql://user:password@localhost:5432/fortisapp
JWT_SECRET=sua_chave_secreta_aqui
PORT=5000

# WhatsApp
TWILIO_ACCOUNT_SID=seu_sid
TWILIO_AUTH_TOKEN=seu_token
TWILIO_PHONE_NUMBER=+551699149735

# Pix (Mercado Pago)
MERCADOPAGO_ACCESS_TOKEN=seu_token

# Google Maps
GOOGLE_MAPS_API_KEY=sua_chave

# Firebase
FIREBASE_API_KEY=sua_chave
FIREBASE_PROJECT_ID=seu_projeto
```

---

## 📞 Suporte

Para dúvidas ou problemas:
- 📧 academiafortisclub@gmail.com
- 📱 (16) 99149-7352

---

## 📄 Licença

Este projeto é de propriedade exclusiva da Academia Fortis Club.

---

**Desenvolvido com ❤️ para Academia Fortis Club**

*Última atualização: 2026-06-12*