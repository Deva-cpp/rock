import React from "react";
import {
  Activity,
  Droplets,
  Zap,
  BarChart3,
  Thermometer,
  Wifi,
  AlertTriangle,
  Eye,
  Shield,
  TrendingUp,
  Mountain,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useSensorData } from "../contexts/SensorDataContext";
import { useDEMData } from "../contexts/DEMDataContext";
import MineSimulation3D from "../components/MineSimulation3D";

const MineControlDashboard = () => {
  const { sensorData, alerts, weatherPattern } = useSensorData();
  const { demParameters, zoneAnalysis, calculateRiskFromDEM, isInitialized } =
    useDEMData();

  if (!isInitialized) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-500">Loading mine control data...</div>
      </div>
    );
  }

  const getRiskColor = (type) => {
    const colors = {
      high: "bg-red-100 border-red-500 text-red-800",
      warning: "bg-yellow-100 border-yellow-500 text-yellow-800",
      safe: "bg-green-100 border-green-500 text-green-800",
    };
    return colors[type] || colors.safe;
  };

  const getRiskIcon = (type) => {
    if (type === "high") return <AlertTriangle className="w-4 h-4" />;
    if (type === "warning") return <Eye className="w-4 h-4" />;
    return <Shield className="w-4 h-4" />;
  };

  return (
    <div className="space-y-6">
      {/* 3D Simulation Section */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5 text-blue-600" />
          3D Mine Simulation
        </h3>
        <MineSimulation3D />
      </div>

      {/* Alerts and Weather Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Alerts */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            Recent Alerts
          </h3>
          <div className="space-y-3">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-3 rounded-lg border flex items-start gap-3 transition-all hover:shadow-md ${getRiskColor(
                  alert.type
                )}`}
              >
                <div className="mt-1">{getRiskIcon(alert.type)}</div>
                <div>
                  <div className="font-medium">{alert.zone}</div>
                  <div className="text-sm">
                    Probability: {(alert.probability * 100).toFixed(0)}%
                  </div>
                  <div className="text-xs opacity-80">{alert.triggers}</div>
                  <div className="text-xs opacity-60">{alert.timestamp}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weather Pattern */}
        <div className="bg-white p-6 rounded-xl shadow-lg lg:col-span-2">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Thermometer className="w-5 h-5 text-orange-600" />
            Weather Pattern
          </h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={weatherPattern}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="temperature"
                stroke="#ef4444"
                name="Temp (°C)"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="humidity"
                stroke="#3b82f6"
                name="Humidity (%)"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="windSpeed"
                stroke="#10b981"
                name="Wind (km/h)"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="rainfall"
                stroke="#6b7280"
                name="Rainfall (mm)"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Sensor Telemetry */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5 text-indigo-600" />
          Sensor Telemetry (Live)
        </h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              label: "Displacement",
              value: `${sensorData.displacement.toFixed(1)} mm`,
              icon: Activity,
              color: "text-indigo-600",
            },
            {
              label: "Pore Pressure",
              value: `${sensorData.porePressure.toFixed(1)} kPa`,
              icon: Droplets,
              color: "text-blue-600",
            },
            {
              label: "Vibration",
              value: `${sensorData.vibration.toFixed(2)} g`,
              icon: Zap,
              color: "text-yellow-600",
            },
            {
              label: "Tilt Angle",
              value: `${sensorData.tiltAngle.toFixed(1)} °`,
              icon: BarChart3,
              color: "text-red-600",
            },
            {
              label: "Temperature",
              value: `${sensorData.temperature.toFixed(1)} °C`,
              icon: Thermometer,
              color: "text-orange-600",
            },
            {
              label: "Rainfall",
              value: `${sensorData.rainfall.toFixed(1)} mm`,
              icon: Droplets,
              color: "text-sky-600",
            },
            {
              label: "Wind Speed",
              value: `${sensorData.windSpeed.toFixed(1)} km/h`,
              icon: Wifi,
              color: "text-green-600",
            },
            {
              label: "Humidity",
              value: `${sensorData.humidity.toFixed(1)} %`,
              icon: Droplets,
              color: "text-cyan-600",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-lg border bg-gradient-to-br from-gray-50 to-white flex items-center gap-3 hover:shadow-md transition-all"
            >
              <div className={`p-2 rounded-full bg-gray-100 ${item.color}`}>
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm text-gray-500">{item.label}</div>
                <div className="text-lg font-semibold">{item.value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DEM Parameters Integration */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-purple-600" />
          DEM Terrain Parameters
        </h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              label: "Average Slope",
              value: `${demParameters.slope.mean.toFixed(1)}°`,
              icon: TrendingUp,
              color: "text-red-600",
              risk:
                demParameters.slope.mean > 30
                  ? "High"
                  : demParameters.slope.mean > 15
                  ? "Medium"
                  : "Low",
            },
            {
              label: "Terrain Roughness",
              value: `${demParameters.roughness.mean.toFixed(1)} TRI`,
              icon: Eye,
              color: "text-orange-600",
              risk:
                demParameters.roughness.mean > 4
                  ? "High"
                  : demParameters.roughness.mean > 2
                  ? "Medium"
                  : "Low",
            },
            {
              label: "Local Relief",
              value: `${demParameters.relief.mean.toFixed(1)}m`,
              icon: Mountain,
              color: "text-green-600",
              risk:
                demParameters.relief.mean > 15
                  ? "High"
                  : demParameters.relief.mean > 8
                  ? "Medium"
                  : "Low",
            },
            {
              label: "Flow Accumulation",
              value: `${demParameters.flowAccumulation.mean.toFixed(0)} cells`,
              icon: Droplets,
              color: "text-blue-600",
              risk:
                demParameters.flowAccumulation.mean > 200
                  ? "High"
                  : demParameters.flowAccumulation.mean > 50
                  ? "Medium"
                  : "Low",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-lg border bg-gradient-to-br from-gray-50 to-white flex items-center gap-3 hover:shadow-md transition-all"
            >
              <div className={`p-2 rounded-full bg-gray-100 ${item.color}`}>
                <item.icon className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="text-sm text-gray-500">{item.label}</div>
                <div className="text-lg font-semibold">{item.value}</div>
                <div
                  className={`text-xs font-medium ${
                    item.risk === "High"
                      ? "text-red-600"
                      : item.risk === "Medium"
                      ? "text-yellow-600"
                      : "text-green-600"
                  }`}
                >
                  Risk: {item.risk}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Zone Risk Analysis with DEM Integration */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-red-600" />
          Zone Risk Analysis (DEM + Sensor Data)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {zoneAnalysis.map((zone) => {
            const demRiskScore = calculateRiskFromDEM(zone.id);
            const combinedRisk = Math.min(
              100,
              demRiskScore +
                (alerts.find((a) => a.zone.includes(zone.id))?.probability *
                  100 || 0) /
                  2
            );
            return (
              <div
                key={zone.id}
                className={`p-4 rounded-lg border transition-all hover:shadow-md ${
                  combinedRisk >= 70
                    ? "bg-red-50 border-red-200"
                    : combinedRisk >= 40
                    ? "bg-yellow-50 border-yellow-200"
                    : "bg-green-50 border-green-200"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="font-medium">{zone.id}</div>
                  <div
                    className={`text-sm font-bold ${
                      combinedRisk >= 70
                        ? "text-red-600"
                        : combinedRisk >= 40
                        ? "text-yellow-600"
                        : "text-green-600"
                    }`}
                  >
                    {combinedRisk.toFixed(0)}%
                  </div>
                </div>
                <div className="text-sm text-gray-600 mb-2">
                  {zone.name.split(" - ")[1]}
                </div>
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span>DEM Risk:</span>
                    <span>{demRiskScore.toFixed(0)}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Slope:</span>
                    <span>{zone.slope.mean.toFixed(1)}°</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Roughness:</span>
                    <span>{zone.roughness.toFixed(1)} TRI</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Elevation:</span>
                    <span>{zone.elevation.mean.toFixed(0)}m</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MineControlDashboard;
