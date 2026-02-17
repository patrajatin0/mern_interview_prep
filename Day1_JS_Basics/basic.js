// console.log(a);
// var a = 10
// console.log(a);


// let b = 20
// console.log(b);
// const c = 40;
// console.log(c);


// const userData = {
//     name: "jatin",
//     age: 26,
//     gender: "male"
// }
// console.log(userData);

// userData.name = "Kishor"
// userData.age = 23
// userData.gender = "female"
// console.log(userData);



// function add(a, b) {
//     console.log(a + b);
//     return console.log(a - b);


// }
// add(2, 3)

// console.log(add(4, 7));


// const arrowFunction = () => {
//     console.log('hello this is arrow function ');

// }

// arrowFunction()



// function scopes(params) {
//     const names = "jatin"
//     console.log(names);

// }
// scopes()


// function sum(x, y) {
//     const result = x + y;

//     console.log(result);

// }
// sum(8, 9)


// const square = (z) => {
//     const result = z * z
//     console.log(result);

// }
// square(5)



// var EmployeeName = "jatin patra"
// var EmployeeName = "Biswanath patra"
// console.log(EmployeeName);
// let EmployeeFirstName = "Jatin"
// EmployeeFirstName = "Biswanath"
// console.log(EmployeeFirstName);
// const EmployeeLastName = "Kishore"
// console.log(EmployeeLastName);


// if (true) {
//     let gender = "male"
//     console.log(gender);

// }

// function janaPriya() {
//     var blocks = 10;
//     console.log(blocks);

// }
// janaPriya()


// function Haffizpet(params) {
//     var location = "Hyderabad"
//     var location = "Bengaluru"
//     console.log(location);
//     console.log(location);


// }
// Haffizpet()


// let shopingMall = "Dmart"

// function shopingMallList(list) {
//     let result = shopingMall
//     console.log(result);



// }
// shopingMallList()



// function itemFunction1(params) {
//     let item = "Biscute"
//     console.log(item);

// }
// function itemFunction2(params) {
//     itemFunction1()
// }
// itemFunction2()


// function laptopList(params) {
//     var laptop = "msi"
//     console.log(laptop);


// }
// laptopList()
// laptop = "hp"
// console.log(laptop);

// for (let i = 0; i < 10; i++) {
//     console.log("Inside loop", i);


// }



// function parentFunction(params) {
//     let parent = "access"
//     function childFunction(params) {
//         console.log(parent);

//     }
//     childFunction()
// }
// parentFunction()


// hoistingFunction()
// function hoistingFunction(params) {
//     let hoisting = "it is a hoisting function "
//     console.log(hoisting);

// }

// // hoistingFunction1()
// const hoistingFunction1 = function (params) {
//     console.log('THIS IS A HOISTING FUNCTION');

// }

// console.log(hoistingVariable1);

// var hoistingVariable1 = "yes this is hosting variable"
// console.log(hoistingVariable1);

// // console.log(hoistingVariable2);

// let hoistingVariable2 = 'No this is not a hoisting variable it goes to temporal dead zone'
// console.log((hoistingVariable2));

// // console.log(hositingVariable3);

// const hositingVariable3 = "No this not a hoisting variable it goes to temporal dead zone"
// console.log(hositingVariable3);


// function normalFunction(params) {
//     console.log("This is a normal function");

// }
// normalFunction()
// const arrowFunction = () => {
//     console.log("Yes this is an arrow function");

// }
// arrowFunction()


// const withoutParenthesis = list => console.log(list);
// withoutParenthesis("this is without parenthesis")


// const twoPrameters = (a, b) => console.log(a + b);
// twoPrameters(3, 4)


// // const person = (name) => {
// //     this.name = name

// // }
// // const p1 = new person("jatin")
// // console.log(p1.name);

// function Person(name) {
//     this.name = name;
// }
// const p1 = new Person("JATIN")
// console.log(p1.name);

// function resultFunction(params) {
//     console.log('hello jatin');

// }

// let result = resultFunction()
// console.log(result);



function PersonData(name, age) {
    this.name = name
    this.age = age




}
let users1 = new PersonData("jatin", 24)
console.log(users1);





PersonData("Biswanath", 45)


class person {
    constructor(name, age) {
        this.name = name
        this.age = age



    }
}
// const user1 = new person("mokshit", 6)
// console.log(user1);

class Country {
    constructor(country) {
        this.country = country
    }
}
class State {
    constructor(state, country) {
        this.state = state
        this.country = country

    }
}
class City {
    constructor(city, state) {
        this.city = city
        this.state = state
    }
}
class School {
    constructor(school, city) {
        this.school = school
        this.city = city
    }
}

let country = new Country("india");
let state = new State("odisha", country)
let city = new City("khallikote", state)
let school = new School("phasidi", city)
console.log(school);


function userData(name, age, gender) {
    this.userName = name
    this.ages = age
    this.genders = gender
}

let user1 = new userData("kishore", 22, "male")
let user2 = new userData("Jatin", 26, "male")
let user3 = new userData("Varshini", 11, "Female")
let totalData = {
    user1,
    user2,
    user3
}

console.log(totalData);


function Soap(soap) {
    this.soap = soap

}
function Detergent(detergent, soapName) {
    this.detergent = detergent;
    this.soap = new Soap(soapName)
}
let itemList = new Detergent("safed", "santoor")
console.log(itemList);
let mainContent = new Soap("lux")
console.log(mainContent);

class User {
    constructor(name) {
        this.name = name
    }

}

let newUser = new User("JATIN")
console.log(newUser);




function outer(name) {
    let result = name
    function inner(params) {
        console.log(result);

    }
    return inner

}

let finalResult = outer("Kumar")
finalResult()



function electronics(fans, callback) {
    let result = fans
    console.log(result);

    callback()

}


function switchs(params) {
    let swith = "nova"
    console.log(swith);

}

electronics("acc", switchs)








