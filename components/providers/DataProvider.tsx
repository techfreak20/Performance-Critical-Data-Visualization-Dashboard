'use client';
import React, { createContext, useContext, useMemo, useState, useEffect, useRef } from 'react';
import { DataPoint } from '../../lib/types';
import { generatePoint } from '../../lib/dataGenerator';


type DataContextType = {
pushPoint: (p: DataPoint) => void;
subscribe: (cb: (p: DataPoint) => void) => () => void;
getRecent: (limit?: number) => DataPoint[];
};


const DataContext = createContext<DataContextType | null>(null);


export function useData() {
const ctx = useContext(DataContext);
if (!ctx) throw new Error('useData must be used within DataProvider');
return ctx;
}


export const DataProvider = ({ children }: { children: React.ReactNode }) => {
// keep a ring buffer per series? For simplicity we keep a sliding global buffer
const bufferRef = useRef<DataPoint[]>([]);
const subsRef = useRef(new Set<(p: DataPoint) => void>());


useEffect(() => {
// Simulate stream: push new points every 100ms
const interval = setInterval(() => {
const p = generatePoint(500);
bufferRef.current.push(p);
// keep buffer size bounded (e.g., 200k points)
if (bufferRef.current.length > 200000) bufferRef.current.splice(0, bufferRef.current.length - 200000);
subsRef.current.forEach((cb) => cb(p));
}, 100);
return () => clearInterval(interval);
}, []);


const pushPoint = (p: DataPoint) => {
bufferRef.current.push(p);
if (bufferRef.current.length > 200000) bufferRef.current.shift();
subsRef.current.forEach((cb) => cb(p));
};


const subscribe = (cb: (p: DataPoint) => void) => {
subsRef.current.add(cb);
return () => subsRef.current.delete(cb);
};


const getRecent = (limit = 1000) => bufferRef.current.slice(-limit);


const value = useMemo(() => ({ pushPoint, subscribe, getRecent }), []);


return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};