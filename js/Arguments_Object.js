// Arguments 는 인수로 전달된 모든값을 가진다.
// 인수객체는 배열이 아니다.

// function sum() {
//     return arguments.reduce((total, el) => total + el)
// }
//
// sum(1,2,3,4)

// 나머지연산자를 사용하여 값을 모두 받을수있다
function name(...nums) {
    return nums.reduce((total, el) => total + el);
}

console.log(name(20,30))

// 인수는 화살표 함수에서 사용할수 없다.
// 그래서 이때도 나머지 매개변수가 필요하다
function raceResults(gold, silver, ...everyoneElse) {
    console.log(`GOLD MEDAL GOES TO : ${gold}`)
    console.log(`SILVER MEDAL GOES TO : ${silver}`)
    console.log(`AND THANKS TO EVERYONE ELSE : ${everyoneElse}`)

}

raceResults("tom","nice","notice","al","ee")