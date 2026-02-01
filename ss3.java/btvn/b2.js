let luotTraSach =+prompt( "Hôm nay có bao nhiêu lượt trả sách? (số nguyên dương)");
let tongSoLuotTraSach= 0;

if(luotTraSach>0){
    for(let i=1; i<=luotTraSach;i++){
        console.log(`Lượt trả sách:${i}`);

        let name=prompt("Nhập tên người trả sách:");
        let nameBook =prompt("Nhập tên sách:");
        let soNgayMuonThucTe= +prompt("Nhập số ngày đã mượn thực tế (người dùng nhập số nguyên từ 1 trở lên):") ;  
               
           if(soNgayMuonThucTe>=1&& soNgayMuonThucTe<=14){
            console.log("Trả đúng hạn");
            
           }else if(soNgayMuonThucTe>=15&& soNgayMuonThucTe<=21){
            console.log("Trả muộn nhẹ + Phạt nhắc nhở ");
            
           }else if(soNgayMuonThucTe>21){
            console.log("Quá hạn nghiêm trọng + Cần ghi biên bản phạt");
            
           }else{
            console.log("Số ngày mượn sách không hợp lệ");
            
           }
             tongSoLuotTraSach++;
            }
            console.log("Tổng lượt trả sách là:",tongSoLuotTraSach);
            
        }else{
            console.log("không hợp lệ ");
            
        }
