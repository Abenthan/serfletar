import { COVERAGE_CITIES, COVERAGE_MAP_POINTS } from '../../data/siteData';
import './Coverage.css';

const MAP_WIDTH = 200;
const MAP_HEIGHT = 280;
const MAP_PADDING = 8;
const MAP_BOUNDS = {
  lonMin: -78.990935,
  lonMax: -66.876326,
  latMin: -4.298187,
  latMax: 12.437303,
};
const MAP_SCALE = Math.min(
  (MAP_WIDTH - 2 * MAP_PADDING) / (MAP_BOUNDS.lonMax - MAP_BOUNDS.lonMin),
  (MAP_HEIGHT - 2 * MAP_PADDING) / (MAP_BOUNDS.latMax - MAP_BOUNDS.latMin),
);
const MAP_OFFSET_X = (MAP_WIDTH - (MAP_BOUNDS.lonMax - MAP_BOUNDS.lonMin) * MAP_SCALE) / 2;
const MAP_OFFSET_Y = (MAP_HEIGHT - (MAP_BOUNDS.latMax - MAP_BOUNDS.latMin) * MAP_SCALE) / 2;

const COLOMBIA_OUTLINE = 'M62.9 204.1 L56.4 200.5 L49 195.5 L44.7 197.9 L31.8 195.8 L28.1 189.3 L25.3 189.5 L10.1 180.8 L8 176.1 L13.7 175 L13 167.4 L16.6 161.9 L24.1 160.9 L30.5 151.3 L36.3 143.3 L30.7 139.7 L33.6 130.9 L30.1 117 L33.4 113 L31 100.2 L24.8 92.1 L26.8 84.7 L31.7 85.8 L34.6 81.3 L31 72.3 L32.9 70.1 L40.7 70.6 L52.1 60 L58.4 58.4 L58.5 53.4 L61.3 40.5 L70 33.5 L79.6 33.2 L80.8 30 L92.7 31.3 L104.6 23.6 L110.6 20.2 L117.9 12.9 L123.3 13.8 L127.3 17.8 L124.3 22.9 L114.6 25.5 L110.7 33.1 L104.8 37.4 L100.4 43.1 L98.6 53.9 L94.4 62.8 L102.2 63.8 L104.1 70.8 L107.5 74.1 L108.7 80.3 L106.9 85.9 L107.4 89.1 L111.2 90.3 L114.8 95.6 L134.3 94.2 L143.1 96.1 L153.8 109.2 L160 107.5 L170.9 108.4 L179.6 106.6 L184.9 109.2 L182.2 117.4 L178.8 122.5 L177.6 133.4 L180.7 143.5 L185 148 L185.5 151.4 L177.8 159 L183.3 162.3 L187.4 167.6 L192 182.8 L189.1 184.6 L186.2 175.7 L182 170.9 L176.9 176.1 L147.3 175.8 L147.5 185.3 L156.4 186.8 L155.9 192.7 L152.9 191.1 L144.3 193.6 L144.2 204.6 L151 210.2 L153.4 218.9 L153 225.4 L146.2 267.1 L138.6 259 L134 258.7 L143.8 243.2 L132.2 236.1 L123.1 237.4 L117.6 234.8 L109.2 238.8 L97.9 236.9 L89 221 L81.9 217 L77.1 209.9 L67 202.7 L62.9 204.1 Z';

const project = (lon: number, lat: number) => ({
  x: MAP_OFFSET_X + (lon - MAP_BOUNDS.lonMin) * MAP_SCALE,
  y: MAP_OFFSET_Y + (MAP_BOUNDS.latMax - lat) * MAP_SCALE,
});

export default function Coverage() {
  return (
    <section className="coverage">
      <div className="coverage__content container">
        <div className="coverage__info">
          <span className="section-label">Cobertura</span>
          <h2 className="coverage__title">Operamos en todo el territorio colombiano</h2>
          <p className="coverage__desc">
            Necesitas transportar tu carga a cualquier ciudad de Colombia. Nuestra red logística cubre las principales ciudades y rutas del país.
          </p>

          <div className="coverage__stats">
            <div className="coverage__stat">
              <span className="coverage__stat-value">Nacional</span>
              <span className="coverage__stat-label">Cobertura en todo el país</span>
            </div>
            <div className="coverage__stat">
              <span className="coverage__stat-value">Propia</span>
              <span className="coverage__stat-label">Flota propia y fidelizada</span>
            </div>
            <div className="coverage__stat">
              <span className="coverage__stat-value">24/7</span>
              <span className="coverage__stat-label">Disponibilidad de flota</span>
            </div>
          </div>

          <ul className="coverage__cities">
            {COVERAGE_CITIES.map((city) => (
              <li key={city} className="coverage__city-tag">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z" />
                </svg>
                {city}
              </li>
            ))}
          </ul>
        </div>

        <div className="coverage__visual">
          <svg className="coverage__map" viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`} aria-hidden="true">
            <path d={COLOMBIA_OUTLINE} className="coverage__map-outline" />
            {COVERAGE_MAP_POINTS.map((point) => {
              const { x, y } = project(point.lon, point.lat);
              return (
                <g key={point.city}>
                  {point.hub && <circle cx={x} cy={y} r="10" className="coverage__map-hub" />}
                  <circle cx={x} cy={y} r={point.hub ? 4 : 2.8} className="coverage__map-city" />
                </g>
              );
            })}
          </svg>
          <div className="coverage__map-label">
            <strong>Cobertura Nacional</strong>
            <span>Colombia</span>
          </div>
        </div>
      </div>
    </section>
  );
}
