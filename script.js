

        //Reverse a String: Write a function that reverses a given string.

        function reverseString(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}

console.log(reverseString("hello"));
console.log(reverseString("ismail"));
console.log(reverseString("dog"));


//Count Characters: Create a function that counts the number of characters in a string.

function countCharacters(str) {
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    count++;
  }
  return count;
}
console.log(countCharacters("hi my name is ismail!"));

//Capitalize Words: Implement a function that capitalizes the first letter of each word in a sentence.

function capitalizeWords(sentence) {
  let result = "";
  let capitalizeNext = true;

  for (let i = 0; i < sentence.length; i++) {
    let char = sentence[i];

    if (char === " ") {
      result += char;
      capitalizeNext = true;
    } else {
      if (capitalizeNext) {
        result += char.toUpperCase();
        capitalizeNext = false;
      } else {
        result += char.toLowerCase();
      }
    }
  }

  return result;
}
console.log(capitalizeWords("hello my name is ismail"));

//Find Maximum and Minimum: Write functions to find the maximum and minimum values in an array of numbers.

function minmax(arr) {
  let max = arr[0];
  let min = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
    if (arr[i] < min) {
      min = arr[i];
    }
  }

  return [min, max];
}


console.log(minmax([1, 2, 3, 4, 5, 6, 7, 8, 9]));

//Sum of Array: Create a function that calculates the sum of all elements in an array.

function SumOfArray (arr) {
    let count = 0;
    for (let i = 0 ; i < arr.length ; i++){
        count+=arr[i];
    }
    return count;
}
console.log(SumOfArray([1, 2, 3, 4, 5]));

//Filter Array: Implement a function that filters out elements from an array based on a given condition.

const arr = [1, 2, "a", "b"];
const result = arr.filter(item => typeof item === "number");
console.log(result);

//Factorial: Write a function to calculate the factorial of a given number.

function factorial(n){
    if (n < 0) return undifined;
    let result = 1;
    for (let i = 1 ; i<=n ; i++){
        result*=i;
    }
    return result;
}
console.log(factorial(6));

//Prime Number Check: Create a function to check if a number is prime or not.

function isPrime(n) {
  if (n <= 1) return false;

  for (let i = 2; i < n; i++) {
    if (n % i === 0) return false;
  }

  return true;
}
console.log(isPrime(12));
console.log(isPrime(17));

//Fibonacci Sequence: Implement a function to generate the Fibonacci sequence up to a given number of terms. (search on the net )

function fibonacci(n) {
  if (n <= 0) return []; 
  if (n === 1) return [0]; 

  const fib = [0, 1]; 

  for (let i = 2; i < n; i++) {
    fib[i] = fib[i - 1] + fib[i - 2];
  }

  return fib;
}
console.log(fibonacci(10));
