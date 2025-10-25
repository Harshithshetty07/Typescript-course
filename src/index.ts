// let age: number = 20;
// if(age < 50)
//     age+= 10;

// console.log(age)

// let sales  = 123_46_789;
// let course = 'Typescript';
// let is_published = true;

// let level;
// level = 1;
// level = 'a'

// function render(document: any) {
//     console.log(document)
// }

let value: number[] = [1, 2, 3];
console.log(value)

// tuple
var user: [number, string, number, boolean] = [1, 'Rakshith', 20, true]
// user[0].toFixed
// user.push(1)
console.log(user)

const enum Color {
    red, green, blue, 
}
let currentColor: Color = Color.blue;
console.log(currentColor)


function greet() {
    console.log("Hello")
        return 10

}
// greet()
console.log(greet())


function calculationTax(income: number, taxYear: number): number{
    if(taxYear < 2020) 
        return income * 1.2
    return income * 1.3
}

calculationTax(10_000, 2022, )
console.log(calculationTax(10000, 2022))