import React, { useState } from 'react';
import { X, Binary, Layers } from 'lucide-react';
import { STORY_COLORS } from '../../data/colors';

export interface HeaderLayerData {
  name: string;
  colorKey: 'ethernet' | 'ip' | 'tcp' | 'payload';
  fields: { label: string; value: string; bits: string; hex: string }[];
}

interface ZoomLensProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  layers: HeaderLayerData[];
  formulaNote?: string;
}

export const ZoomLens: React.FC<ZoomLensProps> = ({
  open,
  onClose,
  title = 'Andar se dekho — Packet Header & Bits',
  layers,
  formulaNote,
}) => {
  const [selectedField, setSelectedField] = useState<{
    layer: string;
    label: string;
    value: string;
    bits: string;
    hex: string;
  } | null>(
    layers[0]?.fields[0]
      ? { layer: layers[0].name, ...layers[0].fields[0] }
      : null
  );

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="w-full max-w-3xl rounded-2xl bg-[#11182E] border border-white/15 overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <Layers className="w-5 h-5 text-[#00E5FF]" />
            <h3 className="font-display font-semibold text-base text-white">{title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close Zoom Lens"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5 max-h-[80vh] overflow-y-auto">
          <p className="text-xs text-slate-300">
            Click any header field below to inspect its exact binary bits and hexadecimal bytes.
          </p>

          <div className="space-y-3">
            {layers.map((layer) => {
              const color = STORY_COLORS.headers[layer.colorKey];
              return (
                <div
                  key={layer.name}
                  className="rounded-xl p-3 bg-[#0A0F1F] border"
                  style={{ borderColor: `${color}55` }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono font-semibold" style={{ color }}>
                      {layer.name}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      {layer.fields.length} fields
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                    {layer.fields.map((field) => {
                      const active =
                        selectedField?.label === field.label && selectedField?.layer === layer.name;
                      return (
                        <button
                          key={field.label}
                          type="button"
                          onClick={() => setSelectedField({ layer: layer.name, ...field })}
                          className={`text-left p-2.5 rounded-lg border transition-colors cursor-pointer ${
                            active
                              ? 'bg-white/10 border-[#00E5FF]'
                              : 'bg-[#11182E] border-white/10 hover:border-white/25'
                          }`}
                        >
                          <div className="text-[11px] text-slate-400">{field.label}</div>
                          <div className="text-xs font-mono font-semibold text-white truncate mt-0.5">
                            {field.value}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {selectedField && (
            <div className="rounded-xl bg-[#0A0F1F] border border-[#00E5FF]/40 p-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#00E5FF] mb-2">
                <Binary className="w-4 h-4" />
                <span>
                  {selectedField.layer} · {selectedField.label}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
                <div className="p-2.5 rounded-lg bg-[#11182E] border border-white/10">
                  <div className="text-[11px] text-slate-400 mb-1">Binary (Bits)</div>
                  <div className="text-[#39FF14] break-all">{selectedField.bits}</div>
                </div>
                <div className="p-2.5 rounded-lg bg-[#11182E] border border-white/10">
                  <div className="text-[11px] text-slate-400 mb-1">Hexadecimal (Bytes)</div>
                  <div className="text-[#8B5CF6] break-all">{selectedField.hex}</div>
                </div>
              </div>
            </div>
          )}

          {formulaNote && (
            <div className="text-xs font-mono text-slate-300 bg-[#0A0F1F] border border-white/10 rounded-lg p-3">
              {formulaNote}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
