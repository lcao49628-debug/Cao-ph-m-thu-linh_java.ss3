let likeOutbook = Number(prompt("Hôm nay có bao nhiêu lượt mượn sách?"));
let summaryOfBookBorrowing = 0;

if (likeOutbook > 0) {
    for (let i = 1; i <= likeOutbook; i++) {
        console.log(` Lượt mượn thứ ${i} `);

        let name = prompt("Nhập tên người mượn:");
        let nameBook = prompt("Nhập tên sách:");
        let numberOfBook = Number(prompt("Nhập số ngày mượn sách (từ 1 đến 30 ngày):"));

        if (numberOfBook > 14) {
            console.log("Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)");
        } else {
            console.log("Mượn thành công");
        }

        summaryOfBookBorrowing++;
    }

    console.log("Tổng số lượt mượn sách là:", summaryOfBookBorrowing);
} else {
    console.log("Không hợp lệ!");
}
