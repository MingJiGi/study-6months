

// Id 추출
const banner = document.getElementById('banner');

// 지정한 태그 이름을 가진 모든 요소를 찾아 실시간으로 반환하는 메서드.
// 배열 처럼 보이지만 배열은 아니다.
const img = document.getElementsByTagName('img');


// 아래와 같이 추출한 이미지 태그들을 순회하며 src 속성을 변경하는 것도 가능
// for (let item of img){
//     item.src = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnmKB_TvPY5r7jrVsMkhF9BpPrRDGjUx8ZMegtYSm7_Q&s'
// }

// class 추출
const className = document.getElementsByClassName('square')

// querySelector 위의 3개를 모두 할수있는 메서드이다.
// 다만 예를들어 p 태그가 두개라면 첫 번째로 일치하는 값을 반환한다.
// Tag 추출
const tag = document.querySelector('h1');
//  Id 추출
const id = document.querySelector("#banner");
// class 추출
const classAdd = document.querySelector(".square");

// 모든걸 한번에 선택해서 추출하는 방법
const tagAll = document.querySelectorAll('p');

document.querySelector(".dela").innerText = "Hello World";

