import { useEffect, useRef } from 'react';
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps';
import { geoPath, geoMercator } from 'd3-geo';
import gsap from 'gsap';
import { COUNTRIES, cities, corridors } from '../../data/corridors';

const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

const PROJECTION_CONFIG = { scale: 950, center: [33, 0] };

export default function NetworkMap() {
  const routesRef = useRef(null);

  useEffect(() => {
    if (!routesRef.current) return;
    const root = routesRef.current;

    const paths = root.querySelectorAll('path[data-route-id]');
    const tweens = [];

    paths.forEach((p, idx) => {
      const len = p.getTotalLength();
      p.style.strokeDasharray  = `${len}`;
      p.style.strokeDashoffset = `${len}`;
      tweens.push(
        gsap.to(p, {
          strokeDashoffset: 0,
          duration: 3,
          ease: 'power2.inOut',
          delay: 0.4 + idx * 0.3,
        })
      );
    });

    const trucks = root.querySelectorAll('g[data-truck-for]');
    trucks.forEach((truck, idx) => {
      const corridorId = truck.getAttribute('data-truck-for');
      const path = root.querySelector(`path[data-route-id="${corridorId}"]`);
      if (!path) return;
      const len = path.getTotalLength();
      const state = { d: 0 };

      tweens.push(
        gsap.to(state, {
          d: len,
          duration: 12 + idx * 1.5,
          ease: 'none',
          repeat: -1,
          delay: 3.6 + idx * 0.3,
          onStart: () => { truck.style.visibility = 'visible'; },
          onUpdate: () => {
            const pt = path.getPointAtLength(state.d);
            truck.setAttribute('transform', `translate(${pt.x.toFixed(2)}, ${pt.y.toFixed(2)})`);
          },
        })
      );
    });

    return () => tweens.forEach(t => t.kill());
  }, []);

  const projection = geoMercator()
    .scale(PROJECTION_CONFIG.scale)
    .center(PROJECTION_CONFIG.center)
    .translate([400, 300]);

  const pathGen = geoPath(projection);

  return (
    <div className="relative w-full aspect-[4/3] md:aspect-[16/10] bg-brand-green-deep rounded-2xl overflow-hidden border border-white/10">
      <ComposableMap
        projection="geoMercator"
        projectionConfig={PROJECTION_CONFIG}
        width={800}
        height={600}
        style={{ width: '100%', height: '100%' }}
      >
        <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies.map(geo => {
              const isActive = COUNTRIES.includes(geo.id);
              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill={isActive ? '#1FA34A' : '#0A2A1F'}
                  stroke={isActive ? '#F7F4EC' : '#0A2A1F'}
                  strokeWidth={isActive ? 1.4 : 0.4}
                  style={{
                    default: { outline: 'none', strokeOpacity: isActive ? 0.7 : 1 },
                    hover:   { fill: isActive ? '#28BD58' : '#0A2A1F', outline: 'none' },
                    pressed: { outline: 'none' },
                  }}
                />
              );
            })
          }
        </Geographies>

        <g ref={routesRef}>
          {corridors.map(c => {
            const lineString = { type: 'LineString', coordinates: c.points };
            const d = pathGen(lineString);
            return (
              <path
                key={c.id}
                data-route-id={c.id}
                d={d}
                fill="none"
                stroke="#F5B800"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="6 4"
                strokeOpacity={0.85}
              />
            );
          })}

          {corridors.map(c => (
            <g key={`truck-${c.id}`} data-truck-for={c.id} style={{ visibility: 'hidden' }}>
              <circle r={7} fill="#F5B800" fillOpacity={0.22} />
              <circle r={4.2} fill="#F5B800" fillOpacity={0.55} />
              <g transform="translate(-4 -3)">
                <rect x={0} y={0.5} width={8} height={5} rx={1.1} fill="#F5B800" stroke="#0B3D2E" strokeWidth={0.7} />
                <rect x={5}   y={1.2} width={2.4} height={2} rx={0.3} fill="#0B3D2E" />
                <circle cx={2}   cy={5.6} r={0.85} fill="#0B3D2E" />
                <circle cx={6}   cy={5.6} r={0.85} fill="#0B3D2E" />
              </g>
            </g>
          ))}
        </g>

        {cities.map(c => (
          <Marker key={c.name} coordinates={c.coords}>
            <circle
              r={c.type === 'hub' ? 4 : 2.5}
              fill="#F5B800"
              stroke="#0B3D2E"
              strokeWidth={1.5}
            />
            <text
              textAnchor="middle"
              y={-10}
              style={{ fontFamily: 'Inter', fill: '#fff', fontSize: 9, fontWeight: 600, paintOrder: 'stroke', stroke: '#0A0A0A', strokeWidth: 2, strokeOpacity: 0.6 }}
            >
              {c.name}
            </text>
          </Marker>
        ))}
      </ComposableMap>

      <div className="absolute bottom-3 left-3 flex flex-wrap gap-3 text-xs text-white/80 bg-brand-ink/50 backdrop-blur px-3 py-2 rounded-lg">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-brand-green-bright" />
          Active countries
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-0.5 bg-brand-yellow" />
          Road corridors
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-brand-yellow border border-brand-green-deep" />
          Hubs
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-2 rounded-sm bg-brand-yellow border border-brand-green-deep" />
          Active transport
        </span>
      </div>
    </div>
  );
}
