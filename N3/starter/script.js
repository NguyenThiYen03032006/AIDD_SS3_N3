// ===== Mã nền (có sẵn, KHÔNG sửa) =====
// Bản lưu báo cáo chung (Nam ghi trước khi giao việc) và báo cáo chạy lại sau khi agent làm, để chạy thử: node script.js
// Bản chạy lại được chép từ máy Windows nên mỗi dòng kết thúc bằng \r\n.
const savedSample = 'Báo cáo tuần đến 11/12/2026\nTổng số việc: 7\nĐã xong: 1\nQuá hạn: 4\nViệc trễ theo người:\n- Nam: 2\n- An: 1\n- Bình: 0\n- Hà: 0\n- Chưa giao: 1\nSắp đến hạn (thứ Bảy – thứ Hai):\n- Chuẩn bị demo · Bình · 14/12\n';
const currentSample = 'Báo cáo tuần đến 11/12/2026\r\nTổng số việc: 7\r\nĐã xong: 1\r\nQuá hạn: 4\r\nViệc trễ theo người:\r\n- Nam: 2\r\n- An: 1\r\n- Chưa giao: 1\r\nSắp đến hạn (thứ Bảy – thứ Hai):\r\n- Chuẩn bị demo · Bình · 14/12\r\n';
// ===== HẾT MÃ NỀN =====

// ===== BÀI LÀM: N3. Hàm so với bản lưu =====
// compareReport(saved, current)
//   Đầu vào: saved - nội dung bản lưu; current - báo cáo vừa chạy (chuỗi nhiều dòng).
//   Đầu ra:  { same, firstDiff, missing, extra } theo quy tắc trong đề.
function compareReport(saved, current) {
  // Chuẩn hóa: bỏ BOM ở đầu, đổi \r\n thành \n, tách dòng, bỏ các dòng trống ở cuối.
  const tachDong = (chuoi) => {
    const dong = String(chuoi).replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').split('\n');
    while (dong.length && dong[dong.length - 1] === '') dong.pop();
    return dong;
  };
  const luu = tachDong(saved);
  const moi = tachDong(current);

  // firstDiff: dòng đầu tiên khác nhau (đếm từ 1), kể cả khi một bản hết dòng trước.
  let firstDiff = null;
  const soDong = Math.max(luu.length, moi.length);
  for (let i = 0; i < soDong; i++) {
    if (luu[i] !== moi[i]) { firstDiff = i + 1; break; }
  }

  // Các dòng "từ" không còn trong "đối chiếu", tính đủ số lần cho dòng lặp.
  const thieu = (tu, doiChieu) => {
    const dem = new Map();
    for (const d of doiChieu) dem.set(d, (dem.get(d) || 0) + 1);
    const ra = [];
    for (const d of tu) {
      const con = dem.get(d) || 0;
      if (con > 0) dem.set(d, con - 1); else ra.push(d);
    }
    return ra;
  };

  return {
    same: firstDiff === null,
    firstDiff,
    missing: thieu(luu, moi),
    extra: thieu(moi, luu),
  };
}

module.exports = { savedSample, currentSample, compareReport };

if (require.main === module) {
  console.log(compareReport(savedSample, currentSample));
}
