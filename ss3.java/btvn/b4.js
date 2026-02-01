let tongSoSachDaKiemKe =0;
let soSachMat =0;
let soSachHetHang=0;
let soSachTonKho =0;
let soSachTonKhoBinhThuong =0;

while(true){
    let yeuCau=prompt("Tiếp tục kiểm kê sách tiếp theo? (có/không):").trim().toLowerCase();
   
    if(yeuCau==="không"){
        break;
    }
    
    if(yeuCau==="có"){
        let maSach =prompt("Nhập Mã sách (chuỗi, không được để trống):");
        let nameBook =prompt("Nhập tên sách:");
        let soLuongThucTe =+prompt("Nhập Số lượng thực tế đang có trong kho (số nguyên ≥ 0):");
        let bookStatus =+ prompt("Nhập Tình trạng sách (nhập số tương ứng) 1. Bình thường (có thể cho mượn)-2. Mất (không còn trong kho):").trim().toLowerCase();
    
        
        if(bookStatus===2){
            console.log("Sách mất");
            soSachMat++;
            
        }else if(bookStatus===1&&soLuongThucTe===0){
            console.log("Sách hết (vẫn còn trong hệ thống)");
            soSachHetHang++;
            
        }else if(bookStatus===1&&soLuongThucTe>=10){
            console.log("Sách tồn kho nhiều");
            soSachTonKho++;

            
        }else if(bookStatus===1&& soLuongThucTe>=1&& soLuongThucTe<=9){
            console.log("Sách tồn kho bình thường");
            soSachTonKhoBinhThuong++;
            
        }
    }else{
        console.log("không hợp lệ!");
        
    }


}
console.log("Báo cáo kiểm kê:");
console.log("Tỏng số sách đã kiểm kê là:",tongSoSachDaKiemKe);

console.log("Số sách mất là:",soSachMat);
console.log("Số sách hết hàng:",soSachHetHang);
console.log("Số sách tồn kho:",soSachTonKho);
console.log("Số sách tồn kho bình thường",soSachTonKhoBinhThuong);





