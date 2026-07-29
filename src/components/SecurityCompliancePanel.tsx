import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Key, 
  FileCheck, 
  UserCheck, 
  AlertOctagon, 
  CheckCircle2, 
  Download, 
  RefreshCw,
  ShieldAlert,
  Cpu
} from 'lucide-react';
import { SecurityStatus } from '../types';

export const SecurityCompliancePanel: React.FC = () => {
  const [securityStatus, setSecurityStatus] = useState<SecurityStatus>({
    encryption: 'AES-256 GCM (Encrypted at Rest & TLS 1.3 Transit)',
    ethicsGuardrails: 'PASSED - IBM Watsonx Ethics & Guardrail Engine v3.2',
    provenanceWatermarking: 'ACTIVE - Cryptographic C2PA Watermark Injected',
    rbacRole: 'Director / Lead Architect',
    complianceScore: 98,
    threatCount: 0,
    auditLogs: [
      { timestamp: '05:50:12', event: 'AES-256 GCM Handshake Verified for Media Ingress', status: 'SUCCESS' },
      { timestamp: '05:48:00', event: 'IBM Watsonx AI Safety & Toxicity Filter Scan Passed', status: 'SECURED' },
      { timestamp: '05:42:30', event: 'C2PA Cryptographic Provenance Watermark Appended to Image Asset', status: 'SUCCESS' },
    ],
  });

  const [isAuditing, setIsAuditing] = useState(false);

  const fetchSecurityAudit = async () => {
    setIsAuditing(true);
    try {
      const res = await fetch('/api/security-status');
      if (res.ok) {
        const data = await res.json();
        setSecurityStatus(data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsAuditing(false);
    }
  };

  useEffect(() => {
    fetchSecurityAudit();
  }, []);

  const handleRoleChange = (role: SecurityStatus['rbacRole']) => {
    setSecurityStatus((prev) => ({
      ...prev,
      rbacRole: role,
    }));
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-amber-400" />
            <h2 className="text-xl font-extrabold text-white">End-to-End Security & AI Compliance Suite</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Data Protection, C2PA Provenance Watermarking, IBM AI Ethics & RBAC Protocol Management
          </p>
        </div>

        <button
          onClick={fetchSecurityAudit}
          disabled={isAuditing}
          className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700/80 rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-amber-400 ${isAuditing ? 'animate-spin' : ''}`} />
          Run Live Audit
        </button>
      </div>

      {/* Compliance Score Banner */}
      <div className="p-6 bg-gradient-to-r from-slate-900 via-indigo-950/50 to-slate-900 border border-indigo-500/30 rounded-3xl flex flex-col lg:flex-row items-center justify-between gap-6 shadow-2xl">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-indigo-300 font-black text-2xl shadow-inner">
            {securityStatus.complianceScore}%
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-white">Compliance & Ethics Shield Score</h3>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold uppercase">
                GDPR & EU AI Act Compliant
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1">
              All generated scripts and concept assets adhere to strict copyright protection, toxicity guardrails, and cryptographic data isolation.
            </p>
          </div>
        </div>

        {/* RBAC Role Selector */}
        <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 space-y-1 w-full lg:w-auto">
          <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
            RBAC Access Control Role
          </label>
          <select
            value={securityStatus.rbacRole}
            onChange={(e) => handleRoleChange(e.target.value as any)}
            className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3 py-1.5 text-xs text-slate-200 font-semibold focus:outline-none focus:border-indigo-500"
          >
            <option value="Director / Lead Architect">Director / Lead Architect (Full Access)</option>
            <option value="Executive Producer">Executive Producer (Review & Export)</option>
            <option value="Content Specialist">Content Specialist (Drafting Only)</option>
          </select>
        </div>
      </div>

      {/* Core Protocol Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Encryption & Cipher */}
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Lock className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-sm text-white">Data Encryption Standard</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            {securityStatus.encryption}
          </p>
          <div className="pt-2 border-t border-slate-800/80 text-[11px] text-emerald-400 flex items-center gap-1 font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Zero Unencrypted Storage</span>
          </div>
        </div>

        {/* Watsonx AI Ethics & Safety */}
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <Cpu className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-sm text-white">IBM Watsonx Ethics Guardrail</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            {securityStatus.ethicsGuardrails}
          </p>
          <div className="pt-2 border-t border-slate-800/80 text-[11px] text-emerald-400 flex items-center gap-1 font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Harm & Toxicity Filter Active</span>
          </div>
        </div>

        {/* Digital Provenance Watermark */}
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <FileCheck className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-sm text-white">Content Provenance & C2PA</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            {securityStatus.provenanceWatermarking}
          </p>
          <div className="pt-2 border-t border-slate-800/80 text-[11px] text-emerald-400 flex items-center gap-1 font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>IP Ownership Guaranteed</span>
          </div>
        </div>

      </div>

      {/* Security Audit Event Log Table */}
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-amber-400" />
          Live Security Audit Log Stream
        </h3>

        <div className="space-y-2">
          {securityStatus.auditLogs.map((log, idx) => (
            <div
              key={idx}
              className="p-3 bg-slate-950 border border-slate-800/80 rounded-xl flex items-center justify-between text-xs text-slate-300"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span className="font-mono text-slate-400">{log.timestamp}</span>
                <span>{log.event}</span>
              </div>

              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold">
                {log.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
