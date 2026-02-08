import { Search, Filter } from 'lucide-react';
import { useFleetStore } from '../store/useFleetStore';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export const FilterBar = () => {
  const { searchQuery, setSearchQuery, filterRole, toggleRole, vehicles } = useFleetStore();
  const [isOpen, setIsOpen] = useState(false);

  // Extract unique roles
  const roles = Array.from(new Set(vehicles.map(v => v.role))).sort();

  return (
    <div className="mb-8 space-y-4">
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="text"
            placeholder="Buscar nave ou fabricante..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 text-white pl-10 pr-4 py-3 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-500"
          />
        </div>
        
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className={`flex items-center gap-2 px-4 py-3 rounded-xl border transition-all ${
            isOpen || filterRole.length > 0
              ? 'bg-blue-600 border-blue-500 text-white' 
              : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Filter size={20} />
          <span>Filtros</span>
          {filterRole.length > 0 && (
            <span className="bg-white text-blue-600 text-xs font-bold px-2 py-0.5 rounded-full ml-1">
              {filterRole.length}
            </span>
          )}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
              <div>
                <h4 className="text-sm font-bold text-slate-400 uppercase mb-3">Categorias</h4>
                <div className="flex flex-wrap gap-2">
                  {roles.map((role) => (
                    <button
                      key={role}
                      onClick={() => toggleRole(role)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors border ${
                        filterRole.includes(role)
                          ? 'bg-blue-600 border-blue-500 text-white'
                          : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
