import { NextResponse } from 'next/server';
import { generatePoint } from '../../../lib/dataGenerator';


export async function GET(request: Request) {
// Return an initial dataset and provide parameters
const series = 300;
const points = 10000; // initial burst (client may not use all)
const seedData = [];
for (let i = 0; i < points; i++) seedData.push(generatePoint(series));
return NextResponse.json({ series, seedData });
}