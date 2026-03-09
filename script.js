document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll(".plus-btn")

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const miniBlock = button.closest(".special-offer-punkt")
            const description = miniBlock.querySelector(".special-offer-description")
            description.classList.toggle("hidden")
        })
    })
})

const slide2 = document.querySelectorAll(".slide-2")
const rightBtn2 = document.querySelector(".right-btn-2")
const leftBtn2 = document.querySelector(".left-btn-2")

let position = 0

function showSlide(i) {
    slide2.forEach(slide => slide.classList.remove("active"))
    slide2[i].classList.add("active")
}

rightBtn.addEventListener("click", () => {
    position = (position + 1) % slide2.length
    showSlide(position)
})

leftBtn.addEventListener("click", () => {
    position = (position - 1 % slide2.length) % slide2.length
    showSlide(position)
})

showSlide(0)