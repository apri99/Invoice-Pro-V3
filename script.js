function addRow() {
  const row = document.createElement("tr");
  row.innerHTML = `
    <td><input placeholder="Deskripsi" /></td>
    <td><input type="number" value="1" /></td>
    <td><input type="number" value="0" /></td>
    <td class="total-cell">0</td>
  `;
  document.getElementById("itemRows").appendChild(row);
  updateTotals();
}

document.addEventListener("input", updateTotals);

function updateTotals() {
  let grandTotal = 0;
  document.querySelectorAll("#itemRows tr").forEach(row => {
    const qty = row.children[1].querySelector("input").value;
    const price = row.children[2].querySelector("input").value;
    const total = qty * price;
    row.children[3].textContent = total;
    grandTotal += total;
  });
  document.getElementById("grandTotal").textContent = grandTotal;
}

function exportPDF() {
  const element = document.querySelector(".preview");
  html2pdf().set({
    margin: 0.5,
    filename: "invoice-pro-v3.pdf",
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: "in", format: "letter", orientation: "portrait" }
  }).from(element).save();
}

function exportWord() {
  const content = document.querySelector(".preview").innerText;
  const blob = new Blob(["\ufeff", content], {
    type: "application/msword"
  });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "invoice-pro-v3.doc";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}