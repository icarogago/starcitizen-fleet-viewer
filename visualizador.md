Para criar um visualizador de frota inspirado no site do Flávio Machado (que geralmente foca em frotas de jogos como *Star Citizen* ou simuladores), o foco deve ser em **performance**, **filtragem dinâmica** e um **visual moderno tipo dashboard**.

Abaixo está o planejamento detalhado para o seu projeto utilizando **Vite, TypeScript e Tailwind CSS**.

---

### 1. Estrutura de Pastas Sugerida

Uma organização modular facilita a manutenção e o escalonamento.

```text
src/
├── assets/          # Imagens e ícones
├── components/      # Componentes reutilizáveis (Card, Badge, Modal)
├── data/            # Mock de dados ou constantes (frota.json)
├── hooks/           # Lógica de filtragem e busca
├── interfaces/      # Definições de tipos TypeScript
├── layouts/         # Estrutura da página (Sidebar + Content)
├── pages/           # Visualizações principais
└── store/           # Estado global (Zustand ou Context API)

```

---

### 2. Modelagem de Dados (TypeScript)

A tipagem é essencial para garantir que cada veículo/nave tenha os mesmos atributos.

```typescript
// src/interfaces/Vehicle.ts
export type VehicleStatus = 'Ativo' | 'Manutenção' | 'Indisponível';

export interface Vehicle {
  id: string;
  name: string;
  manufacturer: string;
  role: string;          // Ex: Combate, Carga, Exploração
  status: VehicleStatus;
  image: string;
  specs: {
    speed: number;
    cargo: number;
    crew: number;
  };
}

```

---

### 3. Planejamento de Funcionalidades

#### **A. Filtros Dinâmicos**

Implemente uma barra lateral ou superior que permita filtrar por:

* **Categoria/Role:** Checkboxes para selecionar tipos de veículos.
* **Busca Textual:** Input para filtrar por nome ou fabricante.
* **Status:** Filtro rápido para ver o que está operacional.

#### **B. Grid de Visualização**

Utilize o sistema de Grid do Tailwind para tornar a frota responsiva:

* **Mobile:** 1 coluna.
* **Tablet:** 2 colunas.
* **Desktop:** 3 ou 4 colunas.

#### **C. Detalhes (Modal ou Drawer)**

Ao clicar em um veículo, abra um painel lateral (Drawer) ou Modal com os detalhes técnicos e fotos adicionais.

---

### 4. Exemplo de Componente Base (Tailwind)

Aqui está um exemplo de como seria o **VehicleCard.tsx**:

```tsx
import { Vehicle } from '../interfaces/Vehicle';

export const VehicleCard = ({ vehicle }: { vehicle: Vehicle }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-blue-500 transition-colors group">
      <img src={vehicle.image} alt={vehicle.name} className="w-full h-48 object-cover group-hover:scale-105 transition-transform" />
      <div className="p-4">
        <div className="flex justify-between items-start">
          <h3 className="text-xl font-bold text-white">{vehicle.name}</h3>
          <span className={`px-2 py-1 text-xs rounded ${vehicle.status === 'Ativo' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
            {vehicle.status}
          </span>
        </div>
        <p className="text-slate-400 text-sm mt-1">{vehicle.manufacturer} • {vehicle.role}</p>
        
        <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-slate-800 text-center">
          <div>
            <p className="text-[10px] uppercase text-slate-500 font-bold">Tripulação</p>
            <p className="text-white">{vehicle.specs.crew}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase text-slate-500 font-bold">Carga</p>
            <p className="text-white">{vehicle.specs.cargo} SCU</p>
          </div>
          <div>
            <p className="text-[10px] uppercase text-slate-500 font-bold">Velocidade</p>
            <p className="text-white">{vehicle.specs.speed} m/s</p>
          </div>
        </div>
      </div>
    </div>
  );
};

```

---

### 5. Bibliotecas Recomendadas

Para elevar o nível do visualizador:

1. **Lucide-React:** Para ícones modernos e leves.
2. **Framer Motion:** Para animações de entrada e transições suaves ao filtrar a lista.
3. **Zustand:** Para gerenciar o estado dos filtros de forma global sem "prop drilling".
4. **Shadcn/UI:** Para componentes de interface prontos (Inputs, Buttons, Dialogs) que usam Tailwind por baixo.
