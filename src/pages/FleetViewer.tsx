import { FilterBar } from '../components/FilterBar';
import { VehicleCard } from '../components/VehicleCard';
import { useFleetStore } from '../store/useFleetStore';
import { motion } from 'framer-motion';
import { useMemo, useEffect } from 'react';
import { RefreshCw } from 'lucide-react';

export const FleetViewer = () => {
  const { vehicles, filterRole, searchQuery, fetchFleetData, isLoading } = useFleetStore();

  useEffect(() => {
    fetchFleetData();
  }, [fetchFleetData]);

  const filteredVehicles = useMemo(() => {
    return vehicles.filter(v => {
      const matchRole = filterRole.length === 0 || filterRole.includes(v.role);
      const matchSearch = v.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          v.manufacturer.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          v.owners.some(owner => owner.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchRole && matchSearch;
    });
  }, [vehicles, filterRole, searchQuery]);

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12 pb-8 border-b border-slate-800/60 flex flex-col md:flex-row items-center md:items-center justify-between gap-8 relative">
          {/* Decorative background glow */}
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-1/3 h-32 bg-blue-500/10 blur-[100px] -z-10 pointer-events-none"></div>

          <div className="space-y-2 text-center md:text-left relative z-10">
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white uppercase drop-shadow-sm">
              NOVA <span className="text-blue-500">FRONTEIRA</span>
            </h1>
            <div className="flex items-center justify-center md:justify-start gap-4 text-slate-400">
              <div className="h-0.5 w-12 bg-blue-500/50 rounded-full hidden md:block"></div>
              <p className="text-sm md:text-base font-medium tracking-[0.2em] uppercase text-slate-400">
                Visualização Tática <span className="text-blue-500/50 mx-2">//</span> Gerenciamento de Ativos
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button 
              onClick={() => fetchFleetData()}
              disabled={isLoading}
              className="p-3 text-slate-400 hover:text-blue-400 hover:bg-slate-900/50 rounded-full transition-all border border-transparent hover:border-slate-800 group/btn"
              title="Atualizar dados da frota"
            >
              <RefreshCw className={`w-6 h-6 ${isLoading ? 'animate-spin text-blue-500' : 'group-hover/btn:rotate-180 transition-transform duration-500'}`} />
            </button>

            <div className="relative group">
              <div className="absolute inset-0 bg-blue-500/20 blur-2xl rounded-full opacity-75 group-hover:opacity-100 transition-opacity duration-500"></div>
              <img 
                src="/assets/logo.png" 
                alt="Nova Fronteira" 
                className="w-28 h-28 md:w-36 md:h-36 object-contain relative z-10 drop-shadow-2xl transform group-hover:scale-105 transition-transform duration-500 ease-out" 
              />
            </div>
          </div>
        </header>

        <FilterBar />

        {isLoading && vehicles.length === 0 ? (
           <div className="text-center py-20">
             <RefreshCw className="w-12 h-12 text-blue-500 animate-spin mx-auto mb-4" />
             <p className="text-slate-400 text-xl">Carregando dados da frota...</p>
           </div>
        ) : filteredVehicles.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-slate-500 text-xl">Nenhuma nave encontrada com os filtros atuais.</p>
          </div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filteredVehicles.map((vehicle) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                key={vehicle.id}
              >
                <VehicleCard vehicle={vehicle} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};
