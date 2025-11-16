const form = document.getElementById("container");
console.log(form);
form.addEventListener("submit", function (e) {
  e.preventDefault();
  const Height = document.getElementById("Height").value;
  const Weight = document.getElementById("Weight").value;
  const Result = document.getElementById("Result");
  if (Height === "" || Height <= 0 || isNaN(Height)) {
    Result.innerHTML = `Ye bhi koi Height hai Bahinchod :- ${Height}`;
    Result.style.color = "Red";
  } else if (Weight === "" || Weight <= 0 || isNaN(Weight)) {
    Result.innerHTML = `Ye bhi koi Weight hai Bahinchod ${Weight}`;
    Result.style.color = "Red";
  } else {
    const bmi = (Weight / (Height / 100) ** 2).toFixed(3);
    let category = "";
    let color = "";
    if (bmi < 18.6) {
      category = "Underweight";
      color = "Red";
    } else if (bmi >= 18.6 && bmi <= 24.9) {
      category = "Normal";
      color = "Green";
    } else {
      category = "Overweight";
      color = "Orange";
    }
    Result.innerHTML = `<strong> Your BMI is : ${bmi}</strong> - <span style="color:${color}">[${category}]</>`;
  }
});
