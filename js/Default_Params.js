// function rollDie(numSides) {
//     return  Math.floor(Math.random() * numSides) + 1
// }
//
//
// console.log(rollDie(6))


// Default_Params 는 매개변수자리의 두번째나 세번째에 넣어야한다.
function rollDie(numSides, MaxNum = 6) {
    return Math.floor(Math.random() * MaxNum) + 1
}


console.log(rollDie(10, 20))