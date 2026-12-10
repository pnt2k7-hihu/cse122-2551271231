(function () {
  'use strict';

  var congGat = document.getElementById('congGat');
  var trangThai = document.getElementById('trangThai');

  // Cập nhật nút gạt và dòng trạng thái theo chế độ hiện tại
  function capNhat() {
    var toi = document.body.classList.contains('toi');
    congGat.setAttribute('aria-checked', toi ? 'true' : 'false');
    trangThai.textContent = toi
      ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
      : 'Đây là giao diện ở chế độ SÁNG (đang bật).';
  }

  // Bấm nút gạt: thêm / bỏ class .toi trên <body>
  congGat.addEventListener('click', function () {
    document.body.classList.toggle('toi');
    capNhat();
  });

  capNhat();
})();
