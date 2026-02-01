let tongSoYeuCauDaXuLy= 0;
let soYeuCauDuocDatTruocThanhCong =0;
let soYeuCauBiTuChoi =0;
let soYeuCauChoXetDuyet =0;

while(true){
    let yeuCau= prompt("Có yêu cầu đặt mượn trước mới không? (có/không):").trim().toLowerCase();

    if(yeuCau==="không"){
        break;
    }

    if(yeuCau==="có"){
        let name=prompt("Nhập tên bạn đọc:");
        let maSach=+prompt("Nhập mã sách muốn đặt trước:");
        let nameBook =prompt("Nhập Tên sách (chỉ để tham khảo, không dùng để tính toán):");
        let soNgayDuKienCho =+prompt("Số ngày dự kiến chờ  (người dùng ước lượng, số nguyên ≥ 1) ");
        let ưuTien =+prompt("Nhập ưu tiên (1.Sinh viên bình thường <br>2.Giảng viên/Nghiên cứu sinh <br>3.Nhân viên thư viện / Đặc cách) :");


        if(soNgayDuKienCho>45){
            console.log("Từ chối: Thời gian chờ quá lâu (>45 ngày)");
            soYeuCauBiTuChoi++;
            
        }else if(ưuTien===3){
            console.log("Đặt trước thành công - Ưu tiên đặc cách cao nhất");
            soYeuCauDuocDatTruocThanhCong++;
            
        }else if(ưuTien===2 &&soNgayDuKienCho<=30){
            console.log("Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu");
            soYeuCauDuocDatTruocThanhCong++;
            
        }else if(ưuTien===1 && soNgayDuKienCho<=21){
            console.log("Đặt trước thành công");
            soYeuCauDuocDatTruocThanhCong++;
            
        }else{
            console.log("Đặt trước tạm thời - Chờ xét duyệt thêm");
            soYeuCauChoXetDuyet++;
            
        }

    }else{
        console.log("không hợp lệ!");
        
    }
}
console.log("Báo cáo kết thúc ca:");
console.log("Tổng số yêu cầu đã xử lý là:",tongSoYeuCauDaXuLy);
console.log("Số yêu cầu được đặt trước thành công",);


