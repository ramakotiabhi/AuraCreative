import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  Cpu, 
  Database, 
  Zap, 
  Server, 
  Clock, 
  BarChart3, 
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  HardDrive
} from 'lucide-react';
import { TelemetryMetrics } from '../types';

export const CloudObservabilityDashboard: React.FC = () => {
  const [metrics, setMetrics] = useState<TelemetryMetrics>({
    totalRequests: 1480,
    avgLatencyMs: 215,
    totalTokensProcessed: 1024800,
    activeWatsonxNodes: 4,
    cpuLoadPercent: 32,
    memoryUsageMB: 448,
    errorRatePercent: 0.01,
    history: [
      { timestamp: '05:40:00', latencyMs: 195, tokenCount: 1400, load: 28 },
      { timestamp: '05:45:00', latencyMs: 240, tokenCount: 2200, load: 41 },
      { timestamp: '05:50:00', latencyMs: 180, tokenCount: 1800, load: 30 },
      { timestamp: '05:54:00', latencyMs: 210, tokenCount: 2050, load: 35 },
    ],
  });

  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchTelemetry = async () => {
    setIsRefreshing(true);
    try {
      const res = await fetch('/api/telemetry-metrics');
      if (res.ok) {
        const data = await res.json();
        setMetrics(data);
      }
    } catch (e) {
      console.error('Error fetching telemetry:', e);
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchTelemetry();
    const interval = setInterval(fetchTelemetry, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-400" />
            <h2 className="text-xl font-extrabold text-white">IBM Cloud Real-Time Observability & Metrics</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Enterprise Cluster Telemetry, Watsonx/Granite Throughput & Response Latency
          </p>
        </div>

        <button
          onClick={fetchTelemetry}
          disabled={isRefreshing}
          className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700/80 rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-emerald-400 ${isRefreshing ? 'animate-spin' : ''}`} />
          Refresh Metrics
        </button>
      </div>

      {/* Top Telemetry KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total API Requests */}
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-2 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total API Requests</span>
            <Zap className="w-4 h-4 text-cyan-400" />
          </div>
          <p className="text-2xl font-black text-white">{metrics.totalRequests.toLocaleString()}</p>
          <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-semibold">
            <CheckCircle2 className="w-3 h-3" />
            <span>100% Operational Ingress</span>
          </div>
        </div>

        {/* Average Latency */}
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-2 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Avg Latency</span>
            <Clock className="w-4 h-4 text-indigo-400" />
          </div>
          <p className="text-2xl font-black text-indigo-300">{metrics.avgLatencyMs} ms</p>
          <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
            <span>IBM Watsonx AI Gateway: ~140ms</span>
          </div>
        </div>

        {/* Processed Token Volume */}
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-2 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Tokens Processed</span>
            <BarChart3 className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-2xl font-black text-amber-300">{metrics.totalTokensProcessed.toLocaleString()}</p>
          <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
            <span>Granite 3.0 & Gemini 3.6 Flash</span>
          </div>
        </div>

        {/* Active Cloud Engine Worker Nodes */}
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-2 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Active Workers</span>
            <Server className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-black text-emerald-400">{metrics.activeWatsonxNodes} Cluster Nodes</p>
          <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Scale-to-Zero Auto Scaling</span>
          </div>
        </div>

      </div>

      {/* Cluster Hardware Load & Latency History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Hardware & Memory Load Gauges */}
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-5">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-cyan-400" />
            IBM Code Engine Hardware & Memory Load
          </h3>

          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-300 mb-1.5">
                <span>CPU Cluster Load</span>
                <span className="text-cyan-300">{metrics.cpuLoadPercent}%</span>
              </div>
              <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden p-0.5 border border-slate-800">
                <div 
                  className="bg-gradient-to-r from-cyan-500 to-blue-600 h-full rounded-full transition-all duration-500"
                  style={{ width: `${metrics.cpuLoadPercent}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-300 mb-1.5">
                <span>RAM Memory Allocation</span>
                <span className="text-indigo-300">{metrics.memoryUsageMB} MB / 2048 MB</span>
              </div>
              <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden p-0.5 border border-slate-800">
                <div 
                  className="bg-gradient-to-r from-indigo-500 to-purple-600 h-full rounded-full transition-all duration-500"
                  style={{ width: `${(metrics.memoryUsageMB / 2048) * 100}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-300 mb-1.5">
                <span>API Error Rate</span>
                <span className="text-emerald-400">{metrics.errorRatePercent}% (Zero Downtime)</span>
              </div>
              <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden p-0.5 border border-slate-800">
                <div 
                  className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${metrics.errorRatePercent * 10}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Live Response Telemetry Stream Table */}
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
            <Database className="w-4 h-4 text-emerald-400" />
            Live Response Telemetry Log Stream
          </h3>

          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {metrics.history.map((h, i) => (
              <div
                key={i}
                className="p-3 bg-slate-950 border border-slate-800/80 rounded-xl flex items-center justify-between text-xs text-slate-300"
              >
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  <span className="font-mono text-slate-400">{h.timestamp}</span>
                  <span className="font-semibold text-white">IBM Watsonx Ingress</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-indigo-300 font-mono">{h.latencyMs}ms</span>
                  <span className="text-amber-300 font-mono">{h.tokenCount} tokens</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
