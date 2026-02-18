// // function parentFunction(params) {
// //     let parentUser = "parent Jatin"
// //     function childrenFunction(params) {
// //         console.log(parentUser);

// //     }
// //     return childrenFunction
// // }

// // let result = parentFunction()

// // result()


// // function outer() {

// //     let count = 0;
// //     function inner() {
// //         count++
// //         console.log(count);

// //     }
// //     return inner


// // }

// // let counter = outer()
// // counter()
// // counter()
// // counter()

// // function createMultiplier(x) {
// //     return function (num) {
// //         return num * x

// //     }
// // }

// // let double = createMultiplier(5)

// // console.log(double(2));


// // function outers() {
// //     let count = 0;
// //     return function inner() {
// //         count++;
// //         console.log(count);
// //     }
// // }

// // let fn = outers();
// // fn();
// // fn();
// // fn();

// for (var i = 2; i <= 5; i++) {
//     (function loopFuntion(currentValue) {
//         setTimeout(() => {
//             // console.log(currentValue);

//         }, currentValue * 1000)
//     })(i)


// }

// for (let i = 1; i <= 7; i++) {
//     setTimeout(() => {
//         // console.log(i);

//     }, i * 2000)
// }


// function greet(names, callback) {
//     // console.log("Hello");
//     names()
//     callback()



// }
// function aftergreeting() {
//     // console.log('Welcome to Javascript');



// }
// greet(aftergreeting, aftergreeting)


// function mainFunction(callback) {
//     setTimeout(function () {
//         callback()

//     }, 2000)

// }

// function complete(params) {
//     // console.log("Task is completed");

// }
// mainFunction(complete)


// function mainTask(callback) {
//     callback()
// }

// function calling(params) {
//     setTimeout(() => {
//         // console.log("Task is complete");

//     }, 2000)
// }

// mainTask(calling)

// setTimeout(() => {
//     // console.log("step 1 completed");
//     setTimeout(() => {
//         // console.log("step 1 completed");

//         setTimeout(() => {
//             // console.log("step 1 completed");

//         }, 1000)
//     }, 1000)

// }, 1000)

// function add(a, b, callback) {

//     let result = a + b
//     callback(result)

// }

// function finalAdd(result) {
//     // console.log("the total value " + result);

// }

// add(4, 5, finalAdd)

// // console.log("Start");

// setTimeout(() => {
//     // console.log("Inside Timeout");
// }, 0);

// // console.log("End");



// let MyPromise = new Promise((resolved, rejected) => {
//     if (true) {

//         setTimeout(() => {
//             resolved("Task is completed")
//         }, 3000)

//     } else {
//         rejected("Task is not complete")
//     }
// })
// MyPromise.then((result) => {
//     console.log(result);

// }).catch((error) => {
//     console.log(error);

// })


// const myNumber = new Promise((rejected) => {
//     let num = 1
//     if (num < 10) {
//         console.log("rejected");

//     } else {
//         console.log("number is correct");

//     }
// })
// myNumber.then((result) => {
//     console.log(result);

// }).catch((err) => {
//     console.log(err);

// })


// let myData = new Promise((resolved, rejected) => {
//     setTimeout(() => {
//         resolved(6)
//     }, 1000)

// })
// myData.then((result) => {
//     console.log("step1" + result);
//     return result * 2


// }).then((result) => {
//     console.log("step" + result);
//     return result + 4

// }).catch((err) => {
//     console.log(err);

// })


// let foodOrder = new Promise((resolve, rejected) => {
//     item = false
//     if (item) {
//         resolve("items is resolved")
//     } else {
//         rejected("items is rejected")
//     }
// })

// foodOrder.then((result) => {
//     console.log(result);

// }).catch((err) => {
//     console.log(err);

// })

// function foodOrders(params) {
//     return new Promise((resolve, rejected) => {
//         let item = true
//         if (item) {
//             resolve("complete")

//         } else {
//             rejected("rejected")
//         }
//     })
// }

// async function foodOrdering(params) {
//     try {
//         let result = await foodOrders()
//         console.log(result);

//     } catch (error) {
//         console.log(error);

//     }

// }
// foodOrdering()



/*1️⃣ Even or Odd

Write a function that takes a number and returns:

"Even" if number is even

"Odd" if number is odd

👉 Use === operator.*/

function evenOdd(num) {
    let numbers = num
    if (numbers % 2 === 0) {
        console.log("The num is even");

    } else {
        console.log("The num us odd");

    }

}
evenOdd(3)
let sum = 0
for (let i = 0; i <= 5; i++) {
    sum = sum + i

}
console.log(sum);


function factorial() {
    let fatorials = 1
    for (let i = 1; i <= 5; i++) {
        fatorials = fatorials * i

    }
    console.log(fatorials);

}
factorial()

function primeNumber(params) {
    let num = 12
    if (num <= 1) {
        console.log("Number is not prime number");
        return
    }
    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            console.log(" Number is not a prime Number");
            return
        }

    }
    console.log("Number is prime number");

}
primeNumber()

const reversNum = 1234
const result = reversNum.toString().split("").reverse().join('')
console.log(result);


function createCounter() {
    let num = 0
    function counter(params) {
        num++;
        console.log(num);


    }
    return counter

}
const counter = createCounter()
counter(1)
counter(1)
counter(1)


function multiplier(params) {
    let num = params
    function double(params) {
        let result = num * params
        console.log(result);

    }
    return double

}
const double = multiplier(4)
double(5)


console.log(a);
var a = 10;
// here the output will be undefined because we call the varibale before intialization and it goes to hoisting because it is var it store in global variable and it give the output undefined

// console.log(b);
// let b = 20;
//  it goes to hoisting and it goes to temporal zone so ther give the output is b defined before initialization

// sum(5, 5);

// function sum(a, b) {
//     return a + b;
// }
// the sum function is also hoisted and gives to the output undefined

console.log(5 == "5");  // it check the value and print it true or false it is not strict
console.log(5 === "5");// it check strict chek and print it true or false 


function checkNumber(num) {
    if (typeof num === "string") {
        num = Number(num)


    }
    return num ** 2
}
console.log(checkNumber("12"));
console.log(checkNumber(18));


function mainFuntion(a, b, operation) {

    operation()
    return operation(a, b)

}

function add(x, y) {
    return x + y


}
function multiplay(x, y) {
    return x * y
}

console.log(mainFuntion(5, 3, add));
console.log(mainFuntion(5, 8, multiplay));

console.log("Start");

setTimeout(() => {
    console.log("Middle");
}, 0);

console.log("End");


const mypromise = new Promise((resolve, reject) => {
    let number = 5
    setTimeout(() => {
        resolve(number ** 2)
    }, 2000)
})
mypromise.then((result) => {
    console.log(result);

}).catch((err) => {
    console.log(err);

})

function MyPromiseS(number) {
    return new Promise((resolve, reject) => {

        setTimeout(() => {
            resolve(number ** 2)
        }, 2000)
    })
}
MyPromiseS(4)
    .then(result => console.log(result))
    .catch(err => console.log(err))



function square(num) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(num ** 2)
        }, 2000);
    })
}


async function getResult() {
    let result = await square(7);
    console.log(result);
}
getResult()

function fibonacci(n) {
    let a = 0;
    let b = 2;
    for (let i = 0; i < n; i++) {
        console.log(a);
        let next = a + b
        a = b;
        b = next


    }

}
fibonacci(7)



