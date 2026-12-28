const questions = [
    {
        question: "What is the capital of Pakistan?",
        option1: "Karachi",
        option2: "Islamabad",
        option3: "Lahore",
        option4: "Peshawar",
        correctOption: "Islamabad"
    },
    {
        question: "Which is the largest continent in the world?",
        option1: "Africa",
        option2: "Europe",
        option3: "Asia",
        option4: "Australia",
        correctOption: "Asia"
    },
    {
        question: "Which is the largest ocean in the world?",
        option1: "Atlantic Ocean",
        option2: "Indian Ocean",
        option3: "Arctic Ocean",
        option4: "Pacific Ocean",
        correctOption: "Pacific Ocean"
    },
    {
        question: "How many continents are there in the world?",
        option1: "Five",
        option2: "Six",
        option3: "Seven",
        option4: "Eight",
        correctOption: "Seven"
    },
    {
        question: "Which country is known as the Land of the Rising Sun?",
        option1: "China",
        option2: "Japan",
        option3: "Thailand",
        option4: "South Korea",
        correctOption: "Japan"
    },
    {
        question: "What is the currency of the United Kingdom?",
        option1: "Euro",
        option2: "Dollar",
        option3: "Pound Sterling",
        option4: "Yen",
        correctOption: "Pound Sterling"
    },
    {
        question: "Which is the tallest mountain in the world?",
        option1: "K2",
        option2: "Mount Everest",
        option3: "Nanga Parbat",
        option4: "Kilimanjaro",
        correctOption: "Mount Everest"
    },
    {
        question: "Who was the founder of Pakistan?",
        option1: "Allama Iqbal",
        option2: "Liaquat Ali Khan",
        option3: "Quaid-e-Azam Muhammad Ali Jinnah",
        option4: "Sir Syed Ahmad Khan",
        correctOption: "Quaid-e-Azam Muhammad Ali Jinnah"
    },
    {
        question: "Which is the smallest continent in the world?",
        option1: "Europe",
        option2: "Australia",
        option3: "Antarctica",
        option4: "South America",
        correctOption: "Australia"
    },
    {
        question: "How many days are there in a leap year?",
        option1: "364",
        option2: "365",
        option3: "366",
        option4: "367",
        correctOption: "366"
    }
];


// startBtn
let startBtn = document.querySelector("#startBtn")
let time = document.querySelector("#timeTaken")
let scoreElement = document.querySelector("#yourScore")
let correctAnswers = document.querySelector("#correctAnswers")


startBtn && startBtn.addEventListener("click", (event) => {
    event.preventDefault()
    let startTime = Date.now()
    localStorage.setItem("Start Time", startTime)
    window.location.href = "./quiz.html";


});

let questionNo = 0
let score = 0
let answeredQuestions = 0
let skippedQuestions = 0
// main container
let restartButton = document.querySelector("#restartBtn")
let quizQuestions = document.querySelector("#questionBox")
let correctQuestion = document.querySelector("#correctCount")
let incorrectQuestion = document.querySelector("#incorrectCount")
let unanswered = document.querySelector("#unansweredCount")


const showQuestion = () => {
    if (quizQuestions) {

        if (questionNo == questions.length) {
            document.write("Quiz ended")
        }
        else {
            quizQuestions.innerHTML = `<h1> ${questionNo + 1} ${questions[questionNo].question}</h1>

<label>
        <input type="radio" name="options" value="${questions[questionNo].option1}">
        ${questions[questionNo].option1}
    </label>
<br>
    <br>

<label>
        <input type="radio" name="options" value="${questions[questionNo].option2}">
        ${questions[questionNo].option2}
    </label>
<br>
    <br>


<label>
        <input type="radio" name="options" value="${questions[questionNo].option3}">
        ${questions[questionNo].option3}
    </label>
<br>
    <br>

    <label>
        <input type="radio" name="options" value="${questions[questionNo].option4}">
        ${questions[questionNo].option4}
    </label>
<br>
    <br>

`
            // for progress bar 
            let progress = document.querySelector("#progress");
            let progressPercentage = ((questionNo + 1) / questions.length) * 100;

            progress.style.width = `${progressPercentage}%`;


            nextButton.disabled = "true"
            let options = document.querySelectorAll("input")
            // console.log(options);
            options.forEach((option) => {
                option.addEventListener("click", () => {
                    nextButton.disabled = false


                })
            })


        }

    }
}


if (scoreElement) {
    let finalScore = localStorage.getItem("Score")
    let totalScore = (finalScore / questions.length) * 100
    // console.log(totalScore);
    scoreElement.innerHTML = `${totalScore}%`


}
// skip btn


let skipButton = document.querySelector("#skipBtn")

skipButton && skipButton.addEventListener("click", () => {

    skippedQuestions++
    questionNo++

    if (questionNo === questions.length) {

        localStorage.setItem("Score", score)
        localStorage.setItem("Unanswered", skippedQuestions)
        localStorage.setItem("End Time", Date.now())

        window.location.href = "./result.html"

    }
    else {
        showQuestion()
    }

})

// next btn

let nextButton = document.querySelector("#nextBtn")

showQuestion()

let timerElement = document.querySelector("#timer")
let timeLeft = 180

if (timerElement && quizQuestions) {
    let startTime = Date.now()
    localStorage.setItem("Start Time", startTime)

    let timer = setInterval(() => {

        timeLeft--

        let minutes = Math.floor(timeLeft / 60)
        let seconds = timeLeft % 60

        timerElement.innerHTML =
            `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`

        if (timeLeft === 0) {
            clearInterval(timer)
            localStorage.setItem("Score", score)
            localStorage.setItem("Answered", answeredQuestions)
            localStorage.setItem("Unanswered", skippedQuestions + (questions.length - questionNo))
            localStorage.setItem("End Time", Date.now())
            window.location.href = "./result.html"
        }

    }, 1000)
}
nextButton && nextButton.addEventListener("click", () => {
    let selectedOption = document.querySelector('input[name="options"]:checked')

    if (selectedOption.value === questions[questionNo].correctOption) {
        score++
    }
    questionNo++
    if (questionNo === questions.length) {
        let endTime = Date.now()

        localStorage.setItem("End Time", endTime)
        localStorage.setItem("Score", score)
        localStorage.setItem("Unanswered", skippedQuestions)
        window.location.href = "./result.html"

    }
    else {
        showQuestion()
    }
})



if (time) {
    let startTime = localStorage.getItem("Start Time")
    let endTime = Number(localStorage.getItem("End Time"))
    let totalTime = Math.floor((endTime - startTime) / 1000)

    let minutes = Math.floor(totalTime / 60)
    let seconds = totalTime % 60

    time.innerHTML = `${minutes} min ${seconds} sec`
}

if (correctQuestion && incorrectQuestion) {

    let finalScore = Number(localStorage.getItem("Score"))

    let unanswered = Number(localStorage.getItem("Unanswered")) || 0

    let incorrect = questions.length - finalScore - unanswered

    correctQuestion.innerHTML = `<i class="fa-solid fa-circle-check"></i> Correct: ${finalScore}`
    incorrectQuestion.innerHTML = `<i class="fa-solid fa-circle-xmark"></i> Incorrect: ${incorrect}`
    correctAnswers.innerHTML = `${finalScore} / ${questions.length}`

    document.querySelector("#unansweredCount").innerHTML =
        `Unanswered: ${unanswered}`
}

// restart btn
restartButton && restartButton.addEventListener("click", () => {
    localStorage.removeItem("Score")
    localStorage.removeItem("Unanswered")
    window.location.href = "./quiz.html"
})