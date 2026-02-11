let total = 0;
let records = []; // データ保存用

// ===== 保存データ読み込み =====
const savedData = localStorage.getItem("moneyData");
if (savedData) {
  records = JSON.parse(savedData);
  total = 0;
}

// グラフ用データ
let labels = [];
let data = [];

// 表と合計を復元
records.forEach(r => {
  total += r.money;
  addRow(r.date, r.money, total);
  labels.push(r.date);
  data.push(total);
});

// 合計表示
document.getElementById("total").textContent = total;

// ===== グラフ初期化 =====
const ctx = document.getElementById("moneyChart");
const chart = new Chart(ctx, {
  type: "line",
  data: {
    labels: labels,
    datasets: [{
      label: "おこづかい合計",
      data: data,
      borderColor: "blue",
      fill: false
    }]
  }
});

// ===== データ追加 =====
function addData() {
  const date = document.getElementById("date").value;
  const money = Number(document.getElementById("money").value);

  if (date === "" || isNaN(money)) {
    alert("日付と金額を入力してください");
    return;
  }

  total += money;

  // データ保存
  records.push({ date, money });
  localStorage.setItem("moneyData", JSON.stringify(records));

  // 表に追加
  addRow(date, money, total);

  // 合計表示
  document.getElementById("total").textContent = total;

  // グラフ更新
  labels.push(date);
  data.push(total);
  chart.update();

  document.getElementById("money").value = "";
}

// ===== 表1行追加 =====
function addRow(date, money, sum) {
  const tbody = document.getElementById("table-body");
  const tr = document.createElement("tr");

  tr.innerHTML = `
    <td>${date}</td>
    <td>${money} 円</td>
    <td>${sum} 円</td>
  `;

  tbody.appendChild(tr);
}
