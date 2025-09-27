let html = "<pre>";
let n = 12;
let num = 1;

for (let row = 1; row <= n; row++) {
    for (let col = 1; col <= row; col++) {
        html += num + " ";
        num++;
    }
    html += "\n";
}

html += "</pre>";
document.body.innerHTML = html;
