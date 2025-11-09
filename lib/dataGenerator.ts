import { DataPoint } from './types';


const random = (seed = Math.random()) => Math.random();


export function generateBurst(seriesCount = 100, pointsPerSeries = 100) {
const now = Date.now();
const out: DataPoint[] = [];
for (let s = 0; s < seriesCount; s++) {
const id = `s-${s}`;
for (let p = 0; p < pointsPerSeries; p++) {
out.push({ ts: now - (pointsPerSeries - p) * 1000, seriesId: id, value: Math.sin((p + s) / 10) * 50 + Math.random() * 20 });
}
}
return out;
}


// Stream generator used by API route for simulation
export function generatePoint(seriesCount = 200): DataPoint {
const ts = Date.now();
const s = Math.floor(Math.random() * seriesCount);
const id = `s-${s}`;
const value = Math.sin(ts / 10000 + s) * 50 + (Math.random() - 0.5) * 20;
return { ts, seriesId: id, value };
}