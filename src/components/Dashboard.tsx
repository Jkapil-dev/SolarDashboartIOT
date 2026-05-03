import React from "react";
import SolarEngine from "./SolarEngine";
import StatusCard from "./StatusCard";
import PowerCards from "./PowerCards";
import PowerGraph from "./PowerGraph";
import EnvironmentSensors from "./EnvironmentSensors";
import SunTrajectory from "./SunTrajectory";
import LDRGrid from "./LDRGrid";
import CoordinateLog from "./CoordinateLog";
import { useSolarData } from "../hooks/useSolarData";

export default function Dashboard() {
  const solar = useSolarData();

  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      {/* Top Row: Hero Visualization & Status */}
      <section className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-9 h-[440px]">
          <SolarEngine
            azimuth={solar.azimuth}
            elevation={solar.elevation}
            status={solar.status}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 h-[440px]">
          <StatusCard connected={solar.connected} status={solar.status} />
        </div>
      </section>

      {/* Second Row: Power Metrics */}
      <section>
        <PowerCards />
      </section>

      {/* Third Row: Graph & Environment */}
      <section className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-8">
          <PowerGraph />
        </div>
        <div className="col-span-12 lg:col-span-4">
          <EnvironmentSensors />
        </div>
      </section>

      {/* Bottom Row */}
      <section className="grid grid-cols-12 gap-6 pb-12">
        <div className="col-span-12 md:col-span-4 h-64">
          <SunTrajectory azimuth={solar.azimuth} />
        </div>
        <div className="col-span-12 md:col-span-4 h-64">
          <LDRGrid />
        </div>
        <div className="col-span-12 md:col-span-4 h-64">
          <CoordinateLog />
        </div>
      </section>
    </div>
  );
}