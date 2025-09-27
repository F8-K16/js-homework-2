let a = 5;
let b = 9;
let sumOdd = 0;
let sumEven = 0;

for (let i = a; i <= b; i++) {
    if (i % 2 === 0) {
        sumEven += i;
    } else {
        sumOdd += i;
    }
}

console.log(`Tổng số chẵn từ ${a} đến ${b} là ${sumEven}`);
console.log(`Tổng số lẻ từ ${a} đến ${b} là ${sumOdd}`);
