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

// main container
let restartButton = document.querySelector("#restartBtn")
let quizQuestions = document.querySelector("#questionBox")
let correctQuestion = document.querySelector("#correctCount")
let incorrectQuestion = document.querySelector("#incorrectCount")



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

                    // console.log(option.value);
                    if (option.value === questions[questionNo].correctOption) {
                        score++



                    }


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


// next btn

let nextButton = document.querySelector("#nextBtn")

showQuestion()
nextButton && nextButton.addEventListener("click", () => {
    questionNo++
    if (questionNo === questions.length) {
        let endTime = Date.now()
        window.location.href = `./result.html`
        localStorage.setItem("End Time", endTime)
        localStorage.setItem("Score", score)
        window.location.href = "./result.html"

    }
    else {
        showQuestion()
    }
})


// for score
if (time) {
    let startTime = localStorage.getItem("Start Time")
    let endTime = localStorage.getItem("End Time")
let totalTime = (endTime - startTime) / 1000
time.innerHTML = `${Math.floor(totalTime)} sec`
}


if(correctQuestion && incorrectQuestion){
    let finalScore = localStorage.getItem("Score")
    let incorrect = (questions.length - finalScore)

    correctQuestion.innerHTML = `<i class="fa-solid fa-circle-check"></i> Correct: ${finalScore}`

    incorrectQuestion.innerHTML = `<i class="fa-solid fa-circle-xmark"></i> Incorrect: ${incorrect}`

    correctAnswers.innerHTML = `${finalScore} / ${questions.length}`

}


// restart btn
restartButton && restartButton.addEventListener("click",()=>{
    window.location.href = "./quiz.html"
})