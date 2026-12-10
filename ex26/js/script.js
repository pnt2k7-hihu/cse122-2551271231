(function () {
  'use strict';

  var form = document.getElementById('frmClb');
  var ketQua = document.getElementById('ketQua');

  // Khi gửi biểu mẫu: chặn tải lại trang, kiểm tra hợp lệ, hiện thông báo
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!form.checkValidity()) {
      ketQua.classList.add('d-none');
      form.reportValidity();
      return;
    }

    var hoTen = document.getElementById('hoTen').value.trim();
    var maSv = document.getElementById('maSv').value.trim();
    var lop = document.getElementById('lop').value;
    var radio = form.querySelector('input[name="kn"]:checked');
    var kyNang = radio ? radio.value : '';

    ketQua.textContent = 'Đăng ký thành công: ' + hoTen + ' (' + maSv + ' - ' + lop + ') | Kỹ năng: ' + kyNang;
    ketQua.classList.remove('d-none');
  });

  // Khi bấm "Nhập lại": ẩn hộp thông báo
  form.addEventListener('reset', function () {
    ketQua.classList.add('d-none');
    ketQua.textContent = '';
  });
})();
