function checkHealth() {

  let age = document.getElementById("age").value;
  let height = document.getElementById("height").value / 100;
  let weight = document.getElementById("weight").value;
  let heart = document.getElementById("heart").value;
  let temp = document.getElementById("temp").value;

  if (!age || !height || !weight || !heart || !temp) {
    document.getElementById("result").innerText = "All fields fill pannunga";
    return;
  }

  let bmi = (weight / (height * height)).toFixed(1);
  let bmiStatus = "";

  if (bmi < 18.5) bmiStatus = "Underweight";
  else if (bmi < 25) bmiStatus = "Normal";
  else if (bmi < 30) bmiStatus = "Overweight";
  else bmiStatus = "Obese";

  let healthStatus = "Healthy";

  if (heart < 60 || heart > 100 || temp < 36.5 || temp > 37.5) {
    healthStatus = "Need Attention";
  }

  document.getElementById("result").innerHTML =
    `BMI: ${bmi} (${bmiStatus}) <br> Status: ${healthStatus}`;
}
