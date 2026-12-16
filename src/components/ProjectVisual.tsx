import { useState } from 'react';
import { Code2 } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
}

export function ProjectVisual({ project, className = '' }: ProjectVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.imageSrc && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#0B0E17] ${className}`}>
        <img
          src={project.imageSrc}
          alt={`Vista arquitectónica de ${project.title}`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1018] via-[#0D1018]/20 to-transparent"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0D111C] via-[#0A0D15] to-[#111726] p-6 ${className}`}
    >
      <div aria-hidden="true" className="cyber-grid-bg absolute inset-0 opacity-70" />
      <SchematicRenderer type={project.schematicType} title={project.title} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1018] via-transparent to-transparent"
      />
    </div>
  );
}

function SchematicRenderer({
  type,
  title,
}: {
  type?: ProjectItem['schematicType'];
  title: string;
}) {
  if (type === 'ecommerce-api') {
    return (
      <svg
        viewBox="0 0 360 180"
        className="relative z-10 h-full w-full max-w-[340px]"
        role="img"
        aria-label={`Diagrama de arquitectura API para ${title}`}
      >
        <rect
          x="18"
          y="24"
          width="94"
          height="42"
          rx="3"
          fill="#0F1420"
          stroke="#00F0FF"
          strokeOpacity="0.45"
        />
        <text x="65" y="49" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontFamily="JetBrains Mono">
          JWT Guard
        </text>

        <rect
          x="138"
          y="24"
          width="104"
          height="42"
          rx="3"
          fill="#0F1420"
          stroke="rgba(255,255,255,0.18)"
        />
        <text x="190" y="49" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontFamily="JetBrains Mono">
          NestJS Core
        </text>

        <rect
          x="264"
          y="24"
          width="78"
          height="42"
          rx="3"
          fill="#0F1420"
          stroke="#00F0FF"
          strokeOpacity="0.35"
        />
        <text x="303" y="49" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="JetBrains Mono">
          Swagger
        </text>

        <path d="M112 45 H138 M242 45 H264 M190 66 V104" stroke="#00F0FF" strokeOpacity="0.65" strokeWidth="1.5" />

        <rect
          x="78"
          y="104"
          width="102"
          height="46"
          rx="3"
          fill="#111726"
          stroke="rgba(255,255,255,0.2)"
        />
        <text x="129" y="131" textAnchor="middle" fill="#00F0FF" fontSize="11" fontFamily="JetBrains Mono">
          PostgreSQL
        </text>

        <rect
          x="202"
          y="104"
          width="102"
          height="46"
          rx="3"
          fill="#111726"
          stroke="rgba(255,255,255,0.2)"
        />
        <text x="253" y="131" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontFamily="JetBrains Mono">
          Cloudinary
        </text>
        <path d="M190 104 L129 104 M190 104 L253 104" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" />
      </svg>
    );
  }

  if (type === 'turnos') {
    return (
      <svg
        viewBox="0 0 360 180"
        className="relative z-10 h-full w-full max-w-[340px]"
        role="img"
        aria-label={`Matriz horaria de reservas para ${title}`}
      >
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2, 3, 4].map((col) => {
            const active = (row === 1 && col === 2) || (row === 2 && col === 3) || (row === 0 && col === 1);
            return (
              <rect
                key={`${row}-${col}`}
                x={26 + col * 64}
                y={22 + row * 34}
                width="54"
                height="24"
                rx="2"
                fill={active ? 'rgba(0, 240, 255, 0.14)' : '#0F1420'}
                stroke={active ? '#00F0FF' : 'rgba(255,255,255,0.12)'}
                strokeOpacity={active ? 0.85 : 1}
              />
            );
          })
        )}
        <text x="26" y="166" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono">
          React + Vite  →  REST API Express  →  Agenda Validada
        </text>
      </svg>
    );
  }

  if (type === 'landing-empresarial') {
    return (
      <svg
        viewBox="0 0 360 180"
        className="relative z-10 h-full w-full max-w-[340px]"
        role="img"
        aria-label={`Arquitectura de segmentos para ${title}`}
      >
        <rect x="20" y="20" width="320" height="36" rx="2" fill="#0F1420" stroke="#00F0FF" strokeOpacity="0.4" />
        <text x="180" y="42" textAnchor="middle" fill="#F1F5F9" fontSize="11" fontFamily="JetBrains Mono">
          Propuesta de Valor · Next.js App Router
        </text>
        <path d="M180 56 V78 M74 78 H286 M74 78 V96 M180 78 V96 M286 78 V96" stroke="#00F0FF" strokeOpacity="0.5" />
        {[
          { x: 24, label: 'Personas' },
          { x: 130, label: 'Empresas' },
          { x: 236, label: 'Deportistas' },
        ].map((node) => (
          <g key={node.label}>
            <rect
              x={node.x}
              y="96"
              width="100"
              height="48"
              rx="2"
              fill="#111726"
              stroke="rgba(255,255,255,0.18)"
            />
            <text
              x={node.x + 50}
              y="124"
              textAnchor="middle"
              fill="#CBD5E1"
              fontSize="11"
              fontFamily="JetBrains Mono"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (type === 'bodega') {
    return (
      <svg
        viewBox="0 0 360 180"
        className="relative z-10 h-full w-full max-w-[340px]"
        role="img"
        aria-label={`Integraciones de ${title}`}
      >
        <circle cx="80" cy="90" r="32" fill="#0F1420" stroke="#00F0FF" strokeOpacity="0.55" />
        <text x="80" y="94" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontFamily="JetBrains Mono">
          OAuth 2.0
        </text>

        <circle cx="180" cy="90" r="38" fill="#131928" stroke="#00F0FF" strokeOpacity="0.8" />
        <text x="180" y="87" textAnchor="middle" fill="#00F0FF" fontSize="11" fontFamily="JetBrains Mono">
          NestJS
        </text>
        <text x="180" y="102" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono">
          PostgreSQL
        </text>

        <circle cx="280" cy="90" r="32" fill="#0F1420" stroke="rgba(255,255,255,0.28)" />
        <text x="280" y="94" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontFamily="JetBrains Mono">
          MercadoPago
        </text>

        <line x1="112" y1="90" x2="142" y2="90" stroke="#00F0FF" strokeOpacity="0.6" strokeWidth="1.5" />
        <line x1="218" y1="90" x2="248" y2="90" stroke="#00F0FF" strokeOpacity="0.6" strokeWidth="1.5" />
      </svg>
    );
  }

  return (
    <div className="relative z-10 flex flex-col items-center gap-3 text-slate-400">
      <Code2 className="h-8 w-8 text-[#00F0FF]" />
      <span className="font-mono text-xs">{title}</span>
    </div>
  );
}
