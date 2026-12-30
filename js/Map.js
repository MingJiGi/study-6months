// Map 은 새로운 배열을 생성한다 라는 점에서 forEach와는 다른점


//
// const numbers = [1,2,3,4,5,6,7,8];
//
// const double = numbers.map(function (num){
//     return num * 2;
// })

// DO NOT ALTER THE FOLLOWING CODE:
const fullNames = [{first: 'Albus', last: 'Dumbledore'}, {first: 'Harry', last: 'Potter'}, {first: 'Hermione', last: 'Granger'}, {first: 'Ron', last: 'Weasley'}, {first: 'Rubeus', last: 'Hagrid'}, {first: 'Minerva', last: 'McGonagall'}, {first: 'Severus', last: 'Snape'}];

// Write your code here
const firstNames = fullNames.map(function (name) {
    return  name.first;
})


console.log(firstNames)