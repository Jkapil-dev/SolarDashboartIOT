import { useState, useEffect } from "react";

export function useTelemetry() {
  const [data, setData] = useState({
    azimuth: 185,
    altitude: 42,
    busVoltage: 48.2,
    amperage: 12.8,
    realPower: 617,
    dailyYield: 4.82,
    surfaceTemp: 34,
    humidity: 52,
    ldr: { tl: 840, tr: 825, bl: 790, br: 802 },
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => {
        // Add some random noise
        const noise = (val: number, variance: number) => 
          Number((val + (Math.random() - 0.5) * variance).toFixed(1));

        return {
          azimuth: noise(185, 2),
          altitude: noise(42, 1),
          busVoltage: noise(48.2, 0.5),
          amperage: noise(12.8, 0.8),
          realPower: noise(617, 10),
          dailyYield: Number((prev.dailyYield + 0.01).toFixed(2)),
          surfaceTemp: noise(34, 0.5),
          humidity: noise(52, 1),
          ldr: {
            tl: noise(840, 5),
            tr: noise(825, 5),
            bl: noise(790, 5),
            br: noise(802, 5),
          }
        };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return data;
}
