// let arr = [5, 7, 34, true, "hello", false, "78"];
// console.log(arr.filter((el) => typeof el === "number"));

// const { use } = require("react");

// const { Value } = require("sass");

// let res = 12;

// console.log(Math.sqrt(KB));
// console.log(Math.cbrt(KUB));
// console.log(Math.abs("-100" --> "100"));
// console.log(Math.pow(2, 3 --> 8));

// const { Logger } = require("sass");

// let arr2 = "time1, time2, time3";
// let sorted = arr2
//   .split("")
//   .filter((el) => Number(el))
//   .reduce((acc, el) => acc + Number(el), 0);
// console.log(sorted);

// let result = sorted.split(" ").map((el) => Number(el));
// console.log(result.reduce((acc, el) => acc + el, 0));

// console.log(
//   result.reduce((acc, el) => {
//     return acc + el;
//   }, 0)
// );

// let str = "hell1o worl3d nam2e resu4lt";
// let fee = str.split(" ").filter((el) => Number(el));
// console.log(fee);

// result: 12

// Базовые задачи
//  1. Сумма двух чисел
// Напиши функцию sum(a, b), которая возвращает их сумму.
//  2. Чётное или нечётное
// Напиши функцию, которая принимает число и возвращает "even", если оно чётное, и "odd", если нечётное.
//  3. Максимум из трёх чисел
// Напиши функцию, которая возвращает наибольшее из трёх переданных чисел.
//  4. Факториал числа
// Реализуй функцию factorial(n), которая возвращает факториал числа n.
//  5. Проверка на палиндром
// Напиши функцию, которая проверяет, является ли строка палиндромом ("racecar" → true).

// ⸻

// 🟡 Средний уровень
//  1. Удаление дубликатов из массива
// Напиши функцию, которая убирает дубликаты из массива.
//  2. Анаграммы
// Проверь, являются ли две строки анаграммами друг друга ("listen" и "silent" → true).
//  3. Частота символов в строке
// Составь объект, где ключ — символ, а значение — сколько раз он встречается.
//  4. FizzBuzz
// От 1 до 100: если число делится на 3 — вывести "Fizz", на 5 — "Buzz", на оба — "FizzBuzz".
//  5. Реверс строки
// Напиши функцию reverse(str), которая переворачивает строку.
// 1. Создайте переменную и присвойте ей число. Выведите
//это число в консоль.
// const num = 12345;
// console.log(num);

// 2. Создайте две переменные с числами и сложите их.
//Выведите результат в консоль.
// const num = 50;
// const num2 = 50;
// console.log(num + num2);

// 3. Создайте переменную с числом и умножьте его на 5.
// Выведите результат в консоль.
// const num = 50;
// console.log(num * 5);

// 4. Создайте переменную с числом и проверьте, является
// ли оно четным. Выведите результат в консоль.
// const num = 30  ;
// console.log(num % 2 === 0);

// 5. Создайте переменную с числом и проверьте, является
// ли оно положительным или отрицательным. Выведите результат в консоль.
// const num = 50;
// console.log(num < 0);

// 6. Создайте переменную с дробным числом и округлите его
// до целого. Выведите результат в консоль.
// const num = 12.9;
// console.log(Math.floor(num));

// 7. Создайте переменную с числом и возведите его в квадрат.
// Выведите результат в консоль.
// const num = 5 ** 2;
// console.log(num);

// 8. Создайте переменную с числом и найдите его квадратный корень.
// Выведите результат в консоль.
// const num = 20;
// const res = Math.pow(num);
// console.log(res);

// 9. Создайте переменную с числом и проверьте, является ли оно простым.
// Выведите результат в консоль.

// 10. Создайте переменную с числом и найдите его факториал. Выведите
// результат в консоль.

// 11. Создайте переменную с числом и  выведите сообщение "Делится на 5",
// если число делится на 5, и "Не делится на 5" в противном случае.

// 12. Создайте переменную с числом и выведите сообщение "Больше 100",
//"Меньше 100" или "Равно 100", в зависимости от значения числа.

// 13. Создайте переменную с числом и выведите сообщение "Положительное",
//"Отрицательное" или "Ноль", в зависимости от знака числа.

// 14.  Создайте две переменную с числоми и выведите сообщение "Первое число
//больше второго", "Второе число больше первого" или "Числа равны".

// 15.  Вам дана переменная a=-2. Составьте условие, по которому в консоль
// будет выводиться 'positive' - если число больше 0,
// 'равно' если число равно 0, "negative" если число меньше 0.

// 16. Вам даны переменные a=10 и b=2. Выведите в консоль их произведение.

// 17. Вам даны переменные c=15 и d=2. Просуммируйте их, а результат присвойте
// переменной result. Выведите в консоль значение переменной result.

// 18. Вам даны переменные a='10' и b='99'. Сложите переменные a и b и присвойте результат
// переменной result и выведите её в консоль.

//19. Вам даны a='10' и b='99'. Сложите переменные a и b и присвойте результат
// переменной result и выведите её в консоль.

// let a = "10",
//   b = "99";
// let num = Number(a) + Number(b);
// let num = +a + +b;
// console.log(num);

//20.Вам даны переменные a=10, b=2 и c=5. Выведите в консоль их сумму.

// let arr1 = (a = 10),
//   arr2 = (b = 2),
//   arr3 = (c = 5);

// let num = arr1 + arr2 + arr3;

// console.log(num);

// Строки:
// 1. Вам дана переменная str, присвойте ей значение 'Привет, Мир!'. Выведите значение этой переменной в консоль.
// 2. Вам даны переменные str1='Привет, ' и str2='Мир!'. С помощью этих переменных и операции сложения строк выведите в консоль фразу 'Привет, Мир!'.
// 3. Вам дана переменная name, присвойте ей ваше имя. Выведите в консоль фразу 'Привет, *Имя*!'.
// 4. Вам дана переменная age , присвойте ей ваш возраст. Выведите в консоль 'Мне *Возраст* лет!'.
// 5. Вам даны четыре переменные.
// Первая - для хранения количества дней. Присвойте ей значение "365".
// Вторая - для хранения названия нашей планеты "Земля".
// Третья - для хранения примерного количества жителей нашей планеты. Присвойте ей значение "7 млрд.".
// Четвертая - для хранения слова "Солнце".
// Далее, используя текст и переменные, нужно вывести в консоль такой абзац:
// "В нашем году 365 дней. Днём у нас светит Солнце. Население планеты Земля составляет примерно 7 млрд. человек."

// Typeof:
// 1. Вам дана переменная a=50. Выведите в консоль тип значения этой переменной.
// 2. Вам даны переменные a=10, b=35. Создайте переменную result, и сделайте так, чтобы в консоли значение переменной result было string.
// 3. Вам дана переменная a=10, выведите в консоль тип этой переменной - string.

// let a = 10;
// console.log();

// let arr1 = "apple";
// let res = arr1.split("");
// res.filter((el) => {
//   return (num =
//       ? el.length
//       : el);
// });
// console.log(num);

// console.log(res);
// let ress = res.filter((el) => {
//   if (el === "a" || el === "e" || el === "o" || el === "i" || el === "u") {
//     return el;
//   }
// });

// console.log(ress);

// ? // 1/////////////////////////////////////////////////////////////////////////
// function openOrSenior(data) {
//   return data.map(([age, handicap]) => {
//     if (age >= 55 && handicap > 7) {
//       //   let res = "Senior";
//       console.log("helo");
//     } else {
//       console.log("helo");
//       //   let ress = "Open";
//     }
//   });
// }

// Дан массив: const arr = ['яблоко', 'банан', 'вишня'];
// С помощью цикла выведи каждый элемент массива.

// const arr = ["яблоко", "банан", "вишня"];

// console.log(arr);

// №1
// Выведите числа от 1 до 100
// let i = 1;
// while (i <= 100) {
//   console.log(i);
//   i++;
// }

// №2
// let n = 48;
// let m = 74;

// while (n <= m) {
//   console.log(n);
//   n++;
// }

// Выведите числа от n до m

// №3
// let arr = [];
// let addedWord // prompt
// Добавляйте вводные данные в массив пока не наполнится с 10 элементами

// while (arr.length < 10) {
//   let input = prompt(`(${arr.length + 1}/10):`);
//   if (input !== null && input.trim() !== "") {
//     arr.push(input);
//   }
// }

// console.log("Массив:", arr);

// №4
// let arr = [1,2,3,4,5,6,7,8,9,10]
// Удаляйте последний элемент массива пока в массиве не остается 5 элементов
// Посчитайте итерации

// №5
// let word = "hello";
// let count = 0;
// Найдите длину без свойства length,
// с count

// while (word[count] !== undefined) {
//   count++;
// }
// console.log(count);

// №6
// Найдите сумму чисело, пока пользователь не вводит 0

// №7
// let secretWord = "fullstack16"
// let answer; // prompt
// Сделайте мини игру у вас будет secretWord, пользователь вводит в промпт
// если угадал цикл остановится, иначе у него будет 5 попыток

// ? ///////////////
// function javascript(arr) {

// }
// console.log((arr = [1, 2, 3, 4, 3, 3, 2]));

// let arr = [2, 5, 7, 8, 10];
// console.log(
//   arr.reduce((acc, el) => {
//     if (el % 2 === 0) {
//       return acc + el;
//     }
//     return acc;
//   }, 0)
// );
// console.log(
//   arr.reduce((acc, el) => {
//     if (el % 2 !== 0) {
//       return acc * el;
//     }
//     return acc;
//   }, 1)
// );

//  Жооп:
// Жуп сандардын суммасы = 2 + 8 + 10 = 20
// Так сандардын көбөйтмөсү = 5 * 7 = 35

// let text = "Salam JavaScript dunyosy";
// let count = 0;

// console.log(
//   text.some((el) => {
//     if (el === "a") {
//       count + 1;
//     } else if (el === "e") {
//       count + 1;
//     } else if (el === "i") {
//       count + 1;
//     } else if (el === "u") {
//       count + 1;
//     } else if (el === "y") {
//       count + 1;
//     } else {
//       el
//     }
//   })
// );

// Жооп: 7 (a, a, a, i, u, o, y)

// let arr = [4, 15, 2, 9, 30, 7];

// console.log(
//   arr.reduce((acc, el) => {
//     return el > acc ? el : acc;
//   }, arr[0])
// );
// console.log(
//   arr.reduce((acc, el, idx) => {
//     return el < acc ? idx : acc;
//   }, arr[0])
// );

// Жооп:
// Эң кичине: 2 (index 2)
// Эң чоң: 30 (index 4)
// let n = 6;

// setInterval(() => {
//   if (n === 0) {
//     n = 0;
//   } else {
//     n -= 1;
//   }
//   console.log(n);
// }, 1000);

// let words = ["кичи", "орточу", "узун", "абданузун", "кыска"];

// console.log(
//   words.map((el) => {
//     el[0];
//   })
// );

// const fruits = ["apple", "banana", "orange"];
// fruits.splice(1, 3, "grape", "mango");
// console.log(fruits);

//   Задача
// Учитывая массив чисел и индекс, вернуть либо индекс наименьшего числа, которое больше элемента с заданным индексом, либо, -1если такого индекса нет (или, где применимо, Nothingаналогичное пустое значение).

// Примечания
// Возможно несколько правильных ответов. В этом случае верните любой из них.
// Указанный индекс будет находиться внутри указанного массива.
// Таким образом, указанный массив никогда не будет пустым.

// Пример
// leastLarger( [4, 1, 3, 5, 6], 0 )  =>  3
// leastLarger( [4, 1, 3, 5, 6], 4 )  => -1

// function leastLarger(a, i) {

// }

// console.log(leastLarger([4, 1, 3, 5, 6], 0));

// function doubleChar(str) {
//   let res = str
//     .split("")
//     .map((el) => el)
//     .join("");
//   return res;
// }
// console.log(doubleChar("abcd"));

// function isPalindrome(x) {

// }
// console.log((isPalindrome("bob"), true));

//? /////////////////////////////////////////////\
// function powersOfTwo(n) {
//   let result = [];
//   for (let i = 0; i <= n; i++) {
//     result.push(2 ** i);
//   }
//  return result
// }
// console.log(powersOfTwo(5));

// ? /////////////////////////////////////////////\\\

// function solution(str, ending) {
//   return str.endsWith(ending)
// }
// console.log(solution("abcde", "cde"));

// ? //////////////////////////////////////////////////////

// function largestPairSum(numbers) {
//   let res = numbers.sort((a, b) => b - a);
//   let result = res[0] + res[1];
//   console.log(res);
//   return result;
// }
// console.log(largestPairSum([10, 14, 2, 23, 19]));
// ? /////////////////////////////////////////////////////

// function alphabetPosition(text) {
//   return text
//     .toLowerCase()
//     .replace(/[^a-z]/g, "")
//     .split("")
//     .map((e) => e.charCodeAt(0) - 96)
//     .join(" ");
// }

// console.log(alphabetPosition(""));

// ? //////////////////////////////////////////////////////

// var uniqueInOrder = function (iterable) {
// let result = [];

// for (let i = 0; i < iterable.length; i++) {
//   if (i === 0 || iterable[i] !== iterable[i - 1]) {
//     result.push(iterable[i]);
//   }
// }

// return result;
// return [...iterable].filter((el, idx) => el !== iterable[idx - 1]);
// };

// console.log(uniqueInOrder("AAAABBBCCDAABBB"));

// function sumTwoSmallestNumbers(numbers) {
//   numbers.sort((a, b) => a - b);
//   return numbers[0] + numbers[1];
// }

// console.log(sumTwoSmallestNumbers([5, 8, 12, 19, 22]));

// ?  //////////////////////////////////////////////////////////////////

// function gettt(item) {
//   return item.map((el, idx) => el);
// }

// console.log(gettt(["banan"]));
// ? ////////////////////////////////////////////////////////////////////////

// function move(position, roll) {
//   return position + roll * 2;
// }
// console.log(move(4, 5));

//  ? /////////////////////////////////////////////////////////////////

// function capitalsFirst(str) {
//   let words = str.split(" ");
//   let upper = words.filter(function (x) {
//     return x.charAt(0).match(/[A-Z]/);
//   });
//   let lower = words.filter(function (x) {
//     return x.charAt(0).match(/[a-z]/);
//   });
//   return upper.concat(lower).join(" ");
// }

// // console.log(reorderWords(s));

// console.log(reorderWords("«Эй, ты уже сортируешь меня!»"));
//   ? /////////////////////////////////////////////////////////

// 1 => ['1:0', '2:0', '3:0', '4:0', '2:1', '3:1', '4:1', '3:2', '4:2', '4:3']
// let count = 0;
// const string = [
//   "1:0",
//   "2:0",
//   "3:0",
//   "4:0",
//   "2:1",
//   "3:1",
//   "4:1",
//   "3:2",
//   "4:2",
//   "4:3",
// ];
// let ress = string.join(" ").split("");
// console.log(ress.join(" "));

// const string = [
//   "1:0",
//   "2:0",
//   "3:0",
//   "4:0",
//   "2:1",
//   "3:1",
//   "4:1",
//   "3:2",
//   "4:2",
//   "4:3",
// ];

// let sum = 0;

// for (let item of string) {
//   const [left, right] = item.split(":").map(Number);
//   if (left !== right) {
//     sum += 3;
//   } else if (left === right) {
//     sum += 1;
//   }
// }

// console.log(sum);
// console.log(
//   string.map((el) => {
//     if (el[0] !== el[2]) {
//       return (sum += 3);
//     } else if (el[0] === el[2]) {
//       return (sum += 1);
//     }
//   })
// );

// 2 => "Ban"
// let str = "ban";
// for (let i = 0; i < str.length; i++) {
//   const e = str.split("");
//   console.log(e.map((el, idx) => el.repeat(idx + 1)));
// }

// 3 => "www.codewars.com#about"
// let ss = "www.codewars.com#about";
// let some = ss.indexOf("#");
// let res = ss.slice(0, some);
// console.log(res);

// 4 => Найдите все число которые выводить пользователь пока не выведить 0
// function getNumbers() {
//   let numbers = [];
//   while (true) {
//     let num = Number(prompt("Сан киргиз: "));
//     if (num === 0) break;
//     numbers.push(num);
//   }
//   return numbers;
// }
// console.log(getNumbers());

// 5 => getCount()
// function getCount(str) {
//   let count = 0;
//   const au = "aeiou";
//   for (let i = 0; i < str.length; i++) {
//     if (au.includes(str[i])) {
//       count++;
//     }
//   }
//   return count;
// }

// console.log(getCount("banana"));

//  ?  //////////////////////////////////////////////////////////////////

// function arrayPlusArray(arr1, arr2) {
//   return arr1.concat(arr2).reduce((a, b) => a + b);
// }
// console.log(arrayPlusArray([1, 2, 3], [4, 5, 6, 7]));

// ? //////////////////////////////////////////////////////////////////////

// function derive(coefficient, exponent) {
//   let a = coefficient;
//   let b = exponent;
//   const res = a * b;
//   return `${res}x^${b - 1}`;
// }

// function derive(a, b) {
//   return a * b + "x^" + (b - 1);
// }
// console.log(derive(7, 8));

// ? ///////////////////////////////////////////////////////////////////////////////

// const zeroFuel = (distanceToPump, mpg, fuelLeft) => {
//   return fuelLeft * mpg >= distanceToPump;
// };
// console.log(zeroFuel(50, 25, 2));

// ? ///////////////////////////////////////////////////////////////////////////

// function multiTable(number) {
//   let result = "";
//   for (let i = 1; i <= 10; i++) {
//     result += `${number} * ${i} = ${number * i}\n`;
//   }
//   return result;
//   let result = "";
//   for (let i = 1; i <= 10; i++) {
//     result += `${i} * ${number} = ${i * number}`;
//     if (i < 10) result += "\n";
//   }
//   return result;
// }
// console.log(multiTable(5));

// ? /////////////////////////////////////////////////////////////////////////////////////

// function betterThanAverage(classPoints, yourPoints) {
//   let res = classPoints.reduce((acc, el) => acc + el, 0);
//   let result = res / classPoints.length;
//   return result < yourPoints;
// return yourPoints > classPoints.reduce((a, b) => a + b, 0) / classPoints.length;
// return (
//   yourPoints > classPoints.reduce((acc, el) => (acc + el,0) / classPoints.length)
// );
// }

// console.log(betterThanAverage([80, 70, 55, 44, 33], 77  ));

// ? //////////////////////////////////////////////////////////////////////////////////

// function numberToString(num) {
//   return String(num);
// }

// console.log(numberToString(123));

// ? //////////////////////////////////////////////////////////////////////////////////////
// const reverseSeq = (n) => {
//   let res = [];
//   for (let i = n; i > 0; i--) {
//     res.push(i);
//   }
//   return res;
// };

// console.log(reverseSeq(5));

// ? /////////////////////////////////////////////////////////////////////

// function first(arr, n) {
//   if (n >= 0) {
//     return arr.splice(arr, n);
//   }
//   return arr.splice(arr, 1);
// }
// console.log(first(["a", "b", "c", "d", "e"]));

//  ? ////////////////////////////////////////////////////////////////

// function reverseWords(str) {
//   return str.split(" ").reverse().join(" ");
// }
// console.log(
//   reverseWords("The greatest victory is that which requires no battle")
// );

// ? ///////////////////////////////////////////////////////////////////////////

// function squareOrSquareRoot(array) {
//   const result = [];
//   for (let i = 0; i < array.length; i++) {
//     const num = array[i];
//     const root = Math.sqrt(num);
//     if (Number.isInteger(root)) {
//       result.push(root);
//     } else {
//       result.push(num ** 2);
//     }
//   }
//   return result;
// }

// console.log(squareOrSquareRoot([4, 3, 9, 7, 2, 1]));

// ? ///////////////////////////////////////////////////////////////////////////

// function findAverage(array) {
//   if (array.length === 0) return 0;

//   let sum = 0;
//   for (let i = 0; i < array.length; i++) {
//     sum += array[i];
//   }
//   return sum / array.length;
// }

// console.log(findMiddle([1, 2, 4, 5, 4, 3, 4, 5]));

//  ? //////////////////////////////////////////////////////////////////////////

// var summation = function (num) {
//   let sum = 0;
//   for (let i = 1; i <= num; i++) {
//     sum += i;
//   }
//   return sum;
// };

// function summation(num) {
//   return (num * (num + 1)) / 2;
// }

// console.log(summation(11));

//  ? ///////////////////////////////////////////////////////////////////////
// function bonusTime(salary, bonus) {
// if (bonus) {
//   return   `£${salary * 10}`
// } else {
//   return `£${salary}`
// }
// }

// ? ////////////////////////////////////////////////////////////////////////

// String.prototype.toAlternatingCase = function () {
//   return this.split("")
//     .map((el) =>
//       el === el.toUpperCase() ? el.toLowerCase() : el.toUpperCase()
//     )
//     .join("");
// };

// ? ////////////////////////////////////////////////////////////////////////////////

// function _if(bool, func1, func2) {
//   return bool ? func1() : func2();
// }
// console.log(
//   _if(
//     true,
//     () => "1",
//     () => "2"
//   )
// );

//  ? ///////////////////////////////////////////////////////////////////////////

// let database = [
//   {
//     title: "Samsung S10",
//     price: 800,
//     count: 6,
//     category: "samsung",
//   },
//   {
//     title: "iPhone 13 Pro",
//     price: 1200,
//     count: 9,
//     category: "apple",
//   },
//   {
//     title: "Xiaomi Mi 10",
//     price: 500,
//     count: 2,
//     category: "xiaomi",
//   },
//   {
//     title: "Samsung S9",
//     price: 600,
//     count: 4,
//     category: "samsung",
//   },
//   {
//     title: "iPhone 11",
//     price: 850,
//     count: 1,
//     category: "apple",
//   },
// ];

// function task1(obj, word) {
//   return obj.filter((el) => {
//     return el.category === word;
//   });
// }
// console.log(task1(database, "apple"));

// ? ///////////////////////////////////////////////////////////////////////////////

// ПОИСК
// Дан массив с товарами
// let database = [
//   {
//     title: "Samsung S10",
//     price: 800,
//     count: 6,
//     category: "samsung",
//   },
//   {
//     title: "iPhone 13 Pro",
//     price: 1200,
//     count: 9,
//     category: "apple",
//   },
//   {
//     title: "Xiaomi Mi 10",
//     price: 500,
//     count: 2,
//     category: "xiaomi",
//   },
//   {
//     title: "Samsung S9",
//     price: 600,
//     count: 4,
//     category: "samsung",
//   },
//   {
//     title: "iPhone 11",
//     price: 850,
//     count: 1,
//     category: "apple",
//   },
// ];

// function task1(obj, word) {
//   return obj.filter((el) => {
//     return el.title.toLowerCase() === word.toLowerCase();
//   });
// }
// console.log(task1(database, "samsung s9"));

//  ? ///////////////////////////////////////////////////////////////////////////////

// let employees = [
//   { name: "Jack", salary: 10000, overTime: 4 },
//   { name: "Tom", salary: 15000, overTime: 3 },
//   { name: "Jessica", salary: 20000, overTime: 9 },
//   { name: "Helen", salary: 25000, overTime: 2 },
//   { name: "Peter", salary: 30000, overTime: 7 },
// ];

// function checkTask(a) {
//   return a.map((el) => {
//     const bonus = el.salary + el.overTime * 200;
//     return {
//         name: el.name,
//         salary: bonus + el.salary
//     }
//   });
// }
// console.log(checkTask(employees));

// ? //////////////////////////////////////////////////////////////////////////////////////////////////////

// Создать функцию checkTask, которая будет рассчитывать расход топлива автомобиля,
// будет принимать 2 аргумента

// 1-й сколько понадобилось топлива на это

// 2-й сколько всего километров проехали

// затем функция должна рассчитать сколько ушло топлива на 100 км и вернуть результат вида:

// 'На 100км было израсходовано 10 литров топлива'
// Например:

// console.log(checkTask(10, 20))
// На 100км было израсходовано 50.0 литров топлива

// function checkTask(km, u) {
//   let res = (km / u) * 100;
//   console.log(res);

// }

// console.log(checkTask(50, 100));

//  ? //////////////////////////////////////////////////////////////////////////////////////////

// let users = [
//   { name: "Jack", age: 35, work: "IT-backend developer" },
//   { name: "Helen", age: 35, work: "Nurse" },
//   { name: "Bob", age: 35, work: "Driver" },
//   { name: "Jessica", age: 35, work: "IT-frontend developer" },
//   { name: "Helga", age: 35, work: "IT-HR" },
// ];
// function checkTask(a) {
//   return a.map((el) => {
//     let res = el.name;
//     console.log(
//       `Здравствуйте '${el.name}', в магазине Sulpak идет акция скидка на все ноутбуки 10%`
//     );
//   });
// }
// console.log(checkTask(users));

// ? ///////////////////////////////////////////////////////////////////////////////////////////

// let students = [
//   { student: "Jack", marks: 43 },
//   { student: "Tom", marks: 92 },
//   { student: "Helen", marks: 85 },
//   { student: "Peter", marks: 58 },
//   { student: "Jessica", marks: 78 },
// ];

// function checkTask(s) {
//   return s.sort((a, b) => b.marks - a.marks);
// }

// console.log(checkTask(students));

// ? ///////////////////////////////////////////////////////////////////////////////////////////////

// let str = "Hello";
// let num = 0;

// for (let i = 0; i < str.length; i++) {
//   if (i % 2 === 0) {
//     console.log(str[i]);
//   }
// }

//  ? ////////////////////////////////////////////////////////////////////////////////////////////////

// 120
// т.к. 120 = 2 x 3 x 4 x 5
// let nums = [2, 3, 4, 5];
// let nn = 1;
// for (const num of nums) {
//   nn *= num;
// }

// console.log(nn);

//  ? /////////////////////////////////////////////////////////////////////////////////

// let obj = {
//   Бишкек: "Кыргызстан",
//   Минск: "Беларусь",
//   Москва: "Россия",
//   Киев: "Украина",
// };
// for (const city in obj) {
//   console.log(`${city} - это ${obj[city]} `);
// }

// ? //////////////////////////////////////////////////////////////////////////////////////

// let num = [2, 5, 9, 15, 0, 4];
// let r = 0;
// for (const nu of num) {
//   if (nu % 2 === 0) {
//     r += nu;
//   }
// }
// console.log(r);

// ? ////////////////////////////////////////////////////////////////////////////////////////

// ['aaaqqq', 'zzzqq']
// let res = ["aaa", "aaaqqq", "zzzqq", "zz", "qsaa", "q", "az"];
// res.filter((el) => {
//   if (el.length >= 5) {
//     console.log(el);

//   }
// });

// ? ///////////////////////////////////////////////////////////////////////////////////////////

// let arr1 = [1, 2, 3];
// let arr2 = [4, 5, 6];
// let re = [];
// for (const el of arr1) {
//   re.push(el);
// }
// for (const el of arr2) {
//   re.push(el);
// }
// console.log(re);

// ? //////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// let users = [
//   { name: "Jack", age: 15 },
//   { name: "Helen", age: 34 },
//   { name: "Tom", age: 20 },
//   { name: "Bob", age: 54 },
//   { name: "Jessica", age: 13 },
// ];

// function getTask(arr) {
//   let result = arr.filter((el) => el.age > 18);
//   return result.map((el) => {
//     return `Hello, (${el.name}), the grand sale has begun, prices are reduced by 20%!`;
//   });
// }
// console.log(getTask(users));

//  ? ////////////////////////////////////////////////////////////////////////////////////////////////////////

// const numbers = [5, 10, 15, 20];
// let res = 0;

// for (const el of numbers) {
//   res += el;
// }
// console.log(res);

// ? ////////////////////////////////////////////////////////////////////////////////////////////////////////////

// const fruits = ["apple", "banana", "cherry"];
// let n = [];
// for (const el of fruits) {
//   console.log(el.toUpperCase());
// }

//  ? ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// const nums = [1, 2, 3, 4, 5, 6, 7, 8];
// for (const el of nums) {
//   if (el % 2 === 0) {
//     console.log(el);
//   }
// }

// ? ///////////////////////////////////////////////////////////////////////////////////////////////////////////////

// const words = ["hi", "javascript", "forof", "task"];
// for (const el of words) {
//   console.log(el.length);
// }

// ? //////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// const arr1 = [1, 2, 3];
// const arr2 = [4, 5, 6];
// let re = [];

// for (const el of arr1) {
//   re.push(el);
// }
// for (const el of arr2) {
//   re.push(el);
// }
// console.log(re);

// ? //////////////////////////////////////////////////////////////////////////////////

// const n = [4, 5, 6];
// const re = [];
// for (const [idx, el] of n.entries()) {
//   re.push(el + idx);
// }
// console.log(re);

// ? ///////////////////////////////////////////////////////////////////////////////////

// const fruits = ["apple", "banana", "cherry"];
// const re = [];

// for (const [idx, el] of fruits.entries()) {
//   console.log(` ${idx}: ${el}`);
// }

// ? ///////////////////////////////////////////////////////////////////////////////////

// const arr1 = [1, 2, 3];
// const arr2 = [4, 5, 6];
// const re = [];

// for (const [idx, el] of arr1.entries()) {
//   re.push(el + arr2[idx]);
// }
// console.log(re);

//  ? ///////////////////////////////////////////////////////////////////////////////

// const arr1 = [1, 2, 3];
// const arr2 = [4, 5, 6];
// const arr3 = [7, 8, 9];
// const re = [];
// for (const [idx, el] of arr1.entries()) {
//   re.push(el + arr2[idx] + arr3[idx]);
// }
// console.log(re);

// ? /////////////////////////////////////////////////////////////////////////////////

// const arr1 = [1, 2, 3, 10];
// const arr2 = [4, 5, ];
// const re = [];

// for (const [idx, el] of arr2.entries()) {
//   re.push(el + arr1[idx]);
// }
// console.log(re);

//  ? /////////////////////////////////////////////////////////////////////////////////

// const arr1 = [1, 2, 3, 10];
// const arr2 = [4, 5];
// const arr3 = [7, 8, 9, 12, 15];
// const re = [];
// const minLength = Math.min(arr1.length, arr2.length, arr3.length);

// for (const [idx, el] of arr1.entries()) {
//   if (idx < minLength) {
//     re.push(el + arr2[idx] + arr3[idx]);
//   }
// }

// console.log(re);

//  ? //////////////////////////////////////////////////////////////////////////////

// const numbers = [10, 15, 20, 25, 30];
// for (const key in numbers) {
//   if (numbers[key] % 2 === 0) {
//     console.log(key+":", numbers[key]);
//   }
// }

// ? //////////////////////////////////////////////////////////////////////////////

// const student = {
//   name: "Ali",
//   age: 20,
//   grade: "A",
//   city: "Bishkek",
// };

// for (const key in student) {
//   console.log(key + ":", student[key]);
// }

// ? /////////////////////////////////////////////////////////////////////////////

// const scores = {
//   math: 90,
//   english: 75,
//   physics: 85,
//   chemistry: 60,
// };

// for (const key in scores) {
//   if (scores[key] >= 85) {
//     console.log(key + ":", scores[key]);
//   }
// }

// ? /////////////////////////////////////////////////////////////////////////////

// const products = {
//   apple: 50,
//   banana: 30,
//   cherry: 20,
// };
// for (const key in products) {
//   let re = products[key] + products[key];
//   console.log(key + ":" , re);
//   products[key] = products[key] * 2;
// }
// console.log(products);

// ? /////////////////////////////////////////////////////////////////////////////

// const products = [
//   { name: "apple", price: 50 },
//   { name: "banana", price: 30 },
//   { name: "cherry", price: 20 },
// ];
// for (const key in products) {
//   products[key].price *= 2;
// }
// console.log(products);

// ? /////////////////////////////////////////////////////////////////////////////

// const products = [
//   { name: "apple", price: 50, quantity: 10 },
//   { name: "banana", price: 30, quantity: 5 },
//   { name: "cherry", price: 20, quantity: 8 },
// ];
// for (const i in products) {
//   for (const key in products[i]) {
//     console.log(key + ":", products[i][key]);
//   }
// }

// let e = [1, 2, 3, 4, 5];
// console.log(e.map((el)=> el **2));

// ? ///////////////////////////////////////////////////////////////////////////

var firstName = {
  A: "Alpha",
  B: "Beta",
  C: "Cache",
  L: "Logic",
};
var surname = {
  A: "Analogue",
  B: "Bomb",
  C: "Catalyst",
  B: "Brentwood",
};

function aliasGen(first, last) {
  let firstLetterName = first[0].toUpperCase();
  let firstLetterSurname = last[0].toUpperCase();

  if (!firstLetterName.match(/[A-Z]/) || !firstLetterSurname.match(/[A-Z]/)) {
    return "Your name must start with a letter from A - Z.";
  }

  return firstName[firstLetterName] + " " + surname[firstLetterSurname];
}

console.log(aliasGen("limon", "b"));
