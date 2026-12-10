(function () {
  'use strict';

  var gio1 = document.getElementById('gio1');
  var gio2 = document.getElementById('gio2');
  var phut1 = document.getElementById('phut1');
  var phut2 = document.getElementById('phut2');
  var giay1 = document.getElementById('giay1');
  var giay2 = document.getElementById('giay2');
  var haiCham = document.querySelectorAll('.haicham');
  var loiChao = document.getElementById('loiChao');

  // Đặt 2 ảnh chữ số cho một giá trị n (0 - 59): hàng chục và hàng đơn vị
  function datSo(anhChuc, anhDonVi, n) {
    var chuc = Math.floor(n / 10);
    var donVi = n % 10;
    anhChuc.src = 'images/0' + chuc + '.gif';
    anhDonVi.src = 'images/0' + donVi + '.gif';
    anhChuc.alt = String(chuc);
    anhDonVi.alt = String(donVi);
  }

  // Lời chào theo giờ hệ thống
  function loiChaoTheoGio(gio) {
    if (gio >= 5 && gio < 11) return 'Chào buổi sáng';
    if (gio >= 11 && gio < 13) return 'Chào buổi trưa';
    if (gio >= 13 && gio < 18) return 'Chào buổi chiều';
    return 'Chào buổi tối';
  }

  function capNhat() {
    var bayGio = new Date();
    var gio = bayGio.getHours();
    var phut = bayGio.getMinutes();
    var giay = bayGio.getSeconds();

    datSo(gio1, gio2, gio);
    datSo(phut1, phut2, phut);
    datSo(giay1, giay2, giay);

    // Dấu hai chấm nhấp nháy theo từng giây
    for (var i = 0; i < haiCham.length; i++) {
      haiCham[i].style.visibility = (giay % 2 === 0) ? 'visible' : 'hidden';
    }

    loiChao.textContent = loiChaoTheoGio(gio);
  }

  capNhat();
  setInterval(capNhat, 1000);
})();
