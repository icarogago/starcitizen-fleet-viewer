# Nova Fronteira Fleet Viewer

**Visualização Tática e Gerenciamento de Ativos**

Este projeto é uma aplicação web moderna desenvolvida para visualizar e gerenciar a frota da organização **Nova Fronteira** no universo de Star Citizen. Ele consolida dados de múltiplas fontes para apresentar uma visão unificada, tática e esteticamente agradável dos ativos da organização e de seus membros.

![Nova Fronteira Logo](public/assets/logo.png)

## 🚀 Funcionalidades

*   **Visualização de Frota Unificada**: Combina naves pessoais e da organização em uma interface única.
*   **Carregamento Dinâmico**: Lê arquivos de frota diretamente de uma pasta pública, sem necessidade de recompilação.
*   **Filtragem Inteligente**: Filtre naves por função (Combate, Industrial, Carga, Exploração, etc.).
*   **Busca Avançada**: Pesquise naves por nome, fabricante ou dono (jogador).
*   **Agrupamento de Ativos**: Naves idênticas são agrupadas automaticamente, listando todos os seus proprietários.
*   **Sanitização de Dados**: Sistema robusto que limpa e padroniza dados de entrada, garantindo consistência.

## 🛠️ Tech Stack

*   **Core**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
*   **Linguagem**: [TypeScript](https://www.typescriptlang.org/)
*   **Estilização**: [Tailwind CSS](https://tailwindcss.com/)
*   **Gerenciamento de Estado**: [Zustand](https://github.com/pmndrs/zustand)

## 📂 Gerenciamento de Dados

O sistema carrega dados automaticamente da pasta:
`c:\Users\Naite\Desktop\starcitizen-fleet-viewer\public\assets\frota`

### Como Adicionar Naves

1.  Coloque os arquivos `.json` com os dados das naves na pasta acima.
    *   O nome do arquivo será usado como nome do proprietário (ex: `Naitte.json` -> Dono: `[NF] Naitte`).
2.  O sistema suporta arquivos exportados do **StarJump FleetViewer** ou JSONs manuais simples.
3.  Para atualizar a lista de arquivos reconhecidos pelo sistema, você pode rodar o script de indexação ou simplesmente usar o botão de atualizar na interface (que relê os dados disponíveis).

Se você adicionou arquivos e eles não aparecerem, execute o comando de atualização de índice:

```bash
npm run update-fleet
```

Ou clique no **botão de atualizar** (ícone de setas circulares) na barra superior da aplicação.

## ⚡ Como Executar

### Pré-requisitos
*   Node.js (v18+)

### Instalação e Execução

1.  Instale as dependências:
    ```bash
    npm install
    ```

2.  Inicie o servidor de desenvolvimento:
    ```bash
    npm run dev
    ```

3.  Acesse `http://localhost:5173`.

## 📚 Documentação
Para detalhes técnicos mais profundos sobre a arquitetura e fluxo de dados, consulte [docs/DOCUMENTATION.md](docs/DOCUMENTATION.md).

---

Desenvolvido para **Nova Fronteira**. *Per aspera ad astra.*
