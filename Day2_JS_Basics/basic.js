function outerFunction() {
    let value = "this is parent variable"
    function innerFunction(params) {
        console.log(value);

    }
    return innerFunction
}
let result = outerFunction()

result();


function greet(name, age) {
    console.log("my name is " + name + "my age is" + age);

}
function processUser(callback) {

    let userName = 'Jatin'
    let userAge = 26
    callback(userName, userAge)
}

processUser(greet)
const myPromise = new Promise(function (resolved, rejected) {
    if (false) {
        setTimeout(function (params) {
            resolved("food is successfully delivery....!")
        }, 2000)

    } else {
        rejected("food is not delivered....")
    }
})
myPromise.then(function (result) {
    console.log(result);

}).catch(function (error) {
    console.log(error);

})
