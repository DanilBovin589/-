document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll(".button-plus")

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const miniBlock = button.closest(".big-blocks")
            const description = miniBlock.querySelector(".big-block-description")
            description.classList.toggle("hidden")
        })
    })
})

const slides = document.querySelectorAll(".slide")
const rightBtn = document.querySelector(".right-btn")
const leftBtn = document.querySelector(".left-btn")

let index = 0;

function showSlide(i) {
    slides.forEach(slide => slide.classList.remove("active"))
    slides[i].classList.add("active")
}

rightBtn.addEventListener("click", () => {
    index = (index + 1) % slides.length;
    showSlide(index)
})

leftBtn.addEventListener("click", () => {
    index = (index - 1 % slides.length) % slides.length
    showSlide(index)
})
