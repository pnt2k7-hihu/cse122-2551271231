(function () {
  'use strict';

  var form = document.getElementById('form-lich');
  var oNgay = document.getElementById('nhap-ngay');
  var oThang = document.getElementById('nhap-thang');
  var oNam = document.getElementById('nhap-nam');
  var thongBaoLoi = document.getElementById('thong-bao-loi');

  var elNam = document.getElementById('nam');
  var elThang = document.getElementById('thang');
  var elNgay = document.getElementById('ngay');
  var elThu = document.getElementById('thu');
  var elChao = document.getElementById('loi-chao');

  // Bộ định dạng bản địa: lấy tên thứ trong tuần bằng tiếng Việt
  var dinhDangThu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

  function vietHoaChuDau(s) {
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  // Tạo Date theo (năm, tháng, ngày); trả về null nếu ngày không tồn tại (vd 31/02)
  function taoNgay(nam, thang, ngay) {
    var d = new Date(2000, 0, 1);
    d.setFullYear(nam, thang - 1, ngay); // tránh lỗi năm 0-99 bị đổi thành 19xx
    if (d.getFullYear() !== nam || d.getMonth() !== thang - 1 || d.getDate() !== ngay) {
      return null;
    }
    return d;
  }

  // Lời chào theo giờ thực tế của máy tính
  function loiChaoTheoGio(gio) {
    if (gio < 12) return 'Chào buổi sáng!';
    if (gio < 18) return 'Chào buổi chiều!';
    return 'Chào buổi tối!';
  }

  function hienThiTo(d) {
    elNam.textContent = d.getFullYear();
    elThang.textContent = 'Tháng ' + (d.getMonth() + 1);
    elNgay.textContent = d.getDate();
    elThu.textContent = vietHoaChuDau(dinhDangThu.format(d));
  }

  function baoLoi(thongDiep, oSai) {
    [oNgay, oThang, oNam].forEach(function (o) { o.classList.remove('sai'); });
    if (oSai) oSai.classList.add('sai');
    thongBaoLoi.textContent = thongDiep;
    thongBaoLoi.hidden = !thongDiep;
  }

  function xuLy() {
    var ngay = parseInt(oNgay.value, 10);
    var thang = parseInt(oThang.value, 10);
    var nam = parseInt(oNam.value, 10);

    if (isNaN(ngay) || ngay < 1 || ngay > 31) {
      baoLoi('Ngày phải là số từ 1 đến 31.', oNgay);
      return;
    }
    if (isNaN(thang) || thang < 1 || thang > 12) {
      baoLoi('Tháng phải là số từ 1 đến 12.', oThang);
      return;
    }
    if (isNaN(nam) || nam < 1 || nam > 9999) {
      baoLoi('Năm phải là số từ 1 đến 9999.', oNam);
      return;
    }

    var d = taoNgay(nam, thang, ngay);
    if (!d) {
      baoLoi('Ngày ' + ngay + '/' + thang + '/' + nam + ' không tồn tại.', oNgay);
      return;
    }

    baoLoi('', null);
    hienThiTo(d);
  }

  // Bấm "In lịch": chặn tải lại trang và cập nhật tờ lịch ngay
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    xuLy();
  });

  // Khởi tạo: hiển thị ngày hôm nay và lời chào theo giờ hệ thống
  var homNay = new Date();
  oNgay.value = homNay.getDate();
  oThang.value = homNay.getMonth() + 1;
  oNam.value = homNay.getFullYear();
  hienThiTo(homNay);
  elChao.textContent = loiChaoTheoGio(homNay.getHours());
})();
