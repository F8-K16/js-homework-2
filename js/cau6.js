let html = "<table border='1'>";

for (let row = 1; row <= 8; row++) {
    html += "<tr>";
    for (let col = 1; col <= 8; col++) {
        let bgColor = (row + col) % 2 === 0 ? "white" : "black";
        html += `<td style="background:${bgColor}"></td>`;
    }
    html += "</tr>";
}
html += "</table>";

document.body.innerHTML = html;
