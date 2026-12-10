(function () {
  'use strict';

  // Mảng dữ liệu đối tượng: 6 kỳ quan thiên nhiên Việt Nam
  var kyQuan = [
    { ten: 'Vịnh Hạ Long', anh: 'images/1-vinh-ha-long.jpg', moTa: 'Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.' },
    { ten: 'Hang Sơn Đoòng', anh: 'images/2-son-doong.jpg', moTa: 'Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.' },
    { ten: 'Thác Bản Giốc', anh: 'images/3-thac-ban-gioc.jpg', moTa: 'Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.' },
    { ten: 'Fansipan', anh: 'images/4-fansipan.jpg', moTa: '“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.' },
    { ten: 'Đồng bằng sông Cửu Long', anh: 'images/5-mekong.jpg', moTa: 'Vựa lúa, miệt vườn sông nước trù phú miền Nam.' },
    { ten: 'Động Phong Nha', anh: 'images/6-phong-nha.jpg', moTa: 'Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.' }
  ];

  var luoi = document.getElementById('luoiKyQuan');

  // Kết xuất từng thẻ từ mảng dữ liệu
  kyQuan.forEach(function (kq, i) {
    var the = document.createElement('article');
    the.className = 'the';

    var img = document.createElement('img');
    img.src = kq.anh;
    img.alt = kq.ten;

    var nd = document.createElement('div');
    nd.className = 'noi-dung';

    var h3 = document.createElement('h3');
    h3.textContent = (i + 1) + '. ' + kq.ten;

    var p = document.createElement('p');
    p.textContent = kq.moTa;

    nd.appendChild(h3);
    nd.appendChild(p);
    the.appendChild(img);
    the.appendChild(nd);
    luoi.appendChild(the);
  });
})();
