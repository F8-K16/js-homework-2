let input;

while (true) {
    input = +prompt("Vui lòng nhập số nguyên cần kiểm tra:");

    if (!isNaN(input)) {
        break;
    } else {
        alert("Giá trị nhập không hợp lệ! Vui lòng nhập lại số hợp lệ.");
    }
}

if (input < 2) {
    console.log(`${input} không phải số nguyên tố`);
} else {
    let isPrime = true;
    let i = 2;
    while (i <= Math.sqrt(input)) {
        if (input % i === 0) {
            isPrime = false;
            console.log(`${input} không phải số nguyên tố`);
            break;
        }
        i++;
    }

    if (isPrime) {
        console.log(`${input} là số nguyên tố`);
    }
}
