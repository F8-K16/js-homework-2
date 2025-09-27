let input;

while (true) {
    input = +prompt("Vui lòng nhập khối lượng điện tiêu thụ:");

    if (!isNaN(input)) {
        break;
    } else {
        alert("Giá trị nhập không hợp lệ! Vui lòng nhập lại số hợp lệ.");
    }
}

console.log("Khối lượng điện tiêu thụ:", input);

// Câu 1 - Tính tiền điện hàng tháng
const LEVEL_1 = 50;
const LEVEL_2 = 100;
const LEVEL_3 = 200;
const LEVEL_4 = 300;
const LEVEL_5 = 400;
const PRICE_LV1 = 1678;
const PRICE_LV2 = 1734;
const PRICE_LV3 = 2014;
const PRICE_LV4 = 2536;
const PRICE_LV5 = 2834;
const PRICE_LV6 = 2927;

let total;

if (input < 0) {
    console.log("Không hợp lệ!");
} else {
    if (input <= LEVEL_1) {
        total = input * PRICE_LV1;
    } else if (input <= LEVEL_2) {
        total = PRICE_LV1 * LEVEL_1 + (input - LEVEL_1) * PRICE_LV2;
    } else if (input <= LEVEL_3) {
        total = PRICE_LV1 * LEVEL_1 + (LEVEL_2 - LEVEL_1) * PRICE_LV2 + (input - LEVEL_2) * PRICE_LV3;
    } else if (input <= LEVEL_4) {
        total =
            PRICE_LV1 * LEVEL_1 +
            (LEVEL_2 - LEVEL_1) * PRICE_LV2 +
            (LEVEL_3 - LEVEL_2) * PRICE_LV3 +
            (input - LEVEL_3) * PRICE_LV4;
    } else if (input <= LEVEL_5) {
        total =
            PRICE_LV1 * LEVEL_1 +
            (LEVEL_2 - LEVEL_1) * PRICE_LV2 +
            (LEVEL_3 - LEVEL_2) * PRICE_LV3 +
            (LEVEL_4 - LEVEL_3) * PRICE_LV4 +
            (input - LEVEL_4) * PRICE_LV5;
    } else {
        total =
            PRICE_LV1 * LEVEL_1 +
            (LEVEL_2 - LEVEL_1) * PRICE_LV2 +
            (LEVEL_3 - LEVEL_2) * PRICE_LV3 +
            (LEVEL_4 - LEVEL_3) * PRICE_LV4 +
            (LEVEL_5 - LEVEL_4) * PRICE_LV5 +
            (input - LEVEL_5) * PRICE_LV6;
    }
    if (total) {
        console.log("Tổng giá tiền điện phải trả là " + total + "VNĐ");
    }
}
