let price = 25;
const comp_price = price;

price = 30;

// console.log(price); //output 30
// console.log(comp_price);//output 25


const product = [25, 30, 45, 50, 60];
const comp_product = product;

comp_product[0] = 15;//output [15, 30, 45, 50, 60]
product[1] = 35;//output [15, 35, 45, 50, 60]

// console.log(product);
// console.log(comp_product);


const number = [25, 30, 45, 50, 60];
// const comp_number = [...number];
const comp_number = Array.from(number);
console.log(comp_number)
comp_number[0] = 15;
console.log(number);//output [25, 30, 45, 50, 60]
console.log(comp_number);//output [15, 30, 45, 50, 60]
