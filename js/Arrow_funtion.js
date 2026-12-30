// 이전방식

// const add = function (x,y) {
//     return x+y;
// }
//

// 화살표함수는 기존의 funtion 예약어를 사용하여 함수를 만들엇지만 좀더 간결하게 표현가능하다
// const rollDie = () => {
//     return Math.floor(Math.random() * 6) + 1
// }
//
// console.log(rollDie())

//
// const print = n => `Hello ${n}`
//
// console.log(print("new"))


// 원래는 return 을 해야하지만 반환값이 하나라면 return 키워드를 적지않아도 생략가능
// const rollDire = () =>{
//     Math.floor(Math.random() * 6 ) + 1;
// }
// 올바른 사용법
const rollDire = () =>(
    Math.floor(Math.random() * 6 ) + 1
);

// 한줄일때 더 유용함
const  add = (a,b) => a+b


const movies = [
    {name : "oldMovie" , score : 2000},
    {name:  "showWindow", score: 3000}
]

const name = movies.map(movies => movies.name)

console.log(name)



















