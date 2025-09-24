const quizData = [
    {
        question: "Who is the known as he father of the indian Constitution ?",
        a: "Mahama gandhi",
        b: "Jawaharlal Nehru",
        c: "Dr.B.R.Ambedkar",
        d: "subhash Chandra Bose",
        correct: "c",
    },
    {
        question: "Which city is know as the pink city of India?",
        a: "jaipur",
        b: "Mumbai",
        c: "Goa",
        d: "Patna",
        correct: "a",
    },
    {
        question: "Which is the national bird of India ?",
        a: "Sparrow",
        b: "Peacock",
        c: "Crow",
        d: "Pigeon",
        correct: "b",
    },
    {
        question: "............ do not have a fixed volume?",
        a: "Gass",
        b: "Liquids",
        c: "Solids",
        d: "None of these",
        correct: "b",
    },
    {
        question: "India second T20 World cup win by ?",
        a: "Ten run",
        b: "Seven run",
        c: "Eleven run",
        d: "Six run",
        correct: "b",
    }

];
const quiz = document.getElementById("quiz")
const answersEl = document.querySelectorAll(".answer")
const questionEl = document.getElementById("question")
const a_text = document.getElementById("a_text")
const b_text = document.getElementById("b_text")
const c_text = document.getElementById("c_text")
const d_text = document.getElementById("d_text")
const submitbtn = document.getElementById("submit")

let currentQuiz = 0;
let score = 0;

let = loadQuiz()

function loadQuiz() {

    deselectAnswer()

    const currentQuizData = quizData[currentQuiz]

    questionEl.innerText = currentQuizData.question
    a_text.innerText = currentQuizData.a
    b_text.innerText = currentQuizData.b
    c_text.innerText = currentQuizData.c
    d_text.innerText = currentQuizData.d
}

function deselectAnswer() {
    answersEl.forEach(answersEl => answersEl.checked = false)

}

function getselected() {
    let answers;
    answersEl.forEach(answersEl => {
        if (answersEl.checked) {
            answers = answersEl.id
        }
    })
    return answers
}

submitbtn.addEventListener('click', () => {
    const answer = getselected()
    if (answer) {
        if (answer === quizData[currentQuiz].correct) {
            score++
        }

        currentQuiz++
        if (currentQuiz < quizData.length) {
            loadQuiz()
        }
        else {
            quiz.innerHTML = `
            <h2> you answered ${score}/${quizData.length} questions correctly</h2>
            <button onclick="location.reload()">Reload</button>
            `
        }
    }
})




