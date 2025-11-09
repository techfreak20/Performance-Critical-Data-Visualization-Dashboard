export type DataPoint = {
ts: number; // unix ms
seriesId: string; // e.g., 'sensor-1'
value: number;
};


export type Series = {
id: string;
color?: string;
};


export type AggregationWindow = 60000 | 300000 | 3600000; // 1min,5min,1hour in ms