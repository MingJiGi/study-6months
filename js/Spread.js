// 전개

const num = [1,2,3,4,5,6];

console.log(...num)
console.log(...'hello')


const cats = ['Blue', 'Scout', 'Rocket'];
const dogs = ['Rusty', 'Wyatt'];

const allPets = [...cats, ...dogs];

console.log(allPets)

const feline = {legs : 4, family : 'Felidae'};
const canine = {isFurry : true, family: 'Caninae'}

const feline2 = {...feline, color : 'black'}

console.log(feline2)

const catDog = {...feline, ...canine};

const dataFormFrom = {
    email : 'blueman@gmail.com',
    password : 'tobi1234',
    username : 'ftunke'
}
const newUser = {...dataFormFrom, id : 1234, isAdmin : false}

console.log(newUser)