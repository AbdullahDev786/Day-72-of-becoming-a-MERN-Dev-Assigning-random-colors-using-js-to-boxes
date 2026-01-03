console.log("Script is working...")

// let boxes = document.getElementsByClassName("box")
let boxes = document.querySelector(".container").children


function getRandomColor(){
    let val1 = Math.ceil(0 + Math.random() * 255)
    let val2 = Math.ceil(0 + Math.random() * 255)
    let val3 = Math.ceil(0 + Math.random() * 255)

    return `rgb(${val1}, ${val2}, ${val3})`
}

// boxes sy aik array bana lo or array mein forEach loop chala do. qk abhi boxes ik HTML Collection hai jaha looping ni kr skty
Array.from(boxes).forEach(e => {
    e.style.backgroundColor = getRandomColor();
    e.style.color = getRandomColor();
})