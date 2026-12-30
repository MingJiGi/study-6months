// Reduce 가 주로 하는일은 배열을 가져다가 점차줄여가다가 마지막 하나를 남기는 역할
const prices = [9.99, 1.50, 19.99, 49.99, 30.50];


// let total = 0;
// for(let price of prices){
//     total += price;
// }
// console.log(total)
// 해당코드를 Reduce문법으로 변환하면 다음과같다
//
// const total = prices.reduce((total, price) => total+price);
// console.log(total)
//
//
// const min = prices.reduce((min, price) => {
//     if (price < min){
//         return price;
//     }
//     return min
// })
//
// console.log(min)

const movies = [
    {title : "나쁜녀석들", score : 20},
    {title: "UP", score: 60},
    {title: "노인과바다", score : 70},
    {title: "긴키지방의 어느 도시", score : 90}
]


const highestRate = movies.reduce((bestMovie, currentMovie) =>
{
    if (currentMovie.score > bestMovie.score){
        return currentMovie;
    }
    return bestMovie;
});


console.log(highestRate)



































