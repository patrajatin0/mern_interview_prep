let goodList = ["Ganesh", "Shiv", "Krtikeya", "Parbati"]
console.log(goodList);

console.log(goodList[1]);
goodList.concat('jatin')
console.log(goodList);

let list = goodList.map((c) => (c[1]))
console.log(list);
console.log(goodList);

function greet(params) {
    console.log("This is a normal function...");
}
let methods = {
    methodObject: {
        name: "jatin",
        ages: [12, 23, 45, 28],
        gender: greet
    }


}

console.log(methods.methodObject.ages[1]);

console.log(methods.methodObject.gender);
methods.methodObject.gender()


let namedArray = ["jatin", "kamal", "aditya"]
let newArray = [12, 35, 56]
console.log(namedArray.copyWithin("kamal", "aditya"));


let finalArray = namedArray.concat(newArray)
console.log(finalArray);

let copiedArray = finalArray.copyWithin(0, 2)
console.log(copiedArray);



let booksList = ["math", "botany", "Zoology", "chemistry", "geology"]


let finalBoolList = booksList.push("physics")
console.log(booksList);

console.log(booksList.pop());
console.log(booksList);
console.log(finalBoolList);
















