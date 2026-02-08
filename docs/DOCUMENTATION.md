# Documentação Técnica - Nova Fronteira Fleet Viewer

## 1. Visão Geral
O **Nova Fronteira Fleet Viewer** é uma aplicação Single Page Application (SPA) desenvolvida para visualizar e gerenciar a frota de naves da organização Nova Fronteira no jogo Star Citizen. O sistema consolida dados de múltiplos arquivos JSON, normaliza as informações e apresenta uma interface interativa para filtragem e busca.

## 2. Arquitetura do Sistema

### Stack Tecnológico
- **Frontend Framework**: React 19 + Vite
- **Linguagem**: TypeScript
- **Estilização**: Tailwind CSS v4 (com `@tailwindcss/vite`)
- **Gerenciamento de Estado**: Zustand
- **Animações**: Framer Motion
- **Ícones**: Lucide React

### Estrutura de Diretórios Principal
```
starcitizen-fleet-viewer/
├── public/
│   ├── assets/
│   │   ├── frota/          # DIRETÓRIO PRINCIPAL DE DADOS (JSONs das naves)
│   │   ├── ships/          # Imagens das naves
│   │   └── index.json      # Índice gerado automaticamente
├── src/
│   ├── components/         # Componentes React reutilizáveis (VehicleCard, FilterBar)
│   ├── data/               # Dados estáticos de referência (naves.json)
│   ├── interfaces/         # Definições de tipos TypeScript
│   ├── pages/              # Componentes de página (FleetViewer)
│   ├── store/              # Gerenciamento de estado global (useFleetStore)
│   └── utils/              # Funções utilitárias
├── scripts/                # Scripts Node.js auxiliares (update-fleet-index.js)
└── docs/                   # Documentação do projeto
```

## 3. Fluxo de Dados

O sistema utiliza uma abordagem de carregamento dinâmico de dados para permitir atualizações fáceis sem necessidade de recompilar o código.

### 3.1. Fonte de Dados
Os dados das naves residem em `public/assets/frota`. O sistema suporta dois formatos de arquivo JSON:
1.  **Formato StarJump FleetViewer**: Exportações diretas de ferramentas de visualização (estrutura `canvasItems`).
2.  **Formato Simples**: JSON manual com array de objetos `{ nave: string, donos: string[] }`.

### 3.2. Processo de Carregamento (`useFleetStore.ts`)
1.  **Fetch do Índice**: A aplicação requisita `public/assets/frota/index.json` para saber quais arquivos ler.
2.  **Leitura Assíncrona**: Itera sobre a lista de arquivos e faz o download de cada JSON individualmente.
3.  **Normalização e Sanitização**:
    - O nome do proprietário é derivado do nome do arquivo (ex: `Naitte.json` -> Dono: `[NF] Naitte`).
    - Nomes de naves são normalizados (letras minúsculas, remoção de caracteres especiais) para garantir correspondência com o banco de dados de imagens (`src/data/naves.json`).
    - Unificação: Se a mesma nave aparecer múltiplas vezes (mesmo dono ou donos diferentes), o sistema unifica em uma única entrada e lista todos os proprietários.
4.  **Atribuição de Funções (Roles)**: O sistema infere a função da nave (Combate, Industrial, etc.) baseando-se no nome, caso não esteja explícito.

## 4. Scripts e Automação

### `npm run update-fleet`
Este comando executa o script `scripts/update-fleet-index.js`.
- **Função**: Lê o diretório `public/assets/frota`, lista todos os arquivos `.json` e atualiza o arquivo `public/assets/frota/index.json`.
- **Uso**: Deve ser executado sempre que um novo arquivo JSON for adicionado ou removido da pasta de frota, embora o botão de "Atualizar" na interface possa lidar com atualizações se o índice já estiver correto ou se o navegador estiver em cache. *Nota: Para garantir que novos arquivos sejam vistos, recomenda-se rodar este script.*

## 5. Guia de Manutenção

### Adicionar Novas Naves/Membros
1.  Obtenha o arquivo JSON do membro (exportação do FleetViewer ou manual).
2.  Renomeie o arquivo para o nome do membro (ex: `NomeDoMembro.json` ou `[NF]Nome.json`).
3.  Mova o arquivo para `c:\Users\Naite\Desktop\starcitizen-fleet-viewer\public\assets\frota`.
4.  (Opcional) Execute `npm run update-fleet` para atualizar o índice imediatamente.
5.  Na aplicação, clique no botão de **Atualizar** (ícone de recarregar) no topo da página.

### Atualizar Imagens e Metadados
Os metadados das naves (imagens, fabricantes reais) estão em `src/data/naves.json`. Este arquivo atua como uma "bse de dados local" para enriquecer os JSONs de frota que contêm apenas nomes.
