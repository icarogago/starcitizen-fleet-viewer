import type { Vehicle } from '../interfaces/Vehicle';
import { User } from 'lucide-react';

export const VehicleCard = ({ vehicle }: { vehicle: Vehicle }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-blue-500 transition-colors group flex flex-col h-full shadow-lg hover:shadow-blue-500/10">
      <div className="relative h-48 overflow-hidden bg-slate-950">
        <img 
          src={vehicle.image} 
          alt={vehicle.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://placehold.co/600x400/1e293b/475569?text=No+Image';
          }}
        />
        <div className="absolute top-2 right-2">
            <span className="inline-block px-2 py-1 text-xs font-bold uppercase tracking-wider text-white bg-blue-600 rounded">
                {vehicle.role}
            </span>
        </div>
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <div className="mb-4">
            <h3 className="text-lg font-bold text-white mb-1 leading-tight group-hover:text-blue-400 transition-colors">
            {vehicle.name}
            </h3>
            <p className="text-sm text-blue-400 font-medium">{vehicle.manufacturer}</p>
        </div>
        
        <div className="pt-3 border-t border-slate-800">
            <div className="flex items-start gap-2 text-slate-400">
                <User size={16} className="mt-0.5 shrink-0 text-slate-500" />
                <div className="flex flex-wrap gap-1">
                    {vehicle.owners.map((owner, index) => (
                        <span key={index} className="text-sm font-medium text-slate-300">
                            {owner}{index < vehicle.owners.length - 1 ? ',' : ''}
                        </span>
                    ))}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};
