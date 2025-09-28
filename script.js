// function getMin(a, b) {
//   return a < b ? a : b;
// }

// let num1 = prompt("Введите первое число:");
// let num2 = prompt("Введите второе число:");

// alert("Меньшее число: " + getMin(num1, num2));






// let number = prompt("Введите число: ", "10");

// let step = prompt("Введите степень, в которую нужно возвести число:", "2");

// function pow(x, n) {
//   let result = x;
//     for (let i = 1; i < n; i++) {
//         result *= x;
//     }
//     return result;
// }

// alert(pow(number, step));





// let number1 = prompt("Введите число: ", "10");

// let number2 = prompt("Введите второе число: ", "2");

// let znak = prompt("Введите знак (+, -, *, /):", "+");

// function calc(x, y, op) {
//   let result;
//     switch (op) {
//         case "+":
//             result = x + y;
//             break;
//         case "-":
//             result = x - y;
//             break;  
//         case "*":
//             result = x * y;
//             break;
//         case "/":
//             result = x / y;
//             break;
//         default:
//             return "Неизвестная операция";
//     }
//     return result;
// }
// alert(calc(+number1, +number2, znak));



// let number = prompt("Введите число: ", "10");

// function isEven(n) {
//   if (n < 0) n = -n;  
//     if (n === 0) return true;
//     if (n === 1) return false;
//     return isEven(n - 2);
// }

// if (isEven(number)) {
//     alert("Число четное");
// }

// else {
//     alert("Число нечетное");
// }




// let number = prompt("Введите число от 2 до 9: ", "9");

// if (number < 2 || number > 9) {
//     alert("Число вне диапазона");
// }

// function tablicaUmnozheniya(n) {
//   for (let i = 1; i <= 10; i++) {
//       let result = n * i;
//       alert(`${n} * ${i} = ${result}`);
//   }
//     return;
// }

// tablicaUmnozheniya(number);

// alert(tablicaUmnozheniya(number));




