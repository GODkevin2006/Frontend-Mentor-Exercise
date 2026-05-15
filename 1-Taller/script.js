const numbers = document.querySelectorAll(".actions");
const buttonSubmit = document.querySelector(".submit");
const card1 = document.querySelector(".card-question");
const card2 = document.querySelector(".card-thankYou");
const total = document.querySelector(".js-result")
// let card = document.querySelector('.cards');
let value = 0

numbers.forEach( actions => {
    
    actions.addEventListener("click", (e) => {
        numbers.forEach( actions => {
            actions.classList.remove("active");
        })
        actions.classList.add("active");
        value = e.target.value
        console.log(e.target.value);
    })

    buttonSubmit.addEventListener("click", () => {
        if(value > 0) {
                card1.style.opacity = "0";
                card2.style.display = "block"
                total.textContent = "You selected " + value + " out of 5";
        }
    })
})


// card.addEventListener('click',(e) => {
//     if(e.target.nodeName === 'H1') {
//         console.log(e.target)
//     }
// })