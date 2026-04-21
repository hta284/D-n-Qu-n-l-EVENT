import React, { useMemo } from 'react';
import { Budget, Supplier } from '../types';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { Building2, Calculator, BadgeCheck, AlertCircle } from 'lucide-react';

interface Props {
  budget: Budget;
  suppliers: Supplier[];
}

export default function Dashboard({ budget, suppliers }: Props) {
  const totalSpent = budget.cacHangMuc.reduce((sum, item) => sum + item.soTienThucChi, 0);
  const totalPlanned = budget.cacHangMuc.reduce((sum, item) => sum + item.soTienDuTru, 0);
  const totalBudget = budget.tongNganSach;
  const spentPercent = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;

  const supplierStats = useMemo(() => {
    const signed = suppliers.filter(s => s.trangThaiHopDong === 'da_ky').length;
    const nego = suppliers.filter(s => s.trangThaiHopDong === 'dam_phan').length;
    return { total: suppliers.length, signed, nego };
  }, [suppliers]);

  const pieData = [
    { name: 'Đã ký', value: supplierStats.signed, color: '#2D6A4F' },
    { name: 'Đàm phán', value: supplierStats.nego, color: '#B8860B' }
  ];

  return (
    <div className="space-y-6">
      {/* Thống kê nhanh */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-5 rounded-xl border border-slate-200 custom-shadow flex flex-col justify-between">
          <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Tổng Nhà Cung Cấp</p>
          <div className="flex items-end justify-between">
            <span className="text-3xl font-black text-[var(--color-army-dark)]">{supplierStats.total}</span>
            <Building2 className="w-10 h-10 text-slate-100" />
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 custom-shadow flex flex-col justify-between">
          <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Hợp đồng đã ký</p>
          <div className="flex items-end justify-between">
            <span className="text-3xl font-black text-green-600">{supplierStats.signed}</span>
            <BadgeCheck className="w-10 h-10 text-green-50" />
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 custom-shadow flex flex-col justify-between">
          <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Đang đàm phán</p>
          <div className="flex items-end justify-between">
            <span className="text-3xl font-black text-[var(--color-gold)]">{supplierStats.nego}</span>
            <span className="text-xs font-medium px-2 py-1 bg-amber-50 text-amber-600 rounded">Pending</span>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 custom-shadow flex flex-col justify-between">
          <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Trạng thái NS</p>
          <div className="flex items-end justify-between">
            <span className={`text-xl font-black ${totalSpent > totalBudget ? 'text-red-600' : 'text-green-600'}`}>
              {totalSpent > totalBudget ? 'Vượt hạn mức' : 'Trong tầm kiểm soát'}
            </span>
            <Calculator className="w-8 h-8 text-slate-100" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tỷ lệ hợp đồng */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 custom-shadow col-span-1 flex flex-col">
          <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
            <svg className="w-5 h-5 text-[var(--color-gold)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"></path></svg>
            Tình Trạng Hợp Đồng
          </h3>
          <div className="flex-1 min-h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie 
                  data={pieData} 
                  cx="50%" 
                  cy="50%" 
                  innerRadius={60} 
                  outerRadius={80} 
                  paddingAngle={5} 
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'}}
                  itemStyle={{color: '#1e293b', fontWeight: 'bold'}}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-4 text-sm mt-4">
            {pieData.map(item => (
              <div key={item.name} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-slate-600 font-bold text-xs">{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Ngân sách */}
        <div className="col-span-1 lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 custom-shadow flex flex-col">
            <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
              <svg className="w-5 h-5 text-[var(--color-gold)]" fill="currentColor" viewBox="0 0 20 20"><path d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z" /><path d="M12 2.252A8.001 8.001 0 0117.748 8H12V2.252z" /></svg>
              Ngân Sách Tổng Thể
            </h3>
            <div className="flex-1 flex flex-col justify-center">
              <div className="mb-8">
                 <div className="flex justify-between items-end mb-2">
                    <span className="text-xs font-bold text-slate-500 uppercase">Thực chi hiện tại</span>
                    <span className="text-lg font-black text-[var(--color-army-dark)]">{totalSpent.toLocaleString('vi-VN')}đ</span>
                 </div>
                 <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full relative transition-all ${totalSpent > totalBudget ? 'bg-red-500' : 'bg-[var(--color-army-dark)]'}`} style={{ width: `${Math.min(spentPercent, 100)}%` }}>
                       <div className="absolute inset-0 bg-[var(--color-gold)] opacity-20"></div>
                    </div>
                 </div>
                 <div className="flex justify-between mt-2 text-[10px] font-bold text-slate-400">
                    <span>0 VNĐ</span>
                    <span>HẠN MỨC: {totalBudget.toLocaleString('vi-VN')} VNĐ</span>
                 </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-slate-50 rounded-lg">
                  <p className="text-[10px] text-slate-500 font-bold uppercase">Chưa thanh toán</p>
                  <p className="text-sm font-bold text-slate-700">{(totalPlanned - totalSpent).toLocaleString('vi-VN')}đ</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <p className="text-[10px] text-slate-500 font-bold uppercase">Hiệu suất sử dụng</p>
                  <p className="text-sm font-bold text-[var(--color-gold)]">{spentPercent.toFixed(1)}%</p>
                </div>
              </div>
            </div>
          </div>

          {/* Ghi chú & Cảnh báo */}
          <div className="bg-slate-800 rounded-xl border border-slate-700 custom-shadow p-6 flex flex-col text-white">
            <h3 className="font-bold text-white mb-6 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-[var(--color-gold)]" />
              Thông báo hệ thống
            </h3>
            <div className="space-y-4 flex-1 overflow-y-auto">
              {totalSpent > totalBudget && (
                <div className="bg-red-500/20 border border-red-500/30 p-3 rounded-lg flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-red-500 mt-1.5 shrink-0" />
                  <p className="text-xs font-medium text-red-200">Ngân sách thực tế đã vượt ngưỡng cho phép. Cần rà soát các hợp đồng đàm phán.</p>
                </div>
              )}
              <div className="bg-green-500/20 border border-green-500/30 p-3 rounded-lg flex gap-3">
                <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5 shrink-0" />
                <p className="text-xs font-medium text-green-200">Có {supplierStats.nego} nhà cung ứng đang chờ phản hồi đàm phán hợp đồng.</p>
              </div>
              <div className="bg-[var(--color-gold)]/20 border border-[var(--color-gold)]/30 p-3 rounded-lg flex gap-3">
                <div className="w-2 h-2 rounded-full bg-[var(--color-gold)] mt-1.5 shrink-0" />
                <p className="text-xs font-medium text-amber-100">Hệ thống gợi ý thông minh đã sẵn sàng cho các hạng mục Sân khấu/Âm thanh.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
