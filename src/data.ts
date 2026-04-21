import { Supplier, Budget } from './types';

export const sampleSuppliers: Supplier[] = [
  {
    id: 's1',
    tenCongTy: 'Công ty Sự kiện Ánh Dương',
    nguoiDaiDien: 'Lê Minh',
    soDienThoai: '0901234567',
    email: 'minh@anhduong.vn',
    diaChi: '123 Điện Biên Phủ, Hà Nội',
    loaiDichVu: 'anh_sang',
    hopDongSo: 'HD-2024-001',
    giaTriHopDong: 25000000,
    trangThaiHopDong: 'da_ky',
    danhGia: 5,
    ghiChu: 'Đối tác uy tín, thường xuyên hợp tác',
    lichSuHopTac: ['Chào mừng Quốc khánh 2/9', 'Hội diễn toàn quân 2023']
  },
  {
    id: 's2',
    tenCongTy: 'Âm thanh Việt Pro',
    nguoiDaiDien: 'Trần Cường',
    soDienThoai: '0912345678',
    email: 'cuong@vietpro.com',
    diaChi: '45 Nguyễn Trãi, Hà Nội',
    loaiDichVu: 'am_thanh',
    hopDongSo: 'HD-2024-002',
    giaTriHopDong: 30000000,
    trangThaiHopDong: 'da_ky',
    danhGia: 4,
    ghiChu: 'Chất lượng loa tốt nhưng kỹ thuật viên đến hơi muộn',
    lichSuHopTac: ['Kỷ niệm ngày truyền thống Lữ đoàn']
  },
  {
    id: 's3',
    tenCongTy: 'Xưởng in Sao Vàng',
    nguoiDaiDien: 'Nguyễn Hoa',
    soDienThoai: '0987654321',
    email: 'in@saovang.vn',
    diaChi: '78 Lê Duẩn, Hà Nội',
    loaiDichVu: 'khac',
    hopDongSo: 'HD-2024-003',
    giaTriHopDong: 5000000,
    trangThaiHopDong: 'dam_phan',
    danhGia: 0,
    ghiChu: 'Chuyên in ấn backdrop, banner',
    lichSuHopTac: []
  },
  {
    id: 's4',
    tenCongTy: 'Catering Hương Việt',
    nguoiDaiDien: 'Phạm Hương',
    soDienThoai: '0934567812',
    email: 'order@huongviet.vn',
    diaChi: '23 Khuất Duy Tiến, Hà Nội',
    loaiDichVu: 'catering',
    hopDongSo: '',
    giaTriHopDong: 15000000,
    trangThaiHopDong: 'dam_phan',
    danhGia: 4,
    ghiChu: 'Nấu ăn ngon, phục vụ chuyên nghiệp',
    lichSuHopTac: ['Tiep khach doan Kiem tra']
  },
  {
    id: 's5',
    tenCongTy: 'Trang phục biểu diễn Hà Thành',
    nguoiDaiDien: 'Đinh Lộc',
    soDienThoai: '0967891234',
    email: 'loc@trangphuc.vn',
    diaChi: '89 Mai Dịch, Hà Nội',
    loaiDichVu: 'trang_phuc',
    hopDongSo: 'HD-2024-005',
    giaTriHopDong: 12000000,
    trangThaiHopDong: 'da_ky',
    danhGia: 5,
    ghiChu: 'Trang phục lính rất đẹp và mới',
    lichSuHopTac: ['Hội diễn Giai điệu tự hào']
  }
];

export const sampleBudget: Budget = {
  tongNganSach: 150000000,
  cacHangMuc: [
    {
      id: 'b1',
      tenHangMuc: 'Thuê thiết bị âm thanh',
      danhMuc: 'thiet_bi',
      soTienDuTru: 35000000,
      soTienThucChi: 30000000,
      trangThai: 'da_duyet',
      ngayChi: '2024-11-15',
      nguoiDuyet: 'Đ/c Trưởng ban',
      hinhThucThanhToan: 'Chuyển khoản',
      ghiChu: ''
    },
    {
      id: 'b2',
      tenHangMuc: 'Thuê thiết bị ánh sáng',
      danhMuc: 'thiet_bi',
      soTienDuTru: 30000000,
      soTienThucChi: 25000000,
      trangThai: 'da_duyet',
      ngayChi: '2024-11-15',
      nguoiDuyet: 'Đ/c Trưởng ban',
      hinhThucThanhToan: 'Chuyển khoản',
      ghiChu: ''
    }
  ]
};
