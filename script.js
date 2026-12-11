const expandBtn = document.querySelectorAll(".accordion-button");
const answers = document.querySelectorAll(".answer");
const h3 = document.querySelectorAll(".question");
const imgAnswer = document.querySelectorAll(".imgAnswer")

h3.forEach((question, number) => {
    answers[number].style.display = "none"
      question.addEventListener("click", () => {
        if (answers[number].style.display === "flex") {
            answers[number].style.display = "none";
            expandBtn[number].classList.remove("active");
        } else {
            answers[number].style.display = "flex";
            expandBtn[number].classList.add("active");

        }
      })
})

