import React, { useState } from 'react';
import { Supplier } from '../types';
import { Search, Phone, Mail, Star, MapPin, Building2, Tag, Check, Plus } from 'lucide-react';

interface Props {
  suppliers: Supplier[];
  selectedSupplierIds: string[];
  onToggleSelect: (id: string) => void;
}

const statusColor: Record<string, string> = {
  dam_phan: 'bg-amber-100 text-amber-700 border-amber-200',
  da_ky: 'bg-green-100 text-green-700 border-green-200',
  huy: 'bg-red-100 text-red-700 border-red-200'
};

export default function Suppliers({ suppliers, selectedSupplierIds, onToggleSelect }: Props) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSuppliers = suppliers.filter(s => 
    s.tenCongTy.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.loaiDichVu.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalValue = suppliers.reduce((sum, s) => sum + s.giaTriHopDong, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between gap-4 bg-white p-5 rounded-xl border border-slate-200 custom-shadow mb-6">
        <div>
          <h2 className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Giá trị hệ thống NCC</h2>
          <p className="text-2xl font-black text-[var(--color-army-dark)] mt-1">{totalValue.toLocaleString('vi-VN')} đ</p>
        </div>
        <div className="flex items-end gap-3">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Tìm nhà cung cấp..." 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-[var(--color-army-dark)] outline-none text-sm transition-all text-slate-800 placeholder-slate-400 font-medium"
            />
          </div>
          <button className="bg-[var(--color-army-dark)] hover:bg-[var(--color-army-light)] text-white px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-colors shadow-sm">
            Thêm mới
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredSuppliers.map(supplier => {
          const isSelected = selectedSupplierIds.includes(supplier.id);
          return (
            <div key={supplier.id} className={`bg-white rounded-xl border transition-all flex flex-col custom-shadow hover:shadow-md ${isSelected ? 'ring-2 ring-[var(--color-gold)] border-transparent' : 'border-slate-200'}`}>
              <div className="p-6 flex-1">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-[var(--color-gold)]/10 flex items-center justify-center text-[var(--color-gold)]">
                      <Building2 className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800 leading-tight">{supplier.tenCongTy}</h3>
                      <p className="text-xs text-slate-500 italic mt-0.5">{supplier.nguoiDaiDien}</p>
                    </div>
                  </div>
                  <div className={`text-[10px] font-black px-2 py-1 uppercase tracking-wider rounded ${statusColor[supplier.trangThaiHopDong]}`}>
                    {supplier.trangThaiHopDong.replace('_', ' ')}
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-sm text-slate-600 gap-2 font-medium">
                    <Tag className="w-4 h-4 text-slate-400" />
                    <span className="capitalize">{supplier.loaiDichVu.replace('_', ' ')}</span>
                  </div>
                  <div className="flex items-center text-sm text-slate-600 gap-2 font-medium">
                    <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                    <span className="line-clamp-1">{supplier.diaChi}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center bg-slate-50 border border-slate-100 p-4 rounded-xl mb-6">
                  <div>
                    <p className="text-[10px] uppercase font-bold text-slate-500 mb-1">Đơn giá ước tính</p>
                    <p className="font-black text-[var(--color-army-dark)]">{supplier.giaTriHopDong > 0 ? `${supplier.giaTriHopDong.toLocaleString('vi-VN')} đ` : 'Chưa cập nhật'}</p>
                  </div>
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star 
                        key={star} 
                        className={`w-4 h-4 ${star <= supplier.danhGia ? 'text-[var(--color-gold)] fill-[var(--color-gold)]' : 'text-slate-200'}`} 
                      />
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button 
                    onClick={() => onToggleSelect(supplier.id)}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all shadow-sm
                      ${isSelected 
                        ? 'bg-amber-100 text-amber-700 border border-amber-200' 
                        : 'bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200'
                      }`}
                  >
                    {isSelected ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    {isSelected ? 'Đã chọn' : 'Thêm vào dự trù'}
                  </button>
                  <div className="flex gap-2 shrink-0">
                    <a href={`tel:${supplier.soDienThoai}`} className="w-10 h-10 flex items-center justify-center border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors">
                      <Phone className="w-4 h-4 text-slate-400" />
                    </a>
                    <a href={`mailto:${supplier.email}`} className="w-10 h-10 flex items-center justify-center border border-[var(--color-army-dark)] bg-[var(--color-army-dark)] text-white rounded-lg hover:bg-[var(--color-army-light)] transition-colors">
                      <Mail className="w-4 h-4 text-white/70" />
                    </a>
                  </div>
                </div>
              </div>
              
              {supplier.ghiChu && (
                <div className="px-6 py-4 border-t border-slate-100 bg-amber-50/50 rounded-b-xl">
                   <p className="text-xs text-amber-800 line-clamp-2 leading-relaxed"><strong>Ghi chú:</strong> {supplier.ghiChu}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
