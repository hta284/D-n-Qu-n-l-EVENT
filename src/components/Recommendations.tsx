import React, { useState } from 'react';
import { Sparkles, Search, CheckCircle2, AlertCircle } from 'lucide-react';
import { sampleSuppliers } from '../data';
import { Supplier, SupplierServiceType } from '../types';

const Recommendations: React.FC = () => {
  const [targetBudget, setTargetBudget] = useState<number>(0);
  const [requiredServices, setRequiredServices] = useState<SupplierServiceType[]>([]);
  const [suggestions, setSuggestions] = useState<Supplier[]>([]);

  const serviceOptions: { value: SupplierServiceType; label: string }[] = [
    { value: 'am_thanh', label: 'Âm thanh' },
    { value: 'anh_sang', label: 'Ánh sáng' },
    { value: 'san_khau', label: 'Sân khấu' },
    { value: 'catering', label: 'Catering' },
    { value: 'trang_phuc', label: 'Trang phục' },
    { value: 'khac', label: 'Khác' },
  ];

  const handleToggleService = (service: SupplierServiceType) => {
    setRequiredServices(prev => 
      prev.includes(service) 
        ? prev.filter(s => s !== service) 
        : [...prev, service]
    );
  };

  const findSuggestions = () => {
    if (targetBudget <= 0 || requiredServices.length === 0) return;

    // Logic for rule-based suggestion: 
    // Filter suppliers that match the required services
    // prioritize those with higher ratings and within a reasonable "estimated" cost 
    // (for simplicity in this sample, we just filter by type and rating)
    
    const matched = sampleSuppliers.filter(s => 
      requiredServices.includes(s.loaiDichVu)
    ).sort((a, b) => b.danhGia - a.danhGia);
    
    setSuggestions(matched);
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-8 rounded-2xl border border-slate-200 custom-shadow">
        <div className="flex items-center gap-3 mb-6">
          <Sparkles className="w-6 h-6 text-[var(--color-gold)]" />
          <h2 className="text-xl font-bold text-slate-800">Gợi Ý Nhà Cung Ứng Thông Minh</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">
                Ngân sách dự kiến (VNĐ)
              </label>
              <div className="relative">
                <input 
                  type="number"
                  value={targetBudget || ''}
                  onChange={(e) => setTargetBudget(Number(e.target.value))}
                  placeholder="Nhập số tiền..."
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[var(--color-army-dark)] outline-none text-lg font-bold"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">đ</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">
                Các dịch vụ cần thiết
              </label>
              <div className="grid grid-cols-2 gap-3">
                {serviceOptions.map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => handleToggleService(opt.value)}
                    className={`px-4 py-3 rounded-xl border text-sm font-bold transition-all flex items-center justify-between
                      ${requiredServices.includes(opt.value)
                        ? 'border-[var(--color-army-dark)] bg-[var(--color-army-dark)] text-white'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                      }`}
                  >
                    {opt.label}
                    {requiredServices.includes(opt.value) && <CheckCircle2 className="w-4 h-4" />}
                  </button>
                ))}
              </div>
            </div>

            <button 
              onClick={findSuggestions}
              disabled={targetBudget <= 0 || requiredServices.length === 0}
              className="w-full bg-[var(--color-gold)] hover:bg-[var(--color-gold-light)] text-[var(--color-army-dark)] py-4 rounded-xl font-black text-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              TÌM KIẾM GỢI Ý PHÙ HỢP
            </button>
          </div>

          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 h-full flex flex-col justify-center text-center">
            {suggestions.length === 0 ? (
              <div className="space-y-4">
                <Search className="w-16 h-16 text-slate-200 mx-auto" />
                <p className="text-slate-400 font-medium italic">
                  Nhập ngân sách và chọn dịch vụ để xem danh sách gợi ý tốt nhất từ hệ thống.
                </p>
              </div>
            ) : (
              <div className="space-y-4 overflow-y-auto max-h-[400px] pr-2 text-left">
                <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-4">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  Chúng tôi tìm thấy {suggestions.length} gợi ý phù hợp:
                </h3>
                {suggestions.map(s => (
                  <div key={s.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-slate-800">{s.tenCongTy}</h4>
                        <p className="text-xs text-slate-500">{s.diaChi}</p>
                      </div>
                      <span className="text-[10px] font-black bg-amber-50 text-[var(--color-gold)] px-2 py-1 rounded uppercase tracking-wider shrink-0">
                        {s.danhGia} ⭐
                      </span>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <p className="text-xs font-bold text-slate-600 uppercase">
                        {s.loaiDichVu.replace('_', ' ')}
                      </p>
                      <p className="text-sm font-black text-[var(--color-army-dark)]">
                        ~{s.giaTriHopDong.toLocaleString('vi-VN')} đ
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-200 p-6 rounded-2xl flex items-start gap-4">
        <AlertCircle className="w-6 h-6 text-amber-600 shrink-0 mt-1" />
        <div className="text-sm text-amber-800 leading-relaxed font-medium">
          <strong>Lưu ý:</strong> Hệ thống gợi ý dựa trên lịch sử hợp tác, đánh giá của chuyên gia và thông số kỹ thuật của nhà cung ứng. Kết quả chỉ mang tính chất tham khảo cho bước chuẩn bị dự trù ngân sách sơ bộ.
        </div>
      </div>
    </div>
  );
};

export default Recommendations;
