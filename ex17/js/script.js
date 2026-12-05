(function () {
  'use strict';

  var form = document.getElementById('form-dk');
  var hoTen = document.getElementById('ho-ten');
  var email = document.getElementById('email');
  var matKhau = document.getElementById('mat-khau');
  var xacNhan = document.getElementById('xac-nhan');
  var ketQua = document.getElementById('ket-qua');

  // Biểu thức chính quy kiểm tra email: tên@tên-miền.đuôi
  var EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

  // Mỗi hàm trả về chuỗi lỗi, hoặc '' nếu hợp lệ
  function loiHoTen(v) {
    var s = v.trim();
    if (s.length === 0) return 'Họ và tên không được để trống';
    if (s.length < 2) return 'Họ và tên phải có ít nhất 2 ký tự';
    return '';
  }

  function loiEmail(v) {
    var s = v.trim();
    if (s.length === 0) return 'Email không được để trống';
    if (s.indexOf('@') === -1) return 'Email không hợp lệ (thiếu ký tự @)';
    if (/@$/.test(s)) return 'Email không hợp lệ (thiếu tên miền)';
    if (!EMAIL_REGEX.test(s)) return 'Email không hợp lệ';
    return '';
  }

  function loiMatKhau(v) {
    if (v.length < 6) return 'Mật khẩu phải có ít nhất 6 ký tự';
    return '';
  }

  function loiXacNhan(v) {
    if (v.length === 0) return 'Vui lòng nhập lại mật khẩu';
    if (v !== matKhau.value) return 'Mật khẩu xác nhận không khớp';
    return '';
  }

  // Hiển thị trạng thái lỗi / hợp lệ cho một trường
  function hienThi(input, thongBaoId, loi) {
    var tb = document.getElementById(thongBaoId);
    input.classList.remove('loi', 'ok');
    tb.classList.remove('loi', 'ok');
    if (loi) {
      input.classList.add('loi');
      tb.classList.add('loi');
      tb.textContent = '✗ ' + loi;
    } else {
      input.classList.add('ok');
      tb.classList.add('ok');
      tb.textContent = '✓ Hợp lệ';
    }
    return !loi;
  }

  var kiemTra = {
    hoTen: function () { return hienThi(hoTen, 'tb-ho-ten', loiHoTen(hoTen.value)); },
    email: function () { return hienThi(email, 'tb-email', loiEmail(email.value)); },
    matKhau: function () { return hienThi(matKhau, 'tb-mat-khau', loiMatKhau(matKhau.value)); },
    xacNhan: function () { return hienThi(xacNhan, 'tb-xac-nhan', loiXacNhan(xacNhan.value)); }
  };

  // Kiểm tra ngay khi người dùng gõ (input event)
  hoTen.addEventListener('input', function () {
    ketQua.textContent = '';
    kiemTra.hoTen();
  });
  email.addEventListener('input', function () {
    ketQua.textContent = '';
    kiemTra.email();
  });
  matKhau.addEventListener('input', function () {
    ketQua.textContent = '';
    kiemTra.matKhau();
    // Nếu đã nhập ô xác nhận thì kiểm tra lại cho khớp với mật khẩu mới
    if (xacNhan.value.length > 0) kiemTra.xacNhan();
  });
  xacNhan.addEventListener('input', function () {
    ketQua.textContent = '';
    kiemTra.xacNhan();
  });

  // Kiểm tra toàn bộ khi bấm nút Đăng ký
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var a = kiemTra.hoTen();
    var b = kiemTra.email();
    var c = kiemTra.matKhau();
    var d = kiemTra.xacNhan();

    if (a && b && c && d) {
      ketQua.textContent = '✓ Đăng ký thành công!';
    } else {
      ketQua.textContent = '';
    }
  });
})();
