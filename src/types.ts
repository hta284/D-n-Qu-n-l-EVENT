export type SupplierServiceType = 'am_thanh' | 'anh_sang' | 'san_khau' | 'trang_phuc' | 'catering' | 'van_chuyen' | 'khac';
export type ContractStatus = 'dam_phan' | 'da_ky' | 'huy';

export interface Supplier {
  id: string;
  tenCongTy: string;
  nguoiDaiDien: string;
  soDienThoai: string;
  email: string;
  diaChi: string;
  loaiDichVu: SupplierServiceType;
  hopDongSo: string;
  giaTriHopDong: number;
  trangThaiHopDong: ContractStatus;
  danhGia: number;
  ghiChu: string;
  lichSuHopTac: string[];
}

export type BudgetItemStatus = 'du_tru' | 'da_duyet' | 'da_chi' | 'huy';
export type BudgetItemCategory = 'nhan_su' | 'thiet_bi' | 'san_khau' | 'truyen_thong' | 'di_chuyen' | 'khac';

export interface BudgetItem {
  id: string;
  tenHangMuc: string;
  danhMuc: BudgetItemCategory;
  soTienDuTru: number;
  soTienThucChi: number;
  trangThai: BudgetItemStatus;
  ngayChi: string;
  nguoiDuyet: string;
  hinhThucThanhToan: string;
  ghiChu: string;
}

export interface Budget {
  tongNganSach: number;
  cacHangMuc: BudgetItem[];
}

export interface SelectedSupplier {
  supplierId: string;
  danhMuc: BudgetItemCategory;
  chiPhiThoaThuan: number;
}

export interface BudgetEstimateProject {
  id: string;
  tenSuKien: string;
  nganSachDuKien: number;
  selectedSuppliers: SelectedSupplier[];
}
