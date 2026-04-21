import React from 'react';
import { Budget as BudgetType, BudgetEstimateProject, Supplier } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AlertCircle, LayoutList, Building2, Trash2 } from 'lucide-react';

interface Props {
  budget: BudgetType;
  estimateProject: BudgetEstimateProject;
  setEstimateProject: React.Dispatch<React.SetStateAction<BudgetEstimateProject>>;
  suppliersList: Supplier[];
}

export default function Budget({ budget, estimateProject, setEstimateProject, suppliersList }: Props) {
  const tongDuTru = budget.cacHangMuc.reduce((sum, item) => sum + item.soTienDuTru, 0);
  const tongThucChi = budget.cacHangMuc.reduce((sum, item) => sum + item.soTienThucChi, 0);
  
  const estimateTotal = estimateProject.selectedSuppliers.reduce((sum, s) => sum + s.chiPhiThoaThuan, 0);
  const combinedTotal = tongThucChi + estimateTotal;
  const vuotNganSach = combinedTotal > budget.tongNganSach;

  const chartData = [
    { name: 'Thực chi hiện tại', value: tongThucChi },
    { name: 'Dự thảo NCC mới', value: estimateTotal },
    { name: 'Ngân sách cấp', value: budget.tongNganSach }
  ];

  const handleRemoveFromEstimate = (supplierId: string) => {
    setEstimateProject(prev => ({
      ...prev,
      selectedSuppliers: prev.selectedSuppliers.filter(s => s.supplierId !== supplierId)
    }));
  };

  return (
    <div className="space-y-6">
      {vuotNganSach && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-xl flex items-start gap-3 shadow-sm">
          <AlertCircle className="w-5 h-5 text-red-500 mt-0.5 shrink-0" />
          <div>
            <h3 className="text-red-800 font-bold mb-1">Cảnh báo vượt hạn mức dự kiến!</h3>
            <p className="text-red-700 text-sm font-medium">Nếu chốt các nhà cung ứng đã chọn, tổng chi phí ({combinedTotal.toLocaleString('vi-VN')} đ) sẽ vượt ngân sách cấp.</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 custom-shadow col-span-1">
          <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Ngân sách cấp</p>
          <p className="text-2xl font-black text-slate-800">{budget.tongNganSach.toLocaleString('vi-VN')} đ</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 custom-shadow col-span-1">
          <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Thực chi hiện có</p>
          <p className="text-2xl font-black text-slate-800">{tongThucChi.toLocaleString('vi-VN')} đ</p>
        </div>
        <div className="bg-amber-50 p-5 rounded-xl border border-amber-200 custom-shadow col-span-1">
          <p className="text-amber-600 text-xs font-bold uppercase tracking-wider mb-2">Ước tính NCC mới</p>
          <p className="text-2xl font-black text-amber-700">{estimateTotal.toLocaleString('vi-VN')} đ</p>
        </div>
        <div className={`p-5 rounded-xl custom-shadow col-span-1 text-white relative overflow-hidden ${vuotNganSach ? 'bg-red-600' : 'bg-[var(--color-army-dark)]'}`}>
          <div className="absolute inset-0 bg-white opacity-10"></div>
          <div className="relative z-10">
            <p className="text-white/70 text-xs font-bold uppercase tracking-wider mb-2">Khả năng còn lại</p>
            <p className="text-2xl font-black text-white">{(budget.tongNganSach - combinedTotal).toLocaleString('vi-VN')} đ</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Section 1: Draft Suppliers */}
          <div className="bg-white rounded-xl border border-slate-200 custom-shadow overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-amber-50/30">
              <div className="flex items-center gap-2 text-slate-800 font-bold">
                <Building2 className="w-5 h-5 text-amber-600" />
                Dự thảo Nhà Cung Ứng đã chọn ({estimateProject.selectedSuppliers.length})
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-white text-slate-400 text-[10px] uppercase font-black tracking-widest border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-4">Nhà cung ứng</th>
                    <th className="px-6 py-4">Chi phí đàm phán</th>
                    <th className="px-6 py-4 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {estimateProject.selectedSuppliers.map(item => {
                    const supplier = suppliersList.find(s => s.id === item.supplierId);
                    return (
                      <tr key={item.supplierId} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4">
                          <p className="font-bold text-slate-800 text-sm">{supplier?.tenCongTy || 'N/A'}</p>
                          <p className="text-xs text-slate-500 capitalize italic">{supplier?.loaiDichVu.replace('_', ' ')}</p>
                        </td>
                        <td className="px-6 py-4 text-sm font-black text-slate-800">
                          {item.chiPhiThoaThuan.toLocaleString('vi-VN')} đ
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button 
                            onClick={() => handleRemoveFromEstimate(item.supplierId)}
                            className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                  {estimateProject.selectedSuppliers.length === 0 && (
                    <tr>
                      <td colSpan={3} className="px-6 py-12 text-center text-slate-400 italic">
                        Chưa chọn nhà cung ứng nào từ danh sách.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Section 2: Fixed Items */}
          <div className="bg-white rounded-xl border border-slate-200 custom-shadow overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <div className="flex items-center gap-2 text-slate-800 font-bold">
                <LayoutList className="w-5 h-5 text-[var(--color-army-dark)]" />
                Các hạng mục đã chi / đã duyệt
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-white text-slate-400 text-[10px] uppercase font-black tracking-widest border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-4">Hạng mục</th>
                    <th className="px-6 py-4 text-right">Số tiền</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {budget.cacHangMuc.map(item => (
                    <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <p className="font-bold text-slate-800 text-sm">{item.tenHangMuc}</p>
                        <p className="text-[10px] uppercase font-black text-slate-400">{item.trangThai.replace('_', ' ')}</p>
                      </td>
                      <td className="px-6 py-4 text-right text-sm font-bold text-slate-700">
                        {item.soTienThucChi > 0 ? item.soTienThucChi.toLocaleString('vi-VN') : item.soTienDuTru.toLocaleString('vi-VN')} đ
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 custom-shadow flex flex-col h-fit sticky top-6">
          <h3 className="text-slate-800 font-bold mb-6">So sánh Ngân sách</h3>
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" tick={{fontSize: 10, fill: '#64748b', fontWeight: 600}} width={100} />
                <Tooltip formatter={(value: number) => `${value.toLocaleString('vi-VN')} đ`} />
                <Bar 
                  dataKey="value" 
                  radius={[0, 4, 4, 0]}
                  fill={(data) => data.payload.name === 'Ngân sách cấp' ? '#cbd5e1' : data.payload.name === 'Dự thảo NCC mới' ? '#B8860B' : '#1B4332'}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
            <p className="text-xs text-slate-500 font-medium leading-relaxed italic">
              * Biểu đồ so sánh giữa ngân sách được cấp và sự kết hợp giữa các khoản đã chi thực tế cùng các dự thảo từ nhà cung ứng mới.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
