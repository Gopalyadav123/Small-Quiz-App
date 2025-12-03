"use strict";

var questions = [{
  question: "Which of the following is NOT a JavaScript primitive data type?",
  options: ["String", "Boolean", "Object", "Number"],
  answer: "Object"
}, {
  question: "What is the data type of `null` in JavaScript?",
  options: ["Object", "Null", "Undefined", "Number"],
  answer: "Object"
}, {
  question: "Which keyword is used to check data type?",
  options: ["type()", "typeof", "check()", "datatype()"],
  answer: "typeof"
}, {
  question: "Arrays are considered as which type?",
  options: ["Primitive", "String type", "Object type", "Number type"],
  answer: "Object type"
}, {
  question: "What is the data type of NaN?",
  options: ["Number", "String", "Boolean", "Undefined"],
  answer: "Number"
}];
var index = 0;
var score = 0;
var questionBox = document.getElementById("question");
var optionsBox = document.getElementById("options");
var nextBtn = document.getElementById("next-btn");

function loadQuestion() {
  var q = questions[index];
  questionBox.textContent = q.question;
  optionsBox.innerHTML = "";
  q.options.forEach(function (opt) {
    var div = document.createElement("div");
    div.textContent = opt;
    div.classList.add("option");

    div.onclick = function () {
      return selectOption(div, q.answer);
    };

    optionsBox.appendChild(div);
  });
}

function selectOption(option, answer) {
  var options = document.querySelectorAll(".option");
  options.forEach(function (opt) {
    return opt.style.pointerEvents = "none";
  });

  if (option.textContent === answer) {
    option.classList.add("correct");
    score++;
  } else {
    option.classList.add("wrong");
  }
}

nextBtn.onclick = function () {
  index++;

  if (index < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
};

function showResult() {
  document.getElementById("quiz-box").classList.add("hidden");
  document.getElementById("result-box").classList.remove("hidden");
  document.getElementById("score").textContent = "".concat(score, " / ").concat(questions.length);
}

loadQuestion();
//# sourceMappingURL=quiz.dev.js.map
