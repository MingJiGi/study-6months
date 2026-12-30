// const scores = [10,20,10,30,10];
// const fruits = ["사과","바나나","사과","포도"];
//
//
//
// function countTarget(list, target) {
//     let count = 0;
//     for (let i = 0; i < list.length ; i++) {
//         if (list[i] === target){
//             count ++;
//         }
//     }
//     return count;
// }
//
// console.log(countTarget(scores, 10));
// console.log(countTarget(fruits, "사과"));
// console.log(countTarget(fruits, "수박"));
//
//
//
// const products = [
//     {name : "노트북", price : 1500000},
//     {name : "볼펜", price: 1500},
//     {name: "키보드", price: 85000},
//     {name: "지우개", price: 800},
//     {name: "마우스", price: 35000}
// ]
//
// function getExpensiveNames(list){
//     const Filter = list.filter((item) => item.price >= 10000);
//     const names = Filter.map((name) => name.name);
//
//
//     return names;
// }
//
// const result = getExpensiveNames(products);
// console.log(result)

//
// const student = [
//     {name : "철수", score : 65},
//     {name : "영희", score : 95},
//     {name : "민수", score : 80},
//     {name : "지영", score : 72},
//
// ];
//
// function getPassMessages(list) {
//     const scores = list.filter((score) => score.score >= 80);
//
//     const newARR = scores.map((item) => `${item.name} : ${item.score}`)
//
//
//     return newARR;
// }
//
//
// console.log(getPassMessages(student))

// const cart = [
//     {name : "사과", price : 1000},
//     {name: "우유", price: 2500},
//     {name: "빵", price: 3000}
// ];
//
// function getTotalPriceCart(list) {
//     return  list.reduce((name, price) => name + price.price, 0);
//
//
// }
//
// console.log(getTotalPriceCart(cart));
//
//
//
// const orders = [
//     {id:1,status:"paid",amount:15000},
//     {id:2,status:"cancel",amount:30000},
//     {id:3,status:"paid",amount:2500},
//     {id:4,status:"pending",amount:10000},
//     {id:5,status:"paid",amount:5000}
//
// ];
//
// function getPaidTotal(list) {
//     const paid = list.filter((item) => item.status === "paid");
//
//    const total = paid.reduce((item, list) => item + list.amount, 0);
//
//    return total;
//
// }
//
// console.log(getPaidTotal(orders))

const restaurant = {
    name: 'Ichiran Ramen',
    address: `${Math.floor(Math.random() * 100) + 1} Johnson Ave`,
    city: 'Brooklyn',
    state: 'NY',
    zipcode: '11206',
}

console.log(`${restaurant.address}, ${restaurant.city}, ${restaurant.state}, ${restaurant.zipcode}`);
