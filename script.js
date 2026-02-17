//Question
//Body mass index calculator
const person1 = {
  age: 50,
  weight: 80,
  height: 1.7,
};

function BMICalculator(person) {
  let BMIvalue;
  if (person1.age >= 20) {
    BMIvalue = person1.weight / (person1.height * person1.height);
  } else {
    console.log("You're underage for this.");
  }
  return BMIvalue.toFixed(1);
}
function categorizeBMI() {
  let BMI;
  if (BMICalculator() < 18.5) {
    BMI = "You are underweight.";
  } else if (BMICalculator() > 18.5 && BMICalculator() < 24.9) {
    BMI = "You are normal weight.";
  } else if (BMICalculator() > 25 && BMICalculator() < 29.9) {
    BMI = "You are overweight.";
  } else if (BMICalculator() > 30) {
    BMI = "You are obese.";
  } else {
    console.log("Enter valid details.");
  }
  return BMI;
}
console.log(
  `You are ${person1.weight.toLocaleString("en-US", {
    style: "unit",
    unit: "kilogram",
    unitDisplay: "short",
  })} and ${person1.height.toLocaleString("en-US", {
    style: "unit",
    unit: "meter",
    unitDisplay: "long",
  })} therefore your BMI is ${BMICalculator(person1)} and ${categorizeBMI(person1)}`,
);

//Question 2
//CHECKSEASON
function checkSeason(month) {
  switch (month) {
    case "December":
    case "January":
    case "February":
      return "It is Winter.";

    case "March":
    case "April":
    case "May":
      return "It is Spring.";

    case "June":
    case "July":
    case "August":
      return "It is Summer.";

    case "September":
    case "October":
    case "November":
      return "It is Autumn.";

    default:
      return "unknown month";
  }
}
console.log(checkSeason("December"));

//Question 4
//PrintArr Function
fruits = ["orange", "mango", "pawpaw", "grape"];
function printArr(Array) {
  let arrayItems;
  for (let i = 0; i < Array.length; i++) {
    arrayItems = console.log(Array[i]);
  }
  return arrayItems;
}
console.log(printArr(fruits));

//QUESTION 4
//Find Maximum first method
function findMax1(a, b, c) {
  maxNumber = Math.max(a, b, c);
  return maxNumber;
}
console.log(findMax1(0, 10, 5));
console.log(findMax1(0, -10, -2));

//Find Maximum Second method
function findMax2(a, b, c) {
  let max = a;
  if (b > max) {
    max = b;
  }
  if (c > max) {
    max = c;
  }
  return max;
}
console.log(findMax2(0, 10, 5));
console.log(findMax2(0, -10, -2));

//Question 5
//Function to print date
function showDateTime() {
  const date = new Date(2020, 0, 8, 4, 8);
  const currentDate = date.toLocaleString("en-US", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
  return currentDate;
}
console.log(showDateTime());
