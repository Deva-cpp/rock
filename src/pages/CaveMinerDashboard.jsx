import React from "react";
import {
  Shield,
  Wifi,
  WifiOff,
  AlertTriangle,
  Eye,
  CheckCircle,
  Clock,
  MapPin,
} from "lucide-react";
import { useSensorData } from "../contexts/SensorDataContext";
import { useDEMData } from "../contexts/DEMDataContext";

const CaveMinerDashboard = () => {
  const { alerts, systemMetrics } = useSensorData();
  const { demParameters, zoneAnalysis, calculateRiskFromDEM, isInitialized } =
    useDEMData();

  if (!isInitialized) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-500">Loading miner data...</div>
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

  const safetyChecklist = [
    { id: 1, item: "Helmet secured", completed: true },
    { id: 2, item: "PPE verified", completed: true },
    { id: 3, item: "Cap lamp charged", completed: true },
    { id: 4, item: "Gas check done", completed: true },
    { id: 5, item: "Emergency beacon active", completed: false },
    { id: 6, item: "Communication test", completed: true },
  ];

  return (
    <div className="space-y-6">
      {/* Safety Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl shadow-lg border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Safety Score</p>
              <p className="text-3xl font-bold text-green-600">92%</p>
              <p className="text-xs text-gray-500">All systems operational</p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <Shield className="w-8 h-8 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl shadow-lg border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Connectivity</p>
              <p className="text-3xl font-bold text-blue-600">
                {systemMetrics.activeSensors > 0 ? "Online" : "Offline"}
              </p>
              <p className="text-xs text-gray-500">IoT Mesh Link</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              {systemMetrics.activeSensors > 0 ? (
                <Wifi className="w-8 h-8 text-blue-600" />
              ) : (
                <WifiOff className="w-8 h-8 text-red-600" />
              )}
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl shadow-lg border-l-4 border-purple-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Active Users</p>
              <p className="text-3xl font-bold text-purple-600">
                {systemMetrics.activeUsers}
              </p>
              <p className="text-xs text-gray-500">Team members online</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-full">
              <Clock className="w-8 h-8 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Safety Checklist */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-green-600" />
          My Safety Checklist
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {safetyChecklist.map((item) => (
            <div
              key={item.id}
              className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
                item.completed
                  ? "bg-green-50 border-green-200"
                  : "bg-yellow-50 border-yellow-200"
              }`}
            >
              <div
                className={`p-1 rounded-full ${
                  item.completed ? "bg-green-100" : "bg-yellow-100"
                }`}
              >
                {item.completed ? (
                  <CheckCircle className="w-4 h-4 text-green-600" />
                ) : (
                  <Clock className="w-4 h-4 text-yellow-600" />
                )}
              </div>
              <span
                className={`text-sm font-medium ${
                  item.completed ? "text-green-800" : "text-yellow-800"
                }`}
              >
                {item.item}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Assigned Alerts */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-red-600" />
          Assigned Alerts
        </h3>
        <div className="space-y-3">
          {alerts.slice(0, 3).map((alert) => (
            <div
              key={alert.id}
              className={`p-4 rounded-lg border transition-all hover:shadow-md ${getRiskColor(
                alert.type
              )}`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-1">{getRiskIcon(alert.type)}</div>
                <div className="flex-1">
                  <div className="font-medium flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {alert.zone}
                  </div>
                  <div className="text-sm mt-1">
                    Probability: {(alert.probability * 100).toFixed(0)}%
                  </div>
                  <div className="text-xs opacity-70 mt-1">
                    {alert.triggers}
                  </div>
                  <div className="text-xs opacity-60 mt-1">
                    {alert.timestamp}
                  </div>
                </div>
                <div className="text-xs bg-white bg-opacity-50 px-2 py-1 rounded">
                  {alert.type.toUpperCase()}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Emergency Contacts */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-red-600" />
          Emergency Contacts
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-red-50 rounded-lg border border-red-200">
            <div className="font-medium text-red-800">Emergency Hotline</div>
            <div className="text-sm text-red-600">+91-XXX-XXX-XXXX</div>
            <div className="text-xs text-red-500 mt-1">
              24/7 Emergency Response
            </div>
          </div>
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="font-medium text-blue-800">Control Room</div>
            <div className="text-sm text-blue-600">+91-XXX-XXX-XXXX</div>
            <div className="text-xs text-blue-500 mt-1">
              Mine Control Center
            </div>
          </div>
        </div>
      </div>

      {/* DEM-Based Safety Information */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-green-600" />
          Terrain Safety Assessment
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="font-medium text-gray-700">
              Current Terrain Conditions
            </h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-sm">Average Slope</span>
                </div>
                <span className="font-medium">
                  {demParameters.slope.mean.toFixed(1)}°
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <span className="text-sm">Terrain Roughness</span>
                </div>
                <span className="font-medium">
                  {demParameters.roughness.mean.toFixed(1)} TRI
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Local Relief</span>
                </div>
                <span className="font-medium">
                  {demParameters.relief.mean.toFixed(1)}m
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-medium text-gray-700">Zone Safety Status</h4>
            <div className="space-y-2">
              {zoneAnalysis.slice(0, 3).map((zone) => {
                const demRisk = calculateRiskFromDEM(zone.id);
                return (
                  <div
                    key={zone.id}
                    className={`p-3 rounded-lg border flex items-center justify-between ${
                      demRisk >= 70
                        ? "bg-red-50 border-red-200"
                        : demRisk >= 40
                        ? "bg-yellow-50 border-yellow-200"
                        : "bg-green-50 border-green-200"
                    }`}
                  >
                    <div>
                      <div className="font-medium text-sm">{zone.id}</div>
                      <div className="text-xs text-gray-600">
                        {zone.name.split(" - ")[1]}
                      </div>
                    </div>
                    <div
                      className={`text-sm font-bold ${
                        demRisk >= 70
                          ? "text-red-600"
                          : demRisk >= 40
                          ? "text-yellow-600"
                          : "text-green-600"
                      }`}
                    >
                      {demRisk >= 70
                        ? "HIGH RISK"
                        : demRisk >= 40
                        ? "CAUTION"
                        : "SAFE"}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Safety Recommendations Based on DEM */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-blue-600" />
          Safety Recommendations
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="font-medium text-blue-800 mb-2">
              High Slope Areas
            </div>
            <div className="text-sm text-blue-700">
              {demParameters.slope.mean > 30
                ? "⚠️ Current average slope is high. Use extra caution and proper safety equipment."
                : demParameters.slope.mean > 15
                ? "⚠️ Moderate slope conditions. Maintain standard safety protocols."
                : "✅ Low slope conditions. Standard safety protocols sufficient."}
            </div>
          </div>
          <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
            <div className="font-medium text-orange-800 mb-2">
              Terrain Roughness
            </div>
            <div className="text-sm text-orange-700">
              {demParameters.roughness.mean > 4
                ? "⚠️ High terrain roughness detected. Watch for loose rocks and unstable surfaces."
                : demParameters.roughness.mean > 2
                ? "⚠️ Moderate terrain roughness. Be aware of surface conditions."
                : "✅ Smooth terrain conditions. Standard precautions apply."}
            </div>
          </div>
          <div className="p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="font-medium text-green-800 mb-2">
              Relief Conditions
            </div>
            <div className="text-sm text-green-700">
              {demParameters.relief.mean > 15
                ? "⚠️ High relief variation. Be prepared for elevation changes."
                : demParameters.relief.mean > 8
                ? "⚠️ Moderate relief variation. Monitor elevation changes."
                : "✅ Low relief variation. Stable elevation conditions."}
            </div>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
            <div className="font-medium text-purple-800 mb-2">
              Overall Assessment
            </div>
            <div className="text-sm text-purple-700">
              {demParameters.slope.mean > 30 || demParameters.roughness.mean > 4
                ? "🔴 HIGH ALERT: Multiple risk factors present. Consider postponing operations."
                : demParameters.slope.mean > 15 ||
                  demParameters.roughness.mean > 2
                ? "🟡 CAUTION: Some risk factors present. Enhanced safety measures recommended."
                : "🟢 SAFE: Low risk conditions. Standard operations may proceed."}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaveMinerDashboard;
