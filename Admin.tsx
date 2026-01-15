import React from 'react';
import { CorporateData } from './types.ts';

interface AdminProps {
  content: CorporateData;
}

const Admin: React.FC<AdminProps> = ({ content }) => {
  return (
    <div className="min-h-screen bg-slate-100 pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-black text-slate-900">Dashboard de Control 2026</h1>
            <p className="text-slate-500">Gestión de activos GrowPoland Investment.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          {[
            { label: 'Ingresos Totales', val: '€1.8M', growth: '+15%', color: 'blue' },
            { label: 'Pedidos Activos', val: '3,120', growth: '+8%', color: 'green' },
            { label: 'Tasa de Conversión', val: '4.1%', growth: '+0.5%', color: 'indigo' },
          ].map((s, i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 block">{s.label}</span>
              <div className="flex items-end justify-between">
                <span className="text-2xl font-black text-slate-900">{s.val}</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-100 text-green-700">
                  {s.growth}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
            <h3 className="font-bold text-slate-900 uppercase text-xs tracking-widest">Marcas Activas</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-[10px] uppercase font-bold text-slate-400 border-b border-slate-100">
                <tr>
                  <th className="px-6 py-4">Marca</th>
                  <th className="px-6 py-4">Estado</th>
                  <th className="px-6 py-4">Ventas (Mensual)</th>
                </tr>
              </thead>
              <tbody>
                {content.brands.map(brand => (
                  <tr key={brand.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                    <td className="px-6 py-4 font-bold text-slate-900">{brand.name}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[10px] rounded uppercase font-bold">Activo</span>
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-900">€52,400</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;