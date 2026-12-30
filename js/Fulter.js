// filter 함수는 부분집합을 모아 새 배열을 만드는데 쓰인다
// const numbers = [1,2,3,4,5,6,7]

// numbers.filter(n => n === 4);
//
// const newArry = numbers.filter( n => n < 5)
//
//
// console.log(newArry);

// 필터 연습
// filter 메서드를 사용하는 연습을 해 보겠습니다. 사용자 이름 배열(문자열)을 받는 validUserNames라는 이름의 함수를 작성하세요. 이 함수는 10자 미만의 사용자 이름만 포함하는 새 배열을 반환해야 합니다.
//
//     예:
//
// validUserNames(['mark', 'staceysmom1978', 'q29832128238983', 'carrie98', 'MoanaFan']);
// // => ["mark", "carrie98", "MoanaFan"]
//
//
// 참고: 이 솔루션에 사용되는 구문은 바로 앞 강의에서 배운 코드를 함수 내부에 작성할 것을 요구하기 때문에 현재 시점에서는 조금 생소하게 느껴질 수 있습니다. 예를 들면 다음과 같습니다.
//
//     function validUserNames(usernames) {
//     // 여기에 여러분의 코드를 작성합니다
// }
//
//
// 또는 화살표 함수를 사용하여 좀 더 간결하게 표현하고 싶은 경우에는 다음과 같이 합니다.
//
//     const validUserNames = usernames => // your code here;
//

const validUserNames = (['mark', 'staceysmom1978', 'q29832128238983', 'carrie98', 'MoanaFan']);
// => ["mark", "carrie98", "MoanaFan"]

const newarr = validUserNames.filter(n => n.length < 10);

console.log(newarr);