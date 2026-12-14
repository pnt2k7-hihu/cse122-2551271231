(function () {
  'use strict';

  var elPhepTinh = document.getElementById('phepTinh');
  var elKetQua = document.getElementById('ketQua');
  var banPhim = document.getElementById('banPhim');

  var bieuThuc = '';   // biểu thức đang nhập, dùng ký hiệu + - * / % ( )
  var ghiChu = '';     // dòng phép tính cũ hiển thị sau khi bấm "="
  var daTinh = false;  // vừa bấm "=" xong
  var loi = false;     // kết quả bị lỗi (vd chia cho 0)

  var TOAN_TU = '+-*/';

  function laSo(c) {
    return c >= '0' && c <= '9';
  }

  function cuoi() {
    return bieuThuc.charAt(bieuThuc.length - 1);
  }

  // Số dấu "(" chưa được đóng
  function ngoacMo(s) {
    var m = 0;
    for (var i = 0; i < s.length; i++) {
      if (s[i] === '(') m++;
      else if (s[i] === ')') m--;
    }
    return m;
  }

  // Tự đóng các dấu ngoặc còn thiếu trước khi tính
  function dongNgoac(s) {
    var thieu = ngoacMo(s);
    while (thieu-- > 0) s += ')';
    return s;
  }

  // ----- Tính biểu thức an toàn (không dùng eval) bằng bộ phân tích đệ quy -----
  function tinhBieuThuc(s) {
    var vt = 0;

    function loiCuPhap() {
      throw new Error('Biểu thức không hợp lệ');
    }

    function cong() {
      var v = nhan();
      while (s[vt] === '+' || s[vt] === '-') {
        var op = s[vt++];
        var r = nhan();
        v = (op === '+') ? v + r : v - r;
      }
      return v;
    }

    function nhan() {
      var v = dau();
      while (s[vt] === '*' || s[vt] === '/') {
        var op = s[vt++];
        var r = dau();
        if (op === '*') {
          v *= r;
        } else {
          if (r === 0) throw new Error('Chia cho 0');
          v /= r;
        }
      }
      return v;
    }

    function dau() {
      if (s[vt] === '-') { vt++; return -dau(); }
      if (s[vt] === '+') { vt++; return dau(); }
      return phanTram();
    }

    function phanTram() {
      var v = coSo();
      while (s[vt] === '%') { vt++; v /= 100; }
      return v;
    }

    function coSo() {
      if (s[vt] === '(') {
        vt++;
        var v = cong();
        if (s[vt] !== ')') loiCuPhap();
        vt++;
        return v;
      }
      var bat = vt;
      while (vt < s.length && (laSo(s[vt]) || s[vt] === '.')) vt++;
      var txt = s.slice(bat, vt);
      if (txt === '' || txt === '.' || (txt.split('.').length - 1) > 1) loiCuPhap();
      return parseFloat(txt);
    }

    var kq = cong();
    if (vt !== s.length) loiCuPhap();
    if (!isFinite(kq)) throw new Error('Kết quả không hợp lệ');
    return kq;
  }

  // Làm tròn sai số số thực (0.1 + 0.2 = 0.3)
  function dinhDangSo(n) {
    return String(parseFloat(n.toPrecision(12)));
  }

  // ----- Hiển thị -----
  function kyHieu(c) {
    if (c === '*') return '×';
    if (c === '/') return '÷';
    if (c === '-') return '−';
    return c;
  }

  function dinhDangBieuThuc(e) {
    var out = '';
    for (var i = 0; i < e.length; i++) {
      var c = e[i];
      var truoc = i > 0 ? e[i - 1] : '';
      if (TOAN_TU.indexOf(c) !== -1 && (laSo(truoc) || truoc === ')' || truoc === '%' || truoc === '.')) {
        out += ' ' + kyHieu(c) + ' ';
      } else {
        out += kyHieu(c);
      }
    }
    return out;
  }

  function veLai() {
    // Dòng trên: biểu thức đang nhập (hoặc phép tính cũ sau khi bấm "=")
    if (daTinh || loi || bieuThuc === '') {
      elPhepTinh.textContent = ghiChu || '\u00a0';
    } else {
      elPhepTinh.textContent = dinhDangBieuThuc(bieuThuc);
    }

    // Dòng dưới: kết quả
    if (loi) {
      elKetQua.textContent = 'Lỗi';
    } else if (daTinh) {
      elKetQua.textContent = dinhDangBieuThuc(bieuThuc);
    } else if (bieuThuc === '') {
      elKetQua.textContent = '0';
    } else {
      var thuXem = bieuThuc.replace(/[+\-*/]+$/, '');
      var hienKq = null;
      if (/[+*/%()]|.-/.test(thuXem)) {
        try {
          hienKq = dinhDangBieuThuc(dinhDangSo(tinhBieuThuc(dongNgoac(thuXem))));
        } catch (e) {
          hienKq = null;
        }
      }
      if (hienKq === null) {
        var soDangNhap = bieuThuc.match(/[0-9.]+$/);
        hienKq = soDangNhap ? soDangNhap[0] : '0';
      }
      elKetQua.textContent = hienKq;
    }
  }

  // ----- Nhập phím -----
  function nhapSo(c) {
    if (daTinh) { bieuThuc = ''; daTinh = false; }
    var soCuoi = bieuThuc.match(/[0-9.]*$/)[0];
    if (c === '.') {
      if (soCuoi.indexOf('.') !== -1) return;
      if (soCuoi === '') {
        if (cuoi() === ')' || cuoi() === '%') bieuThuc += '*';
        bieuThuc += '0.';
        return;
      }
      bieuThuc += '.';
      return;
    }
    if (soCuoi === '0') {            // tránh số 0 đứng đầu: 05 -> 5
      bieuThuc = bieuThuc.slice(0, -1) + c;
      return;
    }
    if (cuoi() === ')' || cuoi() === '%') bieuThuc += '*';
    bieuThuc += c;
  }

  function nhapToanTu(op) {
    daTinh = false;
    var c = cuoi();

    if (op === '%') {
      if (laSo(c) || c === ')' || c === '%') bieuThuc += '%';
      return;
    }

    if (bieuThuc === '' || c === '(') {   // đầu biểu thức chỉ cho dấu âm
      if (op === '-') bieuThuc += '-';
      return;
    }

    if (TOAN_TU.indexOf(c) !== -1) {      // bấm 2 toán tử liên tiếp: thay toán tử cũ
      var truoc = bieuThuc.slice(0, -1);
      if ((truoc === '' || truoc.slice(-1) === '(') && op !== '-') {
        bieuThuc = truoc;
      } else {
        bieuThuc = truoc + op;
      }
      return;
    }

    bieuThuc += op;
  }

  function nhapNgoac() {
    daTinh = false;
    var c = cuoi();
    var coGiaTri = laSo(c) || c === ')' || c === '%' || c === '.';
    if (coGiaTri && ngoacMo(bieuThuc) > 0) {
      bieuThuc += ')';
    } else if (coGiaTri) {
      bieuThuc += '*(';
    } else {
      bieuThuc += '(';
    }
  }

  function bang() {
    if (bieuThuc === '' || daTinh) return;
    var daCat = bieuThuc.replace(/[+\-*/]+$/, '');   // bỏ toán tử thừa ở cuối
    var goc = dinhDangBieuThuc(dongNgoac(daCat)) + ' =';
    try {
      var kq = dinhDangSo(tinhBieuThuc(dongNgoac(daCat)));
      if (kq.indexOf('e') !== -1) throw new Error('Số quá lớn');
      ghiChu = goc;
      bieuThuc = kq;
      daTinh = true;
      loi = false;
    } catch (e) {
      ghiChu = goc;
      bieuThuc = '';
      daTinh = false;
      loi = true;
    }
  }

  function xuLyPhim(k) {
    if (k === '=') {
      bang();
      veLai();
      return;
    }

    var cu = daTinh;
    loi = false;
    ghiChu = '';

    if (k === 'C') {
      bieuThuc = '';
      daTinh = false;
    } else if (k === 'BACK') {
      bieuThuc = cu ? '' : bieuThuc.slice(0, -1);
      daTinh = false;
    } else if (laSo(k) || k === '.') {
      nhapSo(k);
    } else if (k === '()') {
      nhapNgoac();
    } else if (TOAN_TU.indexOf(k) !== -1 || k === '%') {
      nhapToanTu(k);
    }
    veLai();
  }

  // Bấm chuột / chạm vào bàn phím trên màn hình
  banPhim.addEventListener('click', function (e) {
    var nut = e.target.closest('button');
    if (!nut || !nut.dataset.phim) return;
    xuLyPhim(nut.dataset.phim);
  });

  // Bấm phím trên bàn phím máy tính
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var k = e.key;
    var phim = null;

    if (laSo(k) || k === '.') phim = k;
    else if (k === ',') phim = '.';
    else if (k === '+' || k === '-' || k === '*' || k === '/' || k === '%') phim = k;
    else if (k === 'x' || k === 'X') phim = '*';
    else if (k === '(' || k === ')') phim = '()';
    else if (k === 'Enter' || k === '=') phim = '=';
    else if (k === 'Backspace') phim = 'BACK';
    else if (k === 'Escape' || k === 'Delete' || k === 'c' || k === 'C') phim = 'C';

    if (phim !== null) {
      e.preventDefault();
      xuLyPhim(phim);
    }
  });

  veLai();
})();
