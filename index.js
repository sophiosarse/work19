// let a = 2 + 2;
//
// switch (a) {
//     case 3:
//         console.log( 'Too small' );
//         break;
//     case 4:
//         console.log( 'Exactly!' );
//         break;
//     case 5:
//         console.log( 'Too big' );
//         break;
//     default:
//         console.log( "I don't know such values" );
// }

// let a = 2 + 2;
//
// switch (a) {
//     case 3:
//         console.log( 'Too small' );
//     case 4:
//         console.log( 'Exactly!' );
//     case 5:
//         console.log( 'Too big' );
//     default:
//         console.log( "I don't know such values" );
// }

// let a = "1";
// let b = 0;
//
// switch (+a) {
//     case b + 1:
//         console.log("this runs, because +a is 1, exactly equals b+1");
//         break;
//
//     default:
//         console.log("this doesn't run");
// }

// let a = 3;
//
// switch (a) {
//     case 4:
//         console.log('Right!');
//         break;
//
//     case 3:
//     case 5:
//         console.log('Wrong!');
//         console.log("Why don't you take a math class?");
//         break;
//
//     default:
//         console.log('The result is strange. Really.');
// }

// let arg = prompt("Enter a value?");
// switch (arg) {
//     case '0':
//     case '1':
//         console.log( 'One or zero' );
//         break;
//
//     case '2':
//         console.log( 'Two' );
//         break;
//
//     case 3:
//         console.log( 'Never executes!' );
//         break;
//     default:
//         console.log( 'An unknown value' );
// }

// let a = +prompt('a?', '');
//
// switch (a) {
//     case 0:
//         console.log( 0 );
//         break;
//
//     case 1:
//         console.log( 1 );
//         break;
//
//     case 2:
//     case 3:
//         console.log( '2,3' );
//         break;
// }

// function showMessage() {
//     console.log( 'Hello everyone!' );
// }
//
// showMessage();
// showMessage();

// function showMessage() {
//     let message = "Hello, I'm JavaScript!";
//
//     console.log( message );
// }
//
// showMessage();

// let userName = 'John';
//
// function showMessage() {
//     let message = 'Hello, ' + userName;
//     console.log(message);
// }
//
// showMessage();

// let userName = 'John';
//
// function showMessage() {
//     userName = "Bob";
//
//     let message = 'Hello, ' + userName;
//     console.log(message);
// }
//
// console.log( userName );
//
// showMessage();
//
// console.log( userName );

// let userName = 'John';
//
// function showMessage() {
//     let userName = "Bob";
//
//     let message = 'Hello, ' + userName;
//     console.log(message);
// }
//
// showMessage();
//
// console.log( userName );

// function showMessage(from, text) {
//     console.log(from + ': ' + text);
// }
//
// showMessage('Ann', 'Hello!');
// showMessage('Ann', "What's up?");

// function showMessage(from, text) {
//
//     from = '*' + from + '*';
//
//     console.log( from + ': ' + text );
// }
//
// let from = "Ann";
//
// showMessage(from, "Hello");
//
// console.log( from );

// function showMessage(from, text = "no text given") {
//     console.log( from + ": " + text );
// }
//
// showMessage("Ann");

// function checkAge(age) {
//     if (age >= 18) {
//         return true;
//     } else {
//         return confirm('Do you have permission from your parents?');
//     }
// }
//
// let age = prompt('How old are you?', 18);
//
// if ( checkAge(age) ) {
//     console.log( 'Access granted' );
// } else {
//     console.log( 'Access denied' );
// }

// function showPrimes(n) {
//     nextPrime: for (let i = 2; i < n; i++) {
//
//         for (let j = 2; j < i; j++) {
//             if (i % j == 0) continue nextPrime;
//         }
//
//         console.log( i );
//     }
// }

// function showPrimes(n) {
//
//     for (let i = 2; i < n; i++) {
//         if (!isPrime(i)) continue;
//
//         console.log(i);
//     }
// }
//
// function isPrime(n) {
//     for (let i = 2; i < n; i++) {
//         if ( n % i == 0) return false;
//     }
//     return true;
// }

// function sayHi() {
//     console.log( "Hello" );
// }
//
// console.log( sayHi );

// function sayHi() {
//     alert( "Hello" );
// }
//
// let func = sayHi;
//
// func();
// sayHi();

// let sayHi = () => console.log("Hello!");
//
// sayHi();

// let age = prompt("What is your age?", 18);
//
// let welcome = (age < 18) ?
//     () => console.log('Hello!') :
//     () => console.log("Greetings!");
//
// welcome();

// let sum = (a, b) => {
//     let result = a + b;
//     return result;
// };
//
// console.log( sum(1, 2) );

// function ask(question, yes, no) {
//     if (confirm(question)) yes();
//     else no();
// }
//
// ask(
//     "Do you agree?",
//     () => console.log("You agreed."),
//     () => console.log("You canceled the execution.")
// );

// let obj = {
//     0: "test"
// };
//
// console.log( obj["0"] );
// console.log( obj[0] );

// let user = {};
// user.name = "John";
// user.surname = "Smith";
// user.name = "Pete";
// delete user.name;

// function isEmpty(obj) {
//     for (let key in obj) {
//         return false;
//     }
//     return true;
// }

// let salaries = {
//     John: 100,
//     Ann: 160,
//     Pete: 130
// };
//
// let sum = 0;
// for (let key in salaries) {
//     sum += salaries[key];
// }
//
// console.log(sum);

// function multiplyNumeric(obj) {
//     for (let key in obj) {
//         if (typeof obj[key] == 'number') {
//             obj[key] *= 2;
//         }
//     }
// }