//구조분해
// 값을 해체하고 꺼내고 선정하는 간편한 방식이다
// 배열이나 객체에 적용할수 있으며 해체해서 별개의 변수 형태로 만들수있디.

const score = [929321, 899341, 888336, 772739, 543671, 243567, 11934];

const highScore = score[0];
const secondHighScore = score[1];

const [gold, silver, ...elseA] = score;

console.log(elseA)

//객체분해
const user = {
    email : 'happy@gmail.com',
    password : 'asd1234',
    firstName: 'ha',
    lastName: 'ppy',
    born:1930,
    died:1978,
    bio:"asdasdadasd",
    city: 'seoul',
    state:'callfornia'
}
//원래방식
// const firstName = user.firstName;
// const lastName = user.lastName;
// const email = user.email;

//객체분해
const {email, firstName, lastName} = user;

const print = (...print) => console.log(print);

print(email,firstName,lastName)

const {born : birthYear, died : deathyear} = user;

print(birthYear, deathyear);

//디폴트
const user2 = {
    email: 'happy@gmail.com',
    password: 'asd1234',
    firstName: 'ha',
    lastName: 'ppy',
    born: 1930,
    died: 1978,
    bio: "asdasdadasd",
}

//디폴트 값을 정해주면 값이 없을경우 디폴트값으로 표시되며
//값이 있을경우에는 디폴트값이 아닌 값이 표시된다.
const {city='N/A', state='N/A', died = 'N/A'} = user2;
print(city, state, died);
