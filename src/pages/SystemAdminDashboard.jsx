import React from "react";
import {
  Activity,
  Target,
  Clock,
  AlertTriangle,
  Database,
  TrendingUp,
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
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { useSensorData } from "../contexts/SensorDataContext";
import { useDEMData } from "../contexts/DEMDataContext";
import DEMVisualization from "../Components/DEMVisualization";

const SystemAdminDashboard = () => {
  const {
    systemMetrics,
    historicalData,
    sensorHealthData,
    zoneRiskData,
    riskTrendData,
  } = useSensorData();

  const { demParameters, zoneAnalysis } = useDEMData();

  return (
    <div className="space-y-6 bg-red-100 p-4">
      {/* Enhanced Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl shadow-lg border-l-4 border-purple-500 hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Sensors</p>
              <p className="text-3xl font-bold text-purple-600">
                {systemMetrics.totalSensors}
              </p>
              <p className="text-xs text-gray-500">IoT Network</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-full">
              <Activity className="w-8 h-8 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl shadow-lg border-l-4 border-green-500 hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">ML Accuracy</p>
              <p className="text-3xl font-bold text-green-600">
                {systemMetrics.mlAccuracy}%
              </p>
              <p className="text-xs text-gray-500">Model Performance</p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <Target className="w-8 h-8 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl shadow-lg border-l-4 border-blue-500 hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Response Time</p>
              <p className="text-3xl font-bold text-blue-600">
                {systemMetrics.apiResponseTime}ms
              </p>
              <p className="text-xs text-gray-500">API Performance</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <Clock className="w-8 h-8 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-50 to-red-100 p-6 rounded-xl shadow-lg border-l-4 border-red-500 hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">
                Critical Alerts
              </p>
              <p className="text-3xl font-bold text-red-600">
                {systemMetrics.criticalAlerts}
              </p>
              <p className="text-xs text-gray-500">Active Issues</p>
            </div>
            <div className="bg-red-100 p-3 rounded-full">
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* System Health Chart */}
        <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-indigo-600" />
            System Health Metrics
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={historicalData.slice(-12)}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="displacement"
                stroke="#8884d8"
                name="Displacement (mm)"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="porePressure"
                stroke="#82ca9d"
                name="Pore Pressure (kPa)"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="vibration"
                stroke="#ffc658"
                name="Vibration (g)"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Sensor Status Pie Chart */}
        <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Database className="w-5 h-5 text-green-600" />
            Sensor Network Status
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={sensorHealthData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {sensorHealthData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Database Performance */}
        <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            Database & API Performance
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Database className="w-5 h-5 text-blue-600" />
                Database Load
              </span>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-gray-200 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full transition-all duration-500 ${
                      systemMetrics.databaseLoad > 80
                        ? "bg-red-500"
                        : systemMetrics.databaseLoad > 60
                        ? "bg-yellow-500"
                        : "bg-green-500"
                    }`}
                    style={{ width: `${systemMetrics.databaseLoad}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium">
                  {systemMetrics.databaseLoad}%
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                ML Model Accuracy
              </span>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-green-500 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${systemMetrics.mlAccuracy}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium">
                  {systemMetrics.mlAccuracy}%
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-yellow-600" />
                API Response Time
              </span>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-blue-500 h-3 rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.min(
                        100,
                        systemMetrics.apiResponseTime / 3
                      )}%`,
                    }}
                  ></div>
                </div>
                <span className="text-sm font-medium">
                  {systemMetrics.apiResponseTime}ms
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Zone Risk Analysis */}
        <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            Zone Risk Analysis
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={zoneRiskData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="zone" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="risk" fill="#ef4444" name="Risk Score" />
              <Bar dataKey="sensors" fill="#3b82f6" name="Sensors" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Risk Trend */}
        <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow lg:col-span-2">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-orange-600" />
            Overall Risk Trends
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={riskTrendData}>
              <defs>
                <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.6} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area
                type="monotone"
                dataKey="overallRisk"
                stroke="#ef4444"
                fillOpacity={1}
                fill="url(#colorRisk)"
                name="Overall Risk"
              />
              <Line
                type="monotone"
                dataKey="northWall"
                stroke="#dc2626"
                name="North Wall"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="eastSlope"
                stroke="#f59e0b"
                name="East Slope"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="southPit"
                stroke="#16a34a"
                name="South Pit"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* DEM Terrain Analysis Section */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5 text-indigo-600" />
          DEM Terrain Analysis
        </h3>
        <DEMVisualization />
      </div>
    </div>
  );
};

export default SystemAdminDashboard;
