// src/hooks/useSolarData.js
import { useState, useEffect } from 'react';

const API_URL = '/api/data'; // Proxied through Vite to avoid CORS issues

export const useSolarData = () => {
  const [data, setData] = useState({
    azimuth: 90,
    elevation: 45,
    busVoltage: 0,
    amperage: 0,
    realPower: 0,
    dailyYield: 0,
    surfaceTemp: 0,
    humidity: 0,
    ldr: { tl: 0, tr: 0, bl: 0, br: 0 },
    status: "offline",
    connected: false,
    error: false,
  });

  useEffect(() => {
    let intervalId;

    const fetchData = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const json = await response.json();
        
        setData(prev => ({
          ...prev,
          azimuth: json.az !== undefined ? json.az : prev.azimuth,
          elevation: json.el !== undefined ? json.el : prev.elevation,
          busVoltage: json.voltage !== undefined ? json.voltage : prev.busVoltage,
          amperage: json.current !== undefined ? json.current : prev.amperage,
          realPower: json.power !== undefined ? json.power : prev.realPower,
          surfaceTemp: json.temp !== undefined ? json.temp : prev.surfaceTemp,
          humidity: json.hum !== undefined ? json.hum : prev.humidity,
          connected: true,
          error: false,
          status: "tracking",
        }));
      } catch (error) {
        console.error("Fetch error:", error);
        setData(prev => ({ ...prev, connected: false, error: true, status: "offline" }));
      }
    };

    fetchData(); // Initial fetch
    intervalId = setInterval(fetchData, 1000); // Fetch every 1 second

    return () => clearInterval(intervalId);
  }, []);

  return data;
};