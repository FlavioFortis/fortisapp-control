/**
 * FortisApp Control - Backend API
 * 
 * Este é o arquivo principal da aplicação.
 * Aqui configuramos o Express e iniciamos o servidor.
 */

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';

// Carregar variáveis de ambiente do arquivo .env
dotenv.config();

// Criar aplicação Express
const app = express();

// ==========================================
// MIDDLEWARE DE SEGURANÇA
// ==========================================

// Helmet ajuda a proteger a app contra várias vulnerabilidades
app.use(helmet());

// CORS permite que o frontend acesse a API
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:19000'], // URLs permitidas
  credentials: true
}));

// ==========================================
// MIDDLEWARE DE ANÁLISE DE DADOS
// ==========================================

// Permitir JSON no corpo das requisições
app.use(express.json());

// Permitir dados codificados em URL
app.use(express.urlencoded({ extended: true }));

// ==========================================
// ROTAS
// ==========================================

// Rota de teste (verificar se servidor está rodando)
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Servidor FortisApp Control está rodando!',
    timestamp: new Date().toISOString()
  });
});

// Rota raiz
app.get('/', (req, res) => {
  res.json({
    nome: 'FortisApp Control API',
    versao: '1.0.0',
    academia: 'Academia Fortis Club',
    endpoints: {
      health: 'GET /health',
      documentacao: '/docs',
      alunos: '/api/alunos',
      mensalidades: '/api/mensalidades',
      presenca: '/api/presenca'
    }
  });
});

// ==========================================
// TRATAMENTO DE ERRO 404
// ==========================================

app.use((req, res) => {
  res.status(404).json({
    erro: 'Rota não encontrada',
    metodo: req.method,
    caminho: req.path
  });
});

// ==========================================
// TRATAMENTO DE ERROS GLOBAL
// ==========================================

app.use((err, req, res, next) => {
  console.error('❌ Erro:', err);
  
  res.status(err.status || 500).json({
    erro: err.message || 'Erro interno do servidor',
    detalhes: process.env.NODE_ENV === 'development' ? err : undefined
  });
});

// ==========================================
// INICIAR SERVIDOR
// ==========================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`
  🚀 Servidor FortisApp Control iniciado!
  ✓ Rodando em http://localhost:${PORT}
  ✓ Ambiente: ${process.env.NODE_ENV || 'development'}
  ✓ Testando: http://localhost:${PORT}/health
  `);
});

// Exportar app para testes
export default app;
