import React from 'react';
import { AnimationTableRow } from '../../types/academy';
import { CheckCircle2, AlertTriangle, XCircle, Info } from 'lucide-react';

interface LiveTableProps {
  title: string;
  headers: string[];
  rows: AnimationTableRow[];
}

export const LiveTable: React.FC<LiveTableProps> = ({ title, headers, rows }) => {
  return (
    <div className="rounded-xl bg-[#0A0F1F] border border-white/10 overflow-hidden">
      <div className="px-3.5 py-2.5 border-b border-white/10 flex items-center justify-between">
        <span className="text-xs font-mono font-semibold text-[#00E5FF]">{title}</span>
        <span className="text-[11px] font-mono text-slate-400 tabular-nums">{rows.length} rows</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs font-mono">
          <thead>
            <tr className="border-b border-white/10 text-slate-400">
              {headers.map((h) => (
                <th key={h} className="px-3 py-2 font-medium whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {rows.map((row, idx) => {
              const statusIcon =
                row.status === 'safe' ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#39FF14] shrink-0" />
                ) : row.status === 'danger' ? (
                  <XCircle className="w-3.5 h-3.5 text-[#FF4D6A] shrink-0" />
                ) : row.status === 'warning' ? (
                  <AlertTriangle className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                ) : row.status === 'info' ? (
                  <Info className="w-3.5 h-3.5 text-[#00E5FF] shrink-0" />
                ) : null;

              return (
                <tr
                  key={idx}
                  className={
                    row.highlight
                      ? 'bg-[#00E5FF]/10 text-white'
                      : 'text-slate-300'
                  }
                >
                  <td className="px-3 py-2 whitespace-nowrap flex items-center gap-1.5">
                    {statusIcon}
                    <span>{row.col1}</span>
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap">{row.col2}</td>
                  {row.col3 !== undefined && (
                    <td className="px-3 py-2 whitespace-nowrap text-slate-400">{row.col3}</td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
