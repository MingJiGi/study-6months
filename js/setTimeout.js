// settimeout 은 두가지의 인자값을 전달해줘야한다 첫번째는 콜백이고 두번째는 그함수 실행을 연기시킬 밀리초의 숫자
//
// setTimeout(() =>
//     console.log("3"), 3000
// )

setInterval(() => console.log(Math.floor(Math.random() * 6) + 1), 1000)