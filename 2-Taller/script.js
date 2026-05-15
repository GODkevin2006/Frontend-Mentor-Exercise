const headerButton = document.querySelector(".header")
const buttonThema = document.querySelector(".header-imgIcon")
let statusThemaDark = false


const buttonDeleteTask = document.querySelector(".main-box")


buttonDeleteTask.addEventListener('click', (e) => {



    if(e.target.nodeName === 'IMG') {

        console.log(e.target)
    }
})

// headerButton.addEventListener('click',(e) => {
//     if(e.target.nodeName === 'IMG') {
//         console.log(e.target, "hola")
//     }
// })