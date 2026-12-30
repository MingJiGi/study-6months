const number = [1,2,3,4,5,6];

number.forEach(function (item) {
    console.log(item)
});

const movie = [
    {title : "나쁜녀석들", score : 90},
    {title: "up" , score: 80}
]

movie.forEach(function (n) {
    console.log(`name : ${n.title}, score : ${n.score}`)
})