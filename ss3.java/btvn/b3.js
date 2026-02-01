let soLanGiaHanThanhCong = 0;
let soLanGiaHanKhongThanhCong = 0;

while (true) {
    let yeuCau = prompt("Có yêu cầu gia hạn mới không? (có/không)").trim().toLowerCase();
    if (yeuCau === "không") {
        break;
    }

    if (yeuCau === "có") {
        let name = prompt("Nhập tên bạn đọc:");
        let nameBook = prompt("Nhập tên sách:");
        let soNgayDaMuonHienTai = Number(prompt("Nhập số ngày đã mượn hiện tại (>=1):"));
        let soNgayMuonGiaHanThem = Number(prompt("Nhập số ngày muốn gia hạn thêm (>=1):"));

        let tongSoNgay = soNgayDaMuonHienTai + soNgayMuonGiaHanThem;

        if (tongSoNgay > 60) {
            console.log("Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
            soLanGiaHanKhongThanhCong++;
        } 
        else if (soNgayDaMuonHienTai > 45) {
            console.log("Không được gia hạn: Đã mượn quá lâu (>45 ngày)");
            soLanGiaHanKhongThanhCong++;
        } 
        else {
            console.log("Gia hạn thành công");
            soLanGiaHanThanhCong++;
        }
    } 
    else {
        console.log("Vui lòng nhập 'có' hoặc 'không'");
    }
}

console.log(" THỐNG KÊ CA LÀM VIỆC ");
console.log("Số lần gia hạn thành công:", soLanGiaHanThanhCong);
console.log("Số lần gia hạn không thành công:", soLanGiaHanKhongThanhCong);
