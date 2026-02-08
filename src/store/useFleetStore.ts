import { create } from 'zustand';
import type { Vehicle } from '../interfaces/Vehicle';
import navesJson from '../data/naves.json';

// Types for the raw JSON data
interface FleetItem {
  id: string;
  itemType: string;
  shipSlug?: string;
  defaultText?: string;
}

interface NaveItem {
  id: string;
  nome: string;
  fabricante: string;
  thumb: string;
  url: string;
}

// Simple format interface
interface SimpleFleetItem {
  nave: string;
  donos: string[];
}

interface FleetStore {
  vehicles: Vehicle[];
  filterRole: string[];
  searchQuery: string;
  isLoading: boolean;
  setSearchQuery: (query: string) => void;
  toggleRole: (role: string) => void;
  fetchFleetData: () => Promise<void>;
}

const normalize = (str: string) => str.toLowerCase().replace(/[^a-z0-9]/g, '');

const guessRole = (name: string): string => {
  const n = name.toLowerCase();
  if (n.includes('prospector') || n.includes('mole') || n.includes('vulture') || n.includes('reclaimer') || n.includes('orion') || n.includes('arrastra')) return 'Industrial';
  if (n.includes('hull') || n.includes('freelancer') || n.includes('caterpillar') || n.includes('c2') || n.includes('m2') || n.includes('a2') || n.includes('taurus') || n.includes('raft') || n.includes('zues') || n.includes('spirit') || n.includes('liberator') || n.includes('kraken') || n.includes('merchantman')) return 'Carga';
  if (n.includes('fighter') || n.includes('arrow') || n.includes('gladius') || n.includes('hornet') || n.includes('sabre') || n.includes('vanguard') || n.includes('hurricane') || n.includes('scorpius') || n.includes('ares') || n.includes('redeemer') || n.includes('hammerhead') || n.includes('polaris') || n.includes('perseus') || n.includes('nautilus') || n.includes('f7c') || n.includes('f8c') || n.includes('buccaneer') || n.includes('defender') || n.includes('eclipse') || n.includes('gladiator') || n.includes('hawk') || n.includes('kartu-al') || n.includes('lightning') || n.includes('mantis') || n.includes('mustang') || n.includes('p-52') || n.includes('p-72') || n.includes('razor') || n.includes('reliquary') || n.includes('san\'tok.yāi') || n.includes('scythe') || n.includes('shrike') || n.includes('spitfire') || n.includes('stinger') || n.includes('storm') || n.includes('talon') || n.includes('warlock')) return 'Combate';
  if (n.includes('carrack') || n.includes('aquila') || n.includes('dur') || n.includes('terrapin') || n.includes('corsair') || n.includes('400i') || n.includes('odyssey') || n.includes('600i') || n.includes('zeus es')) return 'Exploração';
  if (n.includes('cutlass') || n.includes('avenger') || n.includes('nomad') || n.includes('titan') || n.includes('syulen') || n.includes('suelen')) return 'Multifunção';
  if (n.includes('890') || n.includes('phoenix') || n.includes('constellation') || n.includes('jump') || n.includes('yacht')) return 'Luxo/Touring';
  if (n.includes('mercury') || n.includes('herald') || n.includes('msr')) return 'Data Running';
  if (n.includes('apollo') || n.includes('red') || n.includes('c8r') || n.includes('rescue') || n.includes('medivac')) return 'Médico';
  if (n.includes('starfarer')) return 'Reabastecimento';
  if (n.includes('srv') || n.includes('mpuv') || n.includes('argo')) return 'Utilitário';
  return 'Outros';
};

const findNave = (name: string, slug?: string) => {
  return (navesJson as NaveItem[]).find((n) => {
      const normalizedNaveName = normalize(n.nome);
      const normalizedInputName = normalize(name);
      
      return normalizedNaveName === normalizedInputName || 
             normalizedNaveName.includes(normalizedInputName) || 
             normalizedInputName.includes(normalizedNaveName) || 
             (slug && n.id.includes(slug.replace(/-/g, '_')));
  });
};

export const useFleetStore = create<FleetStore>((set) => ({
  vehicles: [],
  filterRole: [],
  searchQuery: '',
  isLoading: false,
  
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  toggleRole: (role) => set((state) => {
    const exists = state.filterRole.includes(role);
    return {
      filterRole: exists 
        ? state.filterRole.filter(r => r !== role)
        : [...state.filterRole, role]
    };
  }),

  fetchFleetData: async () => {
    set({ isLoading: true });
    const vehicleMap = new Map<string, Vehicle>();

    const addToMap = (vehicle: Vehicle) => {
      const key = normalize(vehicle.name);
      if (vehicleMap.has(key)) {
        const existing = vehicleMap.get(key)!;
        const allOwners = [...existing.owners, ...vehicle.owners];
        const uniqueOwners = Array.from(new Set(allOwners));
        vehicleMap.set(key, { ...existing, owners: uniqueOwners });
      } else {
        vehicleMap.set(key, vehicle);
      }
    };

    try {
      // 1. Fetch Index
      const indexRes = await fetch('/assets/frota/index.json');
      if (!indexRes.ok) throw new Error('Failed to load fleet index');
      const indexData = await indexRes.json();
      const files = indexData.files as string[];

      // 2. Fetch each file
      for (const file of files) {
        const fileRes = await fetch(`/assets/frota/${file}`);
        if (!fileRes.ok) continue;
        
        const data = await fileRes.json();
        // Determine owner from filename (remove .json)
        // If filename contains [NF], keep it, otherwise add it if needed?
        // User said: "Se a nave tiver mais de um dono, faça a unificação"
        // Let's use the filename as the owner name.
        let ownerName = file.replace(/\.json$/i, '');
        // Decode URI component just in case
        ownerName = decodeURIComponent(ownerName);
        
        // Check format
        if (data.canvasItems && Array.isArray(data.canvasItems)) {
            // Hangar XPLORer / StarJump format
            (data.canvasItems as FleetItem[])
            .filter((item) => item.itemType === 'SHIP')
            .forEach((item) => {
                const rawName = item.defaultText || 'Desconhecido';
                const slug = item.shipSlug || '';
                
                const nave = findNave(rawName, slug);
                const manufacturer = nave?.fabricante || 'Desconhecido';
                const finalName = nave ? nave.nome : rawName;
                const role = guessRole(finalName);
                
                const vehicle: Vehicle = {
                id: item.id,
                slug: slug,
                name: finalName,
                manufacturer: manufacturer,
                role: role,
                image: nave ? `/${nave.thumb}` : '/placeholder.png',
                owners: [ownerName.startsWith('[NF]') ? ownerName : `[NF] ${ownerName}`]
                };
                
                addToMap(vehicle);
            });
        } else if (Array.isArray(data)) {
            // Simple format array
             (data as SimpleFleetItem[]).forEach((item, idx) => {
                if (item.nave && item.donos) {
                    const rawName = item.nave;
                    const nave = findNave(rawName);
                    const manufacturer = nave?.fabricante || 'Desconhecido';
                    const finalName = nave ? nave.nome : rawName;
                    const role = guessRole(finalName);
                    
                    const vehicle: Vehicle = {
                        id: `${file}-${idx}`,
                        slug: nave?.id || '',
                        name: finalName,
                        manufacturer: manufacturer,
                        role: role,
                        image: nave ? `/${nave.thumb}` : '/placeholder.png',
                        owners: item.donos.map(d => d.startsWith('[NF]') ? d : `[NF] ${d}`)
                    };
                    addToMap(vehicle);
                }
             });
        }
      }

      const allVehicles = Array.from(vehicleMap.values()).sort((a, b) => {
        return a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' });
      });

      set({ vehicles: allVehicles, isLoading: false });

    } catch (error) {
      console.error('Error fetching fleet data:', error);
      set({ isLoading: false });
    }
  }
}));
