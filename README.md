# V12 Mirror System - Auto Landrini Clone

Este projeto é um sistema de leilões de alta fidelidade, construído com Next.js 15+ e Tailwind CSS v4, projetado para espelhar plataformas de leilão em tempo real.

## 🚀 Tecnologias
- **Frontend**: Next.js 15 (App Router)
- **Estilização**: Tailwind CSS v4 (Design System Premium)
- **Ícones**: Lucide React
- **Backend**: Supabase (PostgreSQL + Realtime)
- **Robôs de Extração**: Playwright (Engine V12)

## 📂 Estrutura do Projeto
- `src/app`: Páginas principais (Home, Lote, Login, Cadastro, Contato)
- `src/components`: Componentes reutilizáveis de alta fidelidade
- `src/lib`: Configurações de banco de dados e utilitários
- `scripts/engine-v12.mjs`: O motor de sincronismo automatizado

## 🛠️ Configuração Inicial
1. Instale as dependências: `npm install`
2. Configure o arquivo `.env` baseado no `.env.example`
3. Execute o servidor de desenvolvimento: `npm run dev`
4. Execute o motor de sincronismo: `node scripts/engine-v12.mjs`

## 💎 Funcionalidades V12
- **Scraping HD**: Extração de imagens em alta definição e metadados completos.
- **Espelhamento em Tempo Real**: Sincronismo de lances e status de lotes.
- **Categorização Inteligente**: Detecção automática de veículos, motos, caminhões, etc.
- **Design Premium**: Interface pixel-perfect baseada nos maiores leiloeiros do Brasil.
