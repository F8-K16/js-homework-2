const n = 5;
let temp = 1;
let result = 0;

for (let i = 1; i <= n; i++) {
    temp = i * (i + 1);
    result += temp;
}

console.log(result);
