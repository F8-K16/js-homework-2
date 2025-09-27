const n = 10;

let odd = "";
let even = "";

for (let i = 1; i < n; i++) {
    if (i % 2 === 0) {
        even += i + ", ";
    } else {
        odd += i + ", ";
    }
}

odd = odd.slice(0, -2);
even = even.slice(0, -2);

console.log("Số lẻ:", odd);
console.log("Số chẵn:", even);
