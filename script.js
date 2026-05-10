let income = 0;

// 💰 SET INCOME
function setIncome() {
  income = Number(document.getElementById("incomeInput").value);
  document.getElementById("income").innerText = income;

  document.getElementById("savings").innerText = "";
  document.getElementById("advice").innerText = "";
}

// 🔥 CALCULATE FUNCTION (MAIN)
function calculate() {

  let grocery = Number(document.getElementById("groceryInput").value) || 0;
  let rent = Number(document.getElementById("rentInput").value) || 0;
  let shopping = Number(document.getElementById("shoppingInput").value) || 0;
  let food = Number(document.getElementById("foodInput").value) || 0;
  let extra = Number(document.getElementById("extraInput").value) || 0;

  // 📊 breakdown show
  document.getElementById("groceryBox").innerText = "🛒 Grocery: ₹" + grocery;
  document.getElementById("rentBox").innerText = "🏠 Rent: ₹" + rent;
  document.getElementById("shoppingBox").innerText = "🛍 Shopping: ₹" + shopping;
  document.getElementById("foodBox").innerText = "🍔 Food: ₹" + food;
  document.getElementById("extraBox").innerText = "📦 Extra: ₹" + extra;

  // 💸 total expense
  let totalExpense = grocery + rent + shopping + food + extra;
  document.getElementById("totalExpense").innerText = totalExpense;

  // 💰 savings
  let savings = income - totalExpense;
  document.getElementById("savings").innerText = savings;

  // 🧠 advice
  let advice = "";

  if (savings < 0) {
    advice = "⚠ Zyada kharcha ho raha hai!";
  }
  else if (totalExpense > income * 0.7) {
    advice = "⚠ Budget control karo!";
  }
  else {
    advice = "✅ Aapka budget achha hai!";
  }

  document.getElementById("advice").innerText = advice;
}
function resetApp() {
  document.getElementById("result").innerHTML = "";
  let inputs = document.querySelectorAll("input");

  inputs.forEach(input => {
    input.value = "";
  });
}