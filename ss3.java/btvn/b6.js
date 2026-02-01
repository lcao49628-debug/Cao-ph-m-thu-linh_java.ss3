let tongSoPhanHoiKhieuNai=0;
let soKhieuNaiNghiemTrong=0;
let soKhieuNaiTrungBinh =0;
let soKhieuNaiNhe=0;
let soDeXuatCaiThien=0;
let soPhanHoiTichCuc=0;



while(true){
    let yeuCau= prompt("Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)").trim().toLowerCase();

    if(yeuCau==="không"){
        break;
    }
    if(yeuCau==="có"){
        let name= prompt("Nhập Tên bạn đọc (không được để trống):");
        while(true){
            if(name!=""){
                break;
            }
        }
        let maThe =+prompt("Nhập Mã thẻ bạn đọc (nếu có, có thể để trống):");
        let loaiPhanHoi =+prompt("Nhập loại phản hồi:(1. Phàn nàn / Khiếu nại -2. Đề xuất cải thiện-3.Phản hồi tích cực / Khen ngợi): ");
        while(true){
            if(loaiPhanHoi===1||loaiPhanHoi===2||loaiPhanHoi===3){
                break;
            }
        }
        let mucDo = +prompt("Nhập Mức độ nghiêm trọng (chỉ áp dụng khi loại = 1, nhập số): 1 = Nhẹ (có thể xử lý nhanh) 2 = Trung bình 3 = Nghiêm trọng (cần báo cáo lãnh đạo)") ;
         while(true){
            if(mucDo===1||mucDo===2||mucDo===3){
                break;
            }
        }
        let note=prompt("Nhập Nội dung ngắn gọn (chỉ để tham khảo, không dùng tính toán)");

        if(loaiPhanHoi===1&& mucDo===3 ){
            console.log("Chuyển ngay lãnh đạo - Khiếu nại nghiêm trọng");
            soKhieuNaiNghiemTrong++;
            
        }else if(loaiPhanHoi===1&& mucDo===2){
            console.log("Ghi nhận, sẽ xử lý trong ngày - Khiếu nại trung bình");
            soKhieuNaiTrungBinh++;
            
        }else if(loaiPhanHoi===1 &&mucDo===1){
            console.log(" Xử lý ngay tại quầy - Khiếu nại nhẹ");
            soKhieuNaiNhe++;
            
        }else if(loaiPhanHoi===2){
            console.log("Cảm ơn! Đề xuất đã được ghi nhận");
            soDeXuatCaiThien++;
            
        }else if(loaiPhanHoi===3){
            console.log("Cảm ơn bạn đã phản hồi tích cực!");
            soPhanHoiTichCuc++;
            
        }
    }
}
console.log("Báo cáo chi tiết trong suốt ca làm việc");
console.log("Tổng số phản hồi/khiếu nại đã xử lý là:",tongSoPhanHoiKhieuNai);
console.log("Số khiếu nại nghiêm trọng (mức 3) là:",soKhieuNaiNghiemTrong);
console.log("Số khiếu nại trung bình (mức 2) là :",soKhieuNaiTrungBinh);
console.log("Số khiếu nại nhẹ (mức 1) là:",soKhieuNaiNhe);
console.log("Số đề xuất cải thiện là:",soDeXuatCaiThien);
console.log("Số phản hồi tích cực là:",soPhanHoiTichCuc);






 