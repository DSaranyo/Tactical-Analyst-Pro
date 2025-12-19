
import React from 'react';
import { AnalysisOutput } from '../types';

interface PitchViewProps {
  report: AnalysisOutput | null;
}

const PitchView: React.FC<PitchViewProps> = ({ report }) => {
  if (!report) return null;

  // Simple coordinate mapping for common positions in 4-3-3 roughly
  const getCoordinates = (pos: string, index: number) => {
    const positions: Record<string, { top: string, left: string }> = {
      'GK': { top: '85%', left: '50%' },
      'RB': { top: '65%', left: '85%' },
      'CB': { top: '70%', left: '65%' },
      'CB2': { top: '70%', left: '35%' },
      'LB': { top: '65%', left: '15%' },
      'CDM': { top: '50%', left: '50%' },
      'CM': { top: '40%', left: '70%' },
      'CM2': { top: '40%', left: '30%' },
      'RW': { top: '15%', left: '85%' },
      'ST': { top: '10%', left: '50%' },
      'LW': { top: '15%', left: '15%' },
      'CAM': { top: '30%', left: '50%' },
    };

    // Handling duplicate positions like CB or CM
    let key = pos;
    if (pos === 'CB' || pos === 'CM') {
        const others = report.startingXI.slice(0, index).filter(p => p.position === pos);
        if (others.length > 0) key = `${pos}${others.length + 1}`;
    }

    return positions[key] || { top: '50%', left: '50%' };
  };

  return (
    <div className="relative w-full aspect-[2/3] md:aspect-[3/4] pitch-gradient rounded-xl border-4 border-green-800 overflow-hidden shadow-2xl">
      {/* Pitch markings */}
      <div className="absolute inset-0 border-2 border-white/20 m-4 pointer-events-none"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-24 border-b-2 border-x-2 border-white/20"></div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-24 border-t-2 border-x-2 border-white/20"></div>
      <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/20 -translate-y-1/2"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-2 border-white/20 rounded-full"></div>

      {/* Players */}
      {report.startingXI.map((player, idx) => {
        const coords = getCoordinates(player.position, idx);
        return (
          <div
            key={idx}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center transition-all duration-700"
            style={{ top: coords.top, left: coords.left }}
          >
            <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center border-2 border-white shadow-lg ${report.captain === player.name ? 'barca-gradient' : 'bg-blue-900'}`}>
              <span className="text-white text-[10px] md:text-xs font-bold">{player.position}</span>
            </div>
            <div className="bg-black/70 px-2 py-0.5 rounded mt-1 whitespace-nowrap">
              <span className="text-white text-[10px] md:text-xs font-semibold">{player.name}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default PitchView;
