const Questions=[
    {
        question:"Where is Konda Reddy Buruju located?",
        answers:[
            {text:"Tirupati",correct:"False"},
            {text:"Kurnool",correct:"True"},
            {text:"Kadapa",correct:"False"},
            {text:"Nandyal",correct:"False"}
        ]
    },
    {
        question:"Which is the most visited temple in Andhra Pradesh?",
        answers:[
            {text:"Vijayawada,Kanaka Durgamma",correct:"False"},
            {text:"Srisailam,Mallikarjuna Swamy",correct:"False"},
            {text:"Annavaram,Satyanarayana Swamy",correct:"False"},
            {text:"Tirupati,Venkateswara Swamy",correct:"True"}
        ]
    },
    {
        question:"Which river is known as the lifeline of Andhra Pradesh?",
        answers:[
            {text:"Krishna",correct:"True"},
            {text:"Godavari",correct:"False"},
            {text:"Penna",correct:"False"},
            {text:"Thunagabhadra",correct:"False"}
        ]
    }
];
console.log(Questions[0].answers[3]);

const QuestionElement = document.getElementById('questions');
const answerButton = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-button');

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion = Questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex +1;
    QuestionElement.innerHTML = questionNo + "." + currentQuestion.question;

   currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    answerButton.appendChild(button);
    if(answer.correct){
        button.dataset.correct=answer.correct;
    }
    console.log(button.dataset.correct);
    button.addEventListener("click",SelectAnswer)
   });
}


function resetState(){
    nextButton.style.display = "none";
    while(answerButton.firstChild){
        answerButton.removeChild(answerButton.firstChild);
    }
}


function SelectAnswer(e){
    const selectedBtn = e.target;
    const iscorrect = selectedBtn.dataset.correct === "True";  

    if(iscorrect){
        selectedBtn.classList.add("correct");
        score++;
    }
    else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButton.children).forEach(button => {
        if(button.dataset.correct === "True"){
            button.classList.add("correct");
        }
        button.disabled = "True";
    });
      nextButton.style.display ="block";
}



function showscore(){
    resetState();
      QuestionElement.innerHTML=`You scored ${score} out of ${Questions.length} ...!`;
      nextButton.innerHTML = "play Again";
      nextButton.style.display="block"
}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < Questions.length){
        showQuestion();
    }
    else{
        showscore();
    }
}

nextButton.addEventListener("click",()=>{
    if(currentQuestionIndex < Questions.length){
        handleNextButton();
    }
    else{
        startQuiz();
    }
})
startQuiz();