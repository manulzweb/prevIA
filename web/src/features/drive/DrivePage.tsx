import { Link } from '@tanstack/react-router';
import { useState } from 'react';
import { Layer, Source } from 'react-map-gl/maplibre';
import MapView from '@/map/MapView';
import type { Bounds } from '@/map/geo';
import styles from './DrivePage.module.css';

const origin = [-74.797, 10.951];
const approach = [-74.796, 10.956];
const crossing = [-74.793, 10.959];
const turn = [-74.799, 10.959];
const bypass = [-74.797, 10.963];
const exit = [-74.791, 10.965];
const bounds: Bounds = [-74.804, 10.948, -74.788, 10.968];
const scenes = [
  {
    title: 'Listo para salir',
    detail: 'Simulación en Barranquilla',
    point: origin,
    route: [origin, approach, crossing, exit],
  },
  {
    title: 'Aviso a 800 m',
    detail: 'Paso con inundación simulada',
    point: approach,
    route: [origin, approach, crossing, exit],
  },
  {
    title: 'Desvío de demostración',
    detail: 'El recorrido bordea el tramo afectado',
    point: turn,
    route: [origin, approach, turn, bypass, exit],
  },
  {
    title: 'Fuera de la zona',
    detail: 'Recorrido completado',
    point: exit,
    route: [origin, approach, turn, bypass, exit],
  },
] as const;

export default function DrivePage() {
  const [step, setStep] = useState(0);
  const scene = scenes[step] ?? scenes[0];
  const done = step === scenes.length - 1;
  const line: GeoJSON.Feature<GeoJSON.LineString> = {
    type: 'Feature',
    properties: {},
    geometry: { type: 'LineString', coordinates: [...scene.route] },
  };
  const position: GeoJSON.Feature<GeoJSON.Point> = {
    type: 'Feature',
    properties: {},
    geometry: { type: 'Point', coordinates: scene.point },
  };
  return (
    <main className={styles.drive}>
      <header className={styles.bar}>
        <Link to="/public">PrevIA</Link>
        <h1>Modo carro</h1>
        <span>Recorrido simulado</span>
      </header>
      <div className={styles.stage}>
        <MapView ariaLabel="Mapa del recorrido simulado" fitBounds={bounds} pitch={24}>
          <Source id="demo-route" type="geojson" data={line}>
            <Layer type="line" paint={{ 'line-color': '#0a6b68', 'line-width': 5, 'line-opacity': 0.9 }} />
          </Source>
          <Source id="demo-position" type="geojson" data={position}>
            <Layer
              type="circle"
              paint={{
                'circle-color': '#f4b63d',
                'circle-radius': 8,
                'circle-stroke-color': '#0b2e3a',
                'circle-stroke-width': 3,
              }}
            />
          </Source>
        </MapView>
        <section className={styles.instrument} aria-label="Estado del recorrido">
          <div role="status">
            <h2>{scene.title}</h2>
            <p>{scene.detail}</p>
          </div>
          <button type="button" onClick={() => setStep(done ? 0 : step + 1)}>
            {done ? 'Reiniciar' : step === 0 ? 'Iniciar recorrido' : 'Avanzar simulación'}
          </button>
        </section>
      </div>
    </main>
  );
}
