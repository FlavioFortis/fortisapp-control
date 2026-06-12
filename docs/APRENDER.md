# 📚 Guia para Aprender Programação

Você mencionou ter **pouca experiência com programação**. Este guia vai te ajudar a entender o código do **FortisApp Control**!

---

## 🎓 Conceitos Básicos

### **1. O que é Programação?**

Programação é dar instruções ao computador. Como uma receita de bolo:
```
1. Pegue 2 xícaras de farinha
2. Adicione 3 ovos
3. Misture bem
4. Asse por 30 minutos
```

Em programação:
```javascript
const ingredientes = ['farinha', 'ovos', 'açúcar'];
function fazerBolo() {
  console.log("Misturando ingredientes...");
  console.log("Assando...");
}
fazerBolo();
```

---

## 💻 Linguagens Usadas no FortisApp

### **1. JavaScript / Node.js (Backend)**

**O que é?** A linguagem que roda no servidor

**Exemplo simples:**
```javascript
// Isto é um comentário - o computador ignora

// Criar uma variável (caixa que guarda informação)
const nome = "Flavio";
const idade = 30;

// Função (bloco de código reutilizável)
function saudar(nome) {
  console.log("Olá " + nome);  // console.log = imprimir na tela
  return "Bem-vindo!";
}

// Chamar a função
saudar("Flavio");  // Output: Olá Flavio
```

**Conceitos importantes:**
- `const` = variável que não muda
- `let` = variável que pode mudar
- `function` = bloco de código reutilizável
- `return` = devolver um resultado

---

### **2. React (Frontend Web)**

**O que é?** Biblioteca para criar interfaces interativas

**Exemplo:**
```javascript
// Componente React simples
function BotaoLogin() {
  const [clicado, setClicado] = React.useState(false);
  
  return (
    <div>
      <button onClick={() => setClicado(true)}>
        Clique aqui
      </button>
      {clicado && <p>Você clicou!</p>}
    </div>
  );
}
```

**Conceitos:**
- Componente = pedaço reutilizável da interface
- JSX = HTML dentro de JavaScript
- `useState` = guardar estado (informação que pode mudar)

---

### **3. React Native (App Mobile)**

**O que é?** React para celular (iOS e Android)

É praticamente igual a React web, mas usa componentes mobile:
```javascript
import { View, Text, Button } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Olá Academia Fortis!</Text>
      <Button title="Verificar Presença" />
    </View>
  );
}
```

---

## 🏗️ Arquitetura do FortisApp

### **Backend (Servidor)**

```
Cliente (Web/Mobile)
        ↓ HTTP Request
    Servidor (Backend)
    ├── Autenticação
    ├── Banco de Dados
    └── Lógica de Negócio
        ↓ HTTP Response
    Cliente recebe dados
```

**Exemplo de chamada:**
```javascript
// No App Mobile
const resposta = await fetch('http://localhost:5000/api/alunos');
const alunos = await resposta.json();
console.log(alunos);  // Lista de alunos do banco de dados
```

---

### **Banco de Dados (PostgreSQL)**

**O que é?** Um lugar para guardar dados estruturado

**Tabela de Alunos:**
| id | nome | email | modalidade | status |
|---|---|---|---|---|
| 1 | João | joao@email.com | Musculação | Ativo |
| 2 | Maria | maria@email.com | Jiujitsu | Inativo |

**Em SQL:**
```sql
-- Criar tabela
CREATE TABLE alunos (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(100),
  modalidade VARCHAR(50),
  status VARCHAR(20)
);

-- Inserir aluno
INSERT INTO alunos (nome, email, modalidade, status)
VALUES ('João', 'joao@email.com', 'Musculação', 'Ativo');

-- Buscar alunos
SELECT * FROM alunos WHERE status = 'Ativo';
```

---

## 📱 Fluxo do Aplicativo

### **Exemplo: Cadastro de Aluno**

```
1. MOBILE (App)
   ├─ Usuário clica em "Cadastrar"
   ├─ Preenche formulário
   └─ Clica em "Enviar"
        ↓
2. ENVIO (HTTP Request)
   ├─ App envia: { nome, email, modalidade }
   └─ Para: POST http://localhost:5000/api/alunos
        ↓
3. BACKEND (Servidor)
   ├─ Recebe dados
   ├─ Valida (verifica se está correto)
   ├─ Salva no banco de dados
   └─ Retorna sucesso
        ↓
4. RESPOSTA (HTTP Response)
   ├─ Backend envia: { id: 1, nome, email, ... }
   └─ App recebe e mostra "Cadastro bem-sucedido!"
        ↓
5. NOTIFICAÇÃO
   ├─ Backend envia SMS via WhatsApp
   └─ "Bem-vindo à Academia Fortis!"
```

---

## 🔐 Autenticação

**Como funciona o login?**

```javascript
// 1. Usuário entra com email e senha
const login = async (email, senha) => {
  const resposta = await fetch('/api/login', {
    method: 'POST',
    body: JSON.stringify({ email, senha })
  });
  
  const dados = await resposta.json();
  
  // 2. Servidor valida e retorna um TOKEN
  const token = dados.token;  // "eyJhbGciOiJIUzI1NiIs..."
  
  // 3. App guarda o token
  localStorage.setItem('token', token);
  
  // 4. Em próximas requisições, app envia o token
  const requisicao = await fetch('/api/alunos', {
    headers: {
      'Authorization': 'Bearer ' + token
    }
  });
};
```

**Analogia:** O token é como um "cartão de identidade" que prova que você está logado.

---

## 📊 Dados em Tempo Real

**O que é Firebase?**

Firebase permite que dados sejam atualizados em **tempo real** sem fazer requisições:

```javascript
// Sem Firebase (precisa atualizar manualmente)
setInterval(() => {
  const alunos = await fetch('/api/alunos');
  // Atualiza a cada 5 segundos
}, 5000);

// Com Firebase (atualiza automaticamente)
firebase.database().ref('alunos').on('value', (snapshot) => {
  const alunos = snapshot.val();
  // Atualiza INSTANTANEAMENTE quando há mudança
});
```

---

## 🗺️ Geolocalização (GPS)

**Como funciona a presença por localização?**

```javascript
// 1. App pede permissão para acessar GPS
import * as Location from 'expo-location';

const pegarLocalizacao = async () => {
  const localizacao = await Location.getCurrentPositionAsync({});
  
  // 2. Retorna latitude e longitude
  console.log(localizacao.coords);
  // { latitude: -21.1234, longitude: -47.5678 }
  
  // 3. App envia para servidor
  await fetch('/api/presenca', {
    method: 'POST',
    body: JSON.stringify({
      alunoId: 1,
      latitude: -21.1234,
      longitude: -47.5678
    })
  });
  
  // 4. Backend calcula distância
  // Se aluno está perto da academia (100m), registra presença ✓
};
```

---

## 💰 Pagamento Pix

**Como funciona?**

```javascript
// 1. Aluno clica em "Pagar Mensalidade"
// 2. App solicita ao servidor para gerar QR code Pix

const pagarMensalidade = async (alunoId, valor) => {
  const resposta = await fetch('/api/pagamento/pix', {
    method: 'POST',
    body: JSON.stringify({ alunoId, valor })
  });
  
  const dados = await resposta.json();
  
  // 3. Backend retorna QR code gerado pelo Mercado Pago
  const qrCode = dados.qr_code;
  
  // 4. App mostra o QR code
  // 5. Aluno escaneia e paga
  
  // 6. Webhook (notificação automática) avisa servidor que pagou
  // 7. Backend marca mensalidade como PAGA ✓
};
```

---

## 📲 WhatsApp Integration

**Como funciona enviar mensagens?**

```javascript
// Backend usa Twilio para enviar WhatsApp

import twilio from 'twilio';

const enviarWhatsApp = async (numero, mensagem) => {
  const client = twilio(accountSid, authToken);
  
  await client.messages.create({
    from: 'whatsapp:+5516991497352',  // Academia
    to: 'whatsapp:+55' + numero,      // Aluno
    body: mensagem                     // Mensagem
  });
};

// Exemplo
await enviarWhatsApp('16999999999', 
  'Olá João! Sua mensalidade vence em 3 dias. Pague agora: linkdopix.com'
);
```

---

## 🎯 Estrutura de Pastas Explicada

```
backend/
├── src/
│   ├── config/           👈 Configurações (banco, auth)
│   ├── controllers/      👈 Lógica principal
│   ├── models/          👈 Definição de dados
│   ├── routes/          👈 URLs da API
│   ├── services/        👈 Serviços externos (WhatsApp, Pix)
│   ├── middleware/      👈 Verificações (token, autenticação)
│   └── utils/           👈 Funções auxiliares
```

**Exemplo de fluxo:**

```
GET /api/alunos
        ↓
routes/alunos.js (URL)
        ↓
controllers/alunoController.js (Pegar dados)
        ↓
models/Aluno.js (Buscar no banco)
        ↓
Retorna lista de alunos
```

---

## 🚀 Próximos Passos

1. **Instale e rode o projeto** (veja SETUP.md)
2. **Explore os comentários no código** (todo arquivo tem explicações)
3. **Leia [ARQUITETURA.md](./ARQUITETURA.md)** - Entenda a estrutura
4. **Leia [API.md](./API.md)** - Aprenda os endpoints
5. **Modifique o código** - Comece com mudanças simples

---

## 📖 Recursos Recomendados

### **Aprenda JavaScript:**
- https://javascript.info/ (Tutorial grátis)
- https://www.codecademy.com/learn/introduction-to-javascript

### **Aprenda React:**
- https://react.dev/ (Documentação oficial)
- https://www.youtube.com/watch?v=dQw4w9WgXcQ (Tutorial no YouTube)

### **Aprenda Node.js:**
- https://nodejs.org/docs/ (Documentação oficial)
- https://www.w3schools.com/nodejs/

---

## 💬 Dúvidas Frequentes

**P: Preciso aprender C++, Python, Java primeiro?**
R: Não! JavaScript é mais fácil para começar.

**P: Quanto tempo leva para aprender?**
R: 3-6 meses para o básico, 1-2 anos para ficar profissional.

**P: Posso trabalhar em projetos reais enquanto aprendo?**
R: Sim! Esse projeto é um bom exemplo.

**P: O que é "Full Stack"?**
R: Programador que trabalha no backend E frontend.

---

**Boa sorte! 🎉 Você vai conseguir!**