
import React, { useState, useCallback } from 'react';
import { Player, MatchContext, AnalysisOutput } from './types';
import { DEFAULT_SQUAD, INITIAL_MATCH_CONTEXT, FORMATIONS } from './constants';
import { generateTacticalReport } from './services/gemini';
import PitchView from './components/PitchView';

const App: React.FC = () => {
  const [squad, setSquad] = useState<Player[]>(DEFAULT_SQUAD);
  const [context, setContext] = useState<MatchContext>(INITIAL_MATCH_CONTEXT);
  const [report, setReport] = useState<AnalysisOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSquadChange = (id: string, field: keyof Player, value: any) => {
    setSquad(prev => prev.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const handleContextChange = (field: keyof MatchContext, value: any) => {
    setContext(prev => ({ ...prev, [field]: value }));
  };

  const analyzeTactics = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await generateTacticalReport(squad, context);
      setReport(data);
    } catch (err: any) {
      console.error(err);
      setError("Failed to generate report. Please check your API configuration.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-7xl mx-auto">
      <header className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 barca-gradient rounded-full flex items-center justify-center shadow-lg border-2 border-yellow-500">
            <span className="text-white font-bold text-2xl">FCB</span>
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Tactical Analyst Pro</h1>
            <p className="text-slate-400 font-medium">Head Analyst Dashboard | Ciutat Esportiva Joan Gamper</p>
          </div>
        </div>
        <button
          onClick={analyzeTactics}
          disabled={isLoading}
          className={`px-8 py-3 rounded-full font-bold uppercase tracking-widest transition-all ${isLoading ? 'bg-slate-700 cursor-not-allowed' : 'barca-gradient hover:scale-105 active:scale-95 shadow-xl border-2 border-yellow-500/50'}`}
        >
          {isLoading ? 'Processing Tactical Data...' : 'Generate Match Report'}
        </button>
      </header>

      {error && (
        <div className="bg-red-900/50 border border-red-500 text-red-100 p-4 rounded-lg mb-8">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Squad & Context Inputs */}
        <div className="lg:col-span-2 space-y-8">
          {/* Match Context Card */}
          <section className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-sm">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="w-2 h-6 barca-gradient rounded-full"></span>
              Match Context
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Opponent</label>
                <input
                  type="text"
                  value={context.opponentName}
                  onChange={(e) => handleContextChange('opponentName', e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Formation</label>
                <select
                  value={context.preferredFormation}
                  onChange={(e) => handleContextChange('preferredFormation', e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 outline-none"
                >
                  {FORMATIONS.map(f => <option key={f} value={f}>{f}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Tactical Style</label>
                <input
                  type="text"
                  value={context.tacticalStyle}
                  onChange={(e) => handleContextChange('tacticalStyle', e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Strength (1-5)</label>
                <input
                  type="range" min="1" max="5"
                  value={context.opponentStrength}
                  onChange={(e) => handleContextChange('opponentStrength', parseInt(e.target.value))}
                  className="w-full accent-red-600"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Importance (1-5)</label>
                <input
                  type="range" min="1" max="5"
                  value={context.matchImportance}
                  onChange={(e) => handleContextChange('matchImportance', parseInt(e.target.value))}
                  className="w-full accent-blue-600"
                />
              </div>
            </div>
          </section>

          {/* Squad Management Card */}
          <section className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-sm overflow-hidden">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="w-2 h-6 barca-gradient rounded-full"></span>
              Matchday Squad (15 Players)
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-800 text-xs font-bold text-slate-500 uppercase">
                    <th className="pb-4 px-2">Player</th>
                    <th className="pb-4 px-2">Pos</th>
                    <th className="pb-4 px-2">Suitability</th>
                    <th className="pb-4 px-2">Form</th>
                    <th className="pb-4 px-2">Fitness</th>
                    <th className="pb-4 px-2 text-center">Avail</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {squad.map((player) => (
                    <tr key={player.id} className="group hover:bg-slate-800/50 transition-colors">
                      <td className="py-3 px-2 font-medium">{player.name}</td>
                      <td className="py-3 px-2 text-slate-400 text-sm font-mono">{player.position}</td>
                      <td className="py-3 px-2">
                        <input
                          type="number" min="0" max="10"
                          value={player.tacticalSuitability}
                          onChange={(e) => handleSquadChange(player.id, 'tacticalSuitability', parseInt(e.target.value))}
                          className="w-12 bg-slate-800 rounded border border-slate-700 px-1 py-0.5"
                        />
                      </td>
                      <td className="py-3 px-2">
                        <input
                          type="number" min="0" max="10"
                          value={player.currentForm}
                          onChange={(e) => handleSquadChange(player.id, 'currentForm', parseInt(e.target.value))}
                          className="w-12 bg-slate-800 rounded border border-slate-700 px-1 py-0.5"
                        />
                      </td>
                      <td className="py-3 px-2">
                        <div className="flex items-center gap-2">
                           <input
                            type="number" min="0" max="100"
                            value={player.fitness}
                            onChange={(e) => handleSquadChange(player.id, 'fitness', parseInt(e.target.value))}
                            className="w-16 bg-slate-800 rounded border border-slate-700 px-1 py-0.5"
                          />
                          <span className="text-xs text-slate-500">%</span>
                        </div>
                      </td>
                      <td className="py-3 px-2 text-center">
                        <input
                          type="checkbox"
                          checked={player.availability}
                          onChange={(e) => handleSquadChange(player.id, 'availability', e.target.checked)}
                          className="w-4 h-4 rounded border-slate-700 text-blue-600 focus:ring-blue-500"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Right Column: Tactical Output */}
        <div className="space-y-8">
          <section className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-sm h-fit">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="w-2 h-6 barca-gradient rounded-full"></span>
              Tactical Visualization
            </h2>
            {report ? (
              <PitchView report={report} />
            ) : (
              <div className="aspect-[2/3] md:aspect-[3/4] rounded-xl border-2 border-dashed border-slate-700 flex flex-col items-center justify-center text-slate-500 p-8 text-center">
                <div className="w-16 h-16 mb-4 text-slate-600">
                   <svg fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71L12 2z"/></svg>
                </div>
                <p>Awaiting tactical input data for match report generation...</p>
              </div>
            )}
          </section>

          {report && (
            <section className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-sm animate-in fade-in slide-in-from-bottom-4 duration-700">
               <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <span className="w-2 h-6 barca-gradient rounded-full"></span>
                Official Match Report
              </h2>
              
              <div className="space-y-6 text-sm text-slate-300">
                <div>
                  <h3 className="text-yellow-500 font-bold uppercase tracking-tighter mb-1">Formation</h3>
                  <p className="text-lg font-bold text-white">{report.formationUsed}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-yellow-500 font-bold uppercase tracking-tighter mb-1">Captain</h3>
                    <p className="font-semibold text-white">{report.captain}</p>
                  </div>
                  <div>
                    <h3 className="text-yellow-500 font-bold uppercase tracking-tighter mb-1">Bench Roles</h3>
                    <ul className="list-disc list-inside text-xs">
                      {report.bench.map((b, i) => <li key={i}>{b.name} ({b.role})</li>)}
                    </ul>
                  </div>
                </div>

                <div>
                   <h3 className="text-yellow-500 font-bold uppercase tracking-tighter mb-1">Captain Justification</h3>
                   <p className="italic">"{report.captainJustification}"</p>
                </div>

                <div>
                  <h3 className="text-yellow-500 font-bold uppercase tracking-tighter mb-1">Tactical Explanation</h3>
                  <p className="leading-relaxed">{report.tacticalExplanation}</p>
                </div>

                <div>
                  <h3 className="text-yellow-500 font-bold uppercase tracking-tighter mb-1">Key Strengths</h3>
                  <ul className="grid grid-cols-1 gap-1">
                    {report.keyStrengths.map((s, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-3 bg-red-950/30 border border-red-900/50 rounded-lg">
                  <h3 className="text-red-400 font-bold uppercase tracking-tighter mb-1">Tactical Risk</h3>
                  <p className="text-red-100">{report.tacticalRisk}</p>
                </div>
              </div>
            </section>
          )}
        </div>
      </div>

      <footer className="mt-12 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
        <p>&copy; 2024 FC Barcelona Tactical Analysis Unit. Classified Information.</p>
      </footer>
    </div>
  );
};

export default App;
