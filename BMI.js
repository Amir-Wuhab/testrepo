let BMI;
let weight;
let height;

weight=prompt("what is your weight in Kg? ")
weight=Number(weight)
height=prompt("what is your height in meter? ")
height=Number(height)

BMI= weight/(height*height)
document.getElementById("myBMI").textContent= `Your weight is ${weight}kg and your height is ${height}m so you BMI = ${Math.round(BMI*10)/10}`

console.log(BMI)
