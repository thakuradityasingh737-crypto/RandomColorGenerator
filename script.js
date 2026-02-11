// function genRandomColor() {
//     let red = Math.floor(Math.random() * 256)
//     let green = Math.floor(Math.random() * 256)
//     let blue = Math.floor(Math.random() * 256)

//     let color = `rgb(${red}, ${green}, ${blue})`
//     console.log(color)
//     let colorBox = document.querySelector('#color-box')
//     let colorText = document.querySelector('#color')
//     colorBox.style.backgroundColor = color;
//     colorText.innerHTML = color;
// }

// document.querySelector('#colgen').addEventListener('click', genRandomColor)

// window.addEventListener('load', genRandomColor)



function genRandomColor() {
    let colorBox = document.querySelector('#color-box')
    let colorText = document.querySelector('#color')
    let color = "#"
    let str = "0123456789ABCDEF"
    for (let i = 0; i < 6; i++) {
        let index = Math.floor(Math.random() * 16)
        let char = str[index];
        color = color + char;
    }
    console.log(color);
    colorBox.style.backgroundColor = color;
    colorText.innerHTML = color;
}
document.querySelector('#colgen').addEventListener('click', genRandomColor)
window.addEventListener('load', genRandomColor)

