"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let value = [1, 2, 3];
console.log(value);
var user = [1, 'Rakshith', 20, true];
console.log(user);
var Color;
(function (Color) {
    Color[Color["red"] = 0] = "red";
    Color[Color["green"] = 1] = "green";
    Color[Color["blue"] = 2] = "blue";
})(Color || (Color = {}));
let currentColor = Color.blue;
console.log(currentColor);
function greet() {
    console.log("Hello");
    return 10;
}
console.log(greet());
function calculationTax(income, taxYear) {
    if (taxYear < 2020)
        return income * 1.2;
    return income * 1.3;
}
calculationTax(10_000, 2022);
console.log(calculationTax(10000, 2022));
//# sourceMappingURL=index.js.map