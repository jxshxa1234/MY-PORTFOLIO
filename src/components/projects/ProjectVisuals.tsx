import React from 'react';
import type { ProjectVisualId } from '../../data/projects';

export const ProjectVisual: React.FC<{ visualId: ProjectVisualId }> = ({
  visualId,
}) => {
  switch (visualId) {
    case 'nexus':
      return (
        <div className="relative flex h-44 w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#030712] via-[#071A34] to-[#041022] p-4">
          <svg viewBox="0 0 320 160" className="h-full w-full" aria-hidden="true">
            <defs>
              <radialGradient id="nexusGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#008CFF" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="160" cy="80" r="66" fill="url(#nexusGlow)" />
            <circle
              cx="160"
              cy="80"
              r="52"
              fill="none"
              stroke="#00C8FF"
              strokeOpacity="0.35"
              strokeDasharray="4 6"
              className="animate-orbit-slow origin-[160px_80px]"
            />
            {[
              [48, 42],
              [56, 120],
              [266, 38],
              [274, 118],
            ].map(([nx, ny], i) => (
              <g key={i}>
                <line
                  x1="160"
                  y1="80"
                  x2={nx}
                  y2={ny}
                  stroke="#00C8FF"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
                <circle cx={nx} cy={ny} r="4.5" fill="#00F0FF" />
              </g>
            ))}
            <polygon
              points="160,44 191,62 191,98 160,116 129,98 129,62"
              fill="#071426"
              stroke="#00F0FF"
              strokeWidth="2"
            />
            <text
              x="160"
              y="84"
              textAnchor="middle"
              fill="#F0F8FF"
              fontSize="11"
              fontWeight="700"
              letterSpacing="2"
            >
              NEXUS
            </text>
          </svg>
        </div>
      );

    case 'tictactoe':
      return (
        <div className="relative flex h-44 w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#030712] via-[#061830] to-[#082240] p-4">
          <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-[#00C8FF]/30 bg-[#030712]/80 p-2.5">
            {['X', 'O', 'X', '', 'X', 'O', 'O', '', 'X'].map((mark, idx) => (
              <div
                key={idx}
                className={`flex h-9 w-9 items-center justify-center rounded-md border font-orbitron text-sm font-bold ${
                  [0, 4, 8].includes(idx)
                    ? 'border-[#00F0FF] bg-[#008CFF]/25 text-[#00F0FF]'
                    : 'border-[#91A7C5]/20 bg-[#071426] text-[#91A7C5]'
                }`}
              >
                {mark}
              </div>
            ))}
          </div>
        </div>
      );

    case 'unknown':
      return (
        <div className="relative flex h-44 w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#030712] via-[#06152B] to-[#041022] p-4">
          <svg viewBox="0 0 320 160" className="h-full w-full" aria-hidden="true">
            <line x1="65" y1="80" x2="160" y2="42" stroke="#008CFF" strokeWidth="1.5" strokeOpacity="0.6" />
            <line x1="65" y1="80" x2="160" y2="118" stroke="#008CFF" strokeWidth="1.5" strokeOpacity="0.6" />
            <line x1="160" y1="42" x2="255" y2="80" stroke="#00F0FF" strokeWidth="1.5" strokeOpacity="0.7" />
            <line x1="160" y1="118" x2="255" y2="80" stroke="#00F0FF" strokeWidth="1.5" strokeOpacity="0.7" />
            <line x1="160" y1="42" x2="160" y2="118" stroke="#00C8FF" strokeWidth="1" strokeDasharray="3 4" />
            {[
              { x: 65, y: 80, label: 'ROOM' },
              { x: 160, y: 42, label: 'WS' },
              { x: 160, y: 118, label: 'TTL' },
              { x: 255, y: 80, label: 'PEER' },
            ].map((node) => (
              <g key={node.label}>
                <circle cx={node.x} cy={node.y} r="18" fill="#071426" stroke="#00C8FF" strokeWidth="1.6" />
                <text
                  x={node.x}
                  y={node.y + 3.5}
                  textAnchor="middle"
                  fill="#F0F8FF"
                  fontSize="8.5"
                  fontFamily="monospace"
                >
                  {node.label}
                </text>
              </g>
            ))}
          </svg>
        </div>
      );

    case 'paypilot':
      return (
        <div className="relative flex h-44 w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#040B18] via-[#09203E] to-[#041022] p-5">
          <div className="w-60 rounded-xl border border-[#38BDF8]/40 bg-gradient-to-br from-[#0A2540] to-[#030712] p-4 shadow-lg">
            <div className="flex items-center justify-between text-[10px] font-mono-code text-[#38BDF8]">
              <span>PAYPILOT AI</span>
              <span>CONCEPT UI</span>
            </div>
            <div className="mt-4 h-2 w-28 rounded-full bg-[#38BDF8]/30" />
            <div className="mt-2 h-2 w-40 rounded-full bg-[#91A7C5]/25" />
            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-2.5 text-[10px] font-mono-code text-[#91A7C5]">
              <span>Guided Flow</span>
              <span className="text-[#00F0FF]">Smart Assist</span>
            </div>
          </div>
        </div>
      );

    case 'voicecall':
      return (
        <div className="relative flex h-44 w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#030712] via-[#061A30] to-[#051225] p-4">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {[28, 52, 76, 44, 92, 68, 84, 48, 72, 36, 56, 30].map((h, i) => (
              <span
                key={i}
                style={{
                  height: `${h}px`,
                  animationDelay: `${i * 0.11}s`,
                }}
                className="w-2 rounded-full bg-gradient-to-t from-[#008CFF] via-[#00C8FF] to-[#00F0FF] animate-wave-bar"
              />
            ))}
          </div>
        </div>
      );

    case 'sentiment':
      return (
        <div className="relative flex h-44 w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#030712] via-[#071933] to-[#041022] px-6">
          <div className="w-full max-w-[240px]">
            <div className="flex justify-between font-mono-code text-[10px] text-[#91A7C5]">
              <span>Negative</span>
              <span>Neutral</span>
              <span className="text-[#00F0FF]">Positive</span>
            </div>
            <div className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-[#071426] p-0.5 ring-1 ring-[#00C8FF]/30">
              <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#008CFF] via-[#00C8FF] to-[#00F0FF]" />
            </div>
            <div className="mt-3 flex justify-between font-mono-code text-[10px] text-[#6F89AB]">
              <span>-1.0</span>
              <span>Polarity Spectrum</span>
              <span>+1.0</span>
            </div>
          </div>
        </div>
      );
  }
};
