// function parentFunction(params) {
//     let parentUser = "parent Jatin"
//     function childrenFunction(params) {
//         console.log(parentUser);

//     }
//     return childrenFunction
// }

// let result = parentFunction()

// result()


// function outer() {

//     let count = 0;
//     function inner() {
//         count++
//         console.log(count);

//     }
//     return inner


// }

// let counter = outer()
// counter()
// counter()
// counter()

// function createMultiplier(x) {
//     return function (num) {
//         return num * x

//     }
// }

// let double = createMultiplier(5)

// console.log(double(2));


// function outers() {
//     let count = 0;
//     return function inner() {
//         count++;
//         console.log(count);
//     }
// }

// let fn = outers();
// fn();
// fn();
// fn();

for (var i = 2; i <= 5; i++) {
    (function loopFuntion(currentValue) {
        setTimeout(() => {
            // console.log(currentValue);

        }, currentValue * 1000)
    })(i)


}

for (let i = 1; i <= 7; i++) {
    setTimeout(() => {
        // console.log(i);

    }, i * 2000)
}


function greet(names, callback) {
    // console.log("Hello");
    names()
    callback()



}
function aftergreeting() {
    // console.log('Welcome to Javascript');



}
greet(aftergreeting, aftergreeting)


function mainFunction(callback) {
    setTimeout(function () {
        callback()

    }, 2000)

}

function complete(params) {
    // console.log("Task is completed");

}
mainFunction(complete)


function mainTask(callback) {
    callback()
}

function calling(params) {
    setTimeout(() => {
        // console.log("Task is complete");

    }, 2000)
}

mainTask(calling)

setTimeout(() => {
    // console.log("step 1 completed");
    setTimeout(() => {
        // console.log("step 1 completed");

        setTimeout(() => {
            // console.log("step 1 completed");

        }, 1000)
    }, 1000)

}, 1000)

function add(a, b, callback) {

    let result = a + b
    callback(result)

}

function finalAdd(result) {
    // console.log("the total value " + result);

}

add(4, 5, finalAdd)

// console.log("Start");

setTimeout(() => {
    // console.log("Inside Timeout");
}, 0);

// console.log("End");



let MyPromise = new Promise((resolved, rejected) => {
    if (true) {

        setTimeout(() => {
            resolved("Task is completed")
        }, 3000)

    } else {
        rejected("Task is not complete")
    }
})
MyPromise.then((result) => {
    console.log(result);

}).catch((error) => {
    console.log(error);

})


const myNumber = new Promise((rejected) => {
    let num = 1
    if (num < 10) {
        console.log("rejected");

    } else {
        console.log("number is correct");

    }
})
myNumber.then((result) => {
    console.log(result);

}).catch((err) => {
    console.log(err);

})


let myData = new Promise((resolved, rejected) => {
    setTimeout(() => {
        resolved(6)
    }, 1000)

})
myData.then((result) => {
    console.log("step1" + result);
    return result * 2


}).then((result) => {
    console.log("step" + result);
    return result + 4

}).catch((err) => {
    console.log(err);

})


let foodOrder = new Promise((resolve, rejected) => {
    item = false
    if (item) {
        resolve("items is resolved")
    } else {
        rejected("items is rejected")
    }
})

foodOrder.then((result) => {
    console.log(result);

}).catch((err) => {
    console.log(err);

})

function foodOrders(params) {
    return new Promise((resolve, rejected) => {
        let item = true
        if (item) {
            resolve("complete")

        } else {
            rejected("rejected")
        }
    })
}

async function foodOrdering(params) {
    try {
        let result = await foodOrders()
        console.log(result);

    } catch (error) {
        console.log(error);

    }

}
foodOrdering()