const inputText = document.querySelector("input[type = 'text']")
const addBtn = document.querySelector("button[type = 'button']")
const showList = document.querySelector("#showList");




addBtn.addEventListener("click", () => {

    //CRUD 처리 연습
    // Create
    // inputValue 변수에 inputText 값을 담는다.
    const inputValue = inputText.value;
    // inputValue 가 비어있으면 미입력 알람창 띄우고 return
    if (!inputValue.trim()){
        alert("미입력")
        return
    }
    // li 에 li 태그를 생성해 담은후
    let li = document.createElement("li");
    const span = document.createElement("span");
    // li 컨텐츠로 inputValue 세팅
    span.textContent = inputValue;
    // ul 태그 자식으로 li를 추가
    showList.append(li);
    li.appendChild(span);
    inputText.value = "";

    // Read





    //UpDate
    const renameBtn = document.createElement("button");
    renameBtn.textContent = "rename"
    li.append(renameBtn)
    renameBtn.addEventListener("click", () =>{
        let renameText = inputText.value
        if (!renameText.trim()) {
            alert("수정할 내용을 입력하지 않으셧습니다.")
            return;
        }
        span.textContent = renameText;
        inputText.value = ""
    })


    //Delete
    let removeBtn = document.createElement("button");
    removeBtn.textContent = "remove"
    li.append(removeBtn);

    removeBtn.addEventListener("click", () => {
        li.remove();
    })
})

