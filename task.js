// let sum = 0;

// for (let n = 81; n < 131; n++) {
//   if (n % 2 !== 0) {
//     sum += n;
//     console.log(n)
//   }
// }
// console.log("Sum of all odd numbers", sum)

// let sum = 0;
// let num = 81;
// while(num < 131){
//   if(num % 2 !==0){
//     console.log(num)
//     sum += num;
//   }
//   num++;
// }
// console.log(sum)

// let sum = 0;
// for (let num = 206; num < 311; num++) {
//   if (num % 2 === 0) {
//     sum += num;

//   }
// }
// console.log(sum);


let num = 206;
let sum = 0;
while (num < 311) {
  if (num % 2 === 0) {
    console.log(num);
    sum += num;
  }
  num++;
}
console.log("sum", sum);
