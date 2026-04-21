import React, { useState, useEffect } from 'react';
import { sampleSuppliers, sampleBudget } from './data';
import Dashboard from './components/Dashboard';
import Suppliers from './components/Suppliers';
import Budget from './components/Budget';
import Recommendations from './components/Recommendations';
import { LayoutDashboard, Building2, Calculator, Sparkles, ShieldHalf, CalendarClock } from 'lucide-react';
import { Supplier, Budget as BudgetType, BudgetEstimateProject } from './types';

export default function App() {
  const [activeModule, setActiveModule] = useState<'dashboard' | 'suppliers' | 'estimate' | 'recommendations'>('dashboard');
  
  // State
  const [suppliers, setSuppliers] = useState<Supplier[]>(() => {
    const saved = localStorage.getItem('vnbd_suppliers');
    return saved ? JSON.parse(saved) : sampleSuppliers;
  });

  const [budget, setBudget] = useState<BudgetType>(() => {
    const saved = localStorage.getItem('vnbd_budget');
    return saved ? JSON.parse(saved) : sampleBudget;
  });

  const [estimateProject, setEstimateProject] = useState<BudgetEstimateProject>(() => {
    const saved = localStorage.getItem('vnbd_estimate_project');
    return saved ? JSON.parse(saved) : { id: 'p1', tenSuKien: 'Dự án văn nghệ mới', nganSachDuKien: 0, selectedSuppliers: [] };
  });

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('vnbd_suppliers', JSON.stringify(suppliers));
  }, [suppliers]);

  useEffect(() => {
    localStorage.setItem('vnbd_budget', JSON.stringify(budget));
  }, [budget]);

  useEffect(() => {
    localStorage.setItem('vnbd_estimate_project', JSON.stringify(estimateProject));
  }, [estimateProject]);

  const toggleSelectSupplier = (supplierId: string) => {
    setEstimateProject(prev => {
      const isSelected = prev.selectedSuppliers.some(s => s.supplierId === supplierId);
      if (isSelected) {
        return {
          ...prev,
          selectedSuppliers: prev.selectedSuppliers.filter(s => s.supplierId !== supplierId)
        };
      } else {
        const supplier = suppliers.find(s => s.id === supplierId);
        if (!supplier) return prev;
        return {
          ...prev,
          selectedSuppliers: [...prev.selectedSuppliers, {
            supplierId,
            danhMuc: 'khac',
            chiPhiThoaThuan: supplier.giaTriHopDong
          }]
        };
      }
    });
  };

  const currentDate = new Date().toLocaleDateString('vi-VN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  const renderContent = () => {
    switch (activeModule) {
      case 'dashboard':
        return <Dashboard budget={budget} suppliers={suppliers} />;
      case 'suppliers':
        return (
          <Suppliers 
            suppliers={suppliers} 
            selectedSupplierIds={estimateProject.selectedSuppliers.map(s => s.supplierId)}
            onToggleSelect={toggleSelectSupplier}
          />
        );
      case 'estimate':
        return (
          <Budget 
            budget={budget} 
            estimateProject={estimateProject}
            setEstimateProject={setEstimateProject}
            suppliersList={suppliers}
          />
        );
      case 'recommendations':
        return <Recommendations />;
      default:
        return <Dashboard budget={budget} suppliers={suppliers} />;
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Tổng quan', icon: LayoutDashboard },
    { id: 'suppliers', label: 'Tìm kiếm NCC', icon: Building2 },
    { id: 'estimate', label: 'Ước tính phí', icon: Calculator },
    { id: 'recommendations', label: 'Gợi ý thông minh', icon: Sparkles },
  ] as const;

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden text-slate-800 font-sans antialiased">
      {/* Sidebar */}
      <aside className="w-64 bg-[var(--color-army-dark)] text-white flex flex-col shrink-0">
        <div className="p-6 border-b border-green-800 flex items-center gap-3">
          <div className="w-10 h-10 bg-[var(--color-gold)] rounded flex items-center justify-center shrink-0">
            <ShieldHalf className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight uppercase">EVENT<br/>HUB</h1>
          </div>
        </div>
        
        <nav className="flex-1 py-4 space-y-0 text-sm font-medium">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeModule === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveModule(item.id)}
                className={`w-full flex items-center gap-3 px-6 py-3 cursor-pointer transition-colors
                  ${isActive 
                    ? 'bg-[var(--color-gold)]/20 border-l-4 border-[var(--color-gold)] text-white' 
                    : 'border-l-4 border-transparent text-slate-300 hover:bg-green-800'
                  }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-[var(--color-gold)]' : 'text-slate-400'}`} />
                <span className={isActive ? 'font-medium' : ''}>{item.label}</span>
              </button>
            )
          })}
        </nav>
        
        <div className="p-6 bg-green-900 bg-opacity-40 m-4 rounded-lg">
          <p className="text-xs text-green-300 uppercase tracking-widest mb-1">Hệ Thống</p>
          <p className="text-sm font-semibold text-[var(--color-gold)]">Ước Tính NCC v1.0</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col bg-slate-50 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between shrink-0">
          <div>
            <p className="text-xs font-bold text-[var(--color-army-dark)] uppercase">BỘ TƯ LỆNH QUÂN KHU 7</p>
            <h2 className="text-lg font-bold text-slate-800">
              {navItems.find(i => i.id === activeModule)?.label}
            </h2>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-xs text-slate-500 uppercase">Hôm nay</p>
              <p className="text-sm font-bold text-slate-900">{currentDate}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
              <CalendarClock className="w-6 h-6 text-[var(--color-army-dark)]" />
            </div>
          </div>
        </header>

        {/* Dynamic View */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto h-full">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
}
