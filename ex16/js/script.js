(function () {
  'use strict';

  var form = document.getElementById('formThem');
  var oNhap = document.getElementById('viecMoi');
  var dsViec = document.getElementById('dsViec');
  var chanTrang = document.getElementById('chanTrang');

  // Mảng trạng thái công việc
  var cacViec = [
    { id: 1, ten: 'Đọc chương HTML5 cơ bản', done: true },
    { id: 2, ten: 'Làm bài tập CSS Grid', done: false },
    { id: 3, ten: 'Quay video OBS nộp bài', done: false }
  ];
  var idTiepTheo = 4;

  // Vẽ lại danh sách từ mảng trạng thái và cập nhật bộ đếm
  function veLai() {
    dsViec.innerHTML = '';

    if (cacViec.length === 0) {
      var rong = document.createElement('li');
      rong.className = 'rong';
      rong.textContent = 'Chưa có công việc nào.';
      dsViec.appendChild(rong);
    }

    cacViec.forEach(function (viec) {
      var li = document.createElement('li');
      li.dataset.id = viec.id;
      if (viec.done) li.classList.add('done');

      var oKiem = document.createElement('span');
      oKiem.className = 'o-kiem';

      var ten = document.createElement('span');
      ten.className = 'ten-viec';
      ten.textContent = viec.ten;

      var nutXoa = document.createElement('button');
      nutXoa.type = 'button';
      nutXoa.className = 'nut-xoa';
      nutXoa.textContent = 'Xoá';

      li.appendChild(oKiem);
      li.appendChild(ten);
      li.appendChild(nutXoa);
      dsViec.appendChild(li);
    });

    var chuaXong = cacViec.filter(function (v) { return !v.done; }).length;
    chanTrang.textContent = 'Còn ' + chuaXong + ' việc chưa hoàn thành';
  }

  // Thêm công việc mới (bấm nút Thêm hoặc nhấn Enter)
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ten = oNhap.value.trim();
    if (ten === '') {
      oNhap.focus();
      return;
    }
    cacViec.push({ id: idTiepTheo++, ten: ten, done: false });
    oNhap.value = '';
    oNhap.focus();
    veLai();
  });

  // Bấm vào dòng / ô vuông: đổi trạng thái; bấm nút Xoá: xoá công việc
  dsViec.addEventListener('click', function (e) {
    var li = e.target.closest('li');
    if (!li || !li.dataset.id) return;
    var id = Number(li.dataset.id);

    if (e.target.classList.contains('nut-xoa')) {
      cacViec = cacViec.filter(function (v) { return v.id !== id; });
    } else {
      cacViec.forEach(function (v) {
        if (v.id === id) v.done = !v.done;
      });
    }
    veLai();
  });

  veLai();
})();
