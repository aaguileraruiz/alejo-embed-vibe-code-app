"use client";

import { useState } from "react";
import { useUser } from "../context/UserContext";
import CompanyLogo from "../components/CompanyLogo";

export default function LoginPage() {
  const { login } = useUser();
  const [externalId, setExternalId] = useState("");
  const [name, setName] = useState("");
  const [brandInput, setBrandInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (externalId && name) {
      const brand = brandInput
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      login(externalId, name, brand.length ? brand : undefined);
    }
  };

  // Demo helper to pre-fill form
  const fillDemoUser = (role: string) => {
    if (role === 'HQ') {
      setName('Headquarters');
      setExternalId('hq@example.com');
      setBrandInput('');
    } else {
      setName('Regional Manager');
      setExternalId('regional@example.com');
      setBrandInput('');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-bg">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md border border-gray-100">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-brand-primary/10 rounded-full flex items-center justify-center mb-4">
            <CompanyLogo className="w-10 h-10 text-brand-primary" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Sign In</h1>
          <p className="text-sm text-gray-500 mt-1">Analytics Portal Demo</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Full Name (Simulates RLS Role)
            </label>
            <input
              type="text"
              id="name"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-primary outline-none transition-all"
              placeholder="e.g. John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="brand" className="block text-sm font-medium text-gray-700 mb-1">
              Brand (multi-option, comma-separated)
            </label>
            <input
              type="text"
              id="brand"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-primary outline-none transition-all"
              placeholder="e.g. Acme, Beta"
              value={brandInput}
              onChange={(e) => setBrandInput(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="externalId" className="block text-sm font-medium text-gray-700 mb-1">
              External ID (Email)
            </label>
            <input
              type="email"
              id="externalId"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-primary outline-none transition-all"
              placeholder="e.g. user@example.com"
              value={externalId}
              onChange={(e) => setExternalId(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-brand-primary text-white font-bold py-3 rounded-full hover:bg-brand-secondary transition-colors shadow-sm mt-2"
          >
            Sign In
          </button>
        </form>
        
        {/* Quick links for demo speed */}
        <div className="mt-6 flex flex-col gap-2 text-center">
           <p className="text-xs text-gray-400">Quick fill for demo:</p>
           <div className="flex gap-2 justify-center">
             <button onClick={() => fillDemoUser('HQ')} className="text-xs text-brand-primary hover:underline">Headquarters (All Data)</button>
             <span className="text-gray-300">|</span>
             <button onClick={() => fillDemoUser('Region')} className="text-xs text-brand-primary hover:underline">Manager (Restricted Data)</button>
           </div>
        </div>
      </div>
    </div>
  );
}