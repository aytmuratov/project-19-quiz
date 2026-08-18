const questions={
general:[
{q:"What is the capital of France?",options:["London","Berlin","Paris","Madrid"],correct:2},
{q:"How many continents are there?",options:["5","6","7","8"],correct:2},
{q:"What is the largest ocean?",options:["Atlantic","Indian","Arctic","Pacific"],correct:3},
{q:"Who painted the Mona Lisa?",options:["Van Gogh","Picasso","Da Vinci","Monet"],correct:2},
{q:"What year did WWII end?",options:["1943","1944","1945","1946"],correct:2},
{q:"What is the currency of Japan?",options:["Yuan","Won","Yen","Ringgit"],correct:2},
{q:"How many sides does a hexagon have?",options:["5","6","7","8"],correct:1},
{q:"What is the speed of light?",options:["300k km/s","150k km/s","500k km/s","100k km/s"],correct:0},
{q:"Which planet is closest to the Sun?",options:["Venus","Mercury","Mars","Earth"],correct:1},
{q:"What is H2O commonly known as?",options:["Salt","Sugar","Water","Oxygen"],correct:2}
],
science:[
{q:"What is the chemical symbol for Gold?",options:["Go","Gd","Au","Ag"],correct:2},
{q:"What planet is known as the Red Planet?",options:["Venus","Mars","Jupiter","Saturn"],correct:1},
{q:"What is the powerhouse of the cell?",options:["Nucleus","Ribosome","Mitochondria","Golgi body"],correct:2},
{q:"What gas do plants absorb?",options:["Oxygen","Nitrogen","CO2","Hydrogen"],correct:2},
{q:"What is the hardest natural substance?",options:["Gold","Iron","Diamond","Platinum"],correct:2},
{q:"How many bones are in the human body?",options:["186","196","206","216"],correct:2},
{q:"What is the boiling point of water?",options:["90°C","100°C","110°C","120°C"],correct:1},
{q:"What force keeps us on Earth?",options:["Magnetism","Friction","Gravity","Inertia"],correct:2},
{q:"What is the closest star to Earth?",options:["Polaris","Sirius","Sun","Alpha Centauri"],correct:2},
{q:"What is DNA's shape?",options:["Linear","Circular","Spiral","Zigzag"],correct:2}
],
history:[
{q:"When did World War I begin?",options:["1912","1914","1916","1918"],correct:1},
{q:"Who was the first US President?",options:["Lincoln","Jefferson","Washington","Adams"],correct:2},
{q:"In which year did the Titanic sink?",options:["1910","1911","1912","1913"],correct:2},
{q:"Who discovered America?",options:["Columbus","Drake","Vespucci","Magellan"],correct:0},
{q:"What ancient civilization built the pyramids?",options:["Romans","Greeks","Egyptians","Mayans"],correct:2},
{q:"When was the Declaration of Independence signed?",options:["1774","1775","1776","1777"],correct:2},
{q:"Who was the first person on the Moon?",options:["Buzz Aldrin","Neil Armstrong","Yuri Gagarin","John Glenn"],correct:1},
{q:"What year did the Berlin Wall fall?",options:["1987","1988","1989","1990"],correct:2},
{q:"Which empire was ruled by Genghis Khan?",options:["Ottoman","Mongol","Roman","Persian"],correct:1},
{q:"When did the French Revolution begin?",options:["1787","1788","1789","1790"],correct:2}
]};

let currentQ=0,score=0,selectedCat='general',timerInterval,timeLeft=30;

function startQuiz(){
    selectedCat=document.getElementById('categorySelect').value;
    currentQ=0;score=0;
    document.getElementById('startScreen').style.display='none';
    document.getElementById('quizScreen').style.display='block';
    showQuestion();
}

function showQuestion(){
    if(currentQ>=questions[selectedCat].length){showResult();return}
    const q=questions[selectedCat][currentQ];
    document.getElementById('questionNum').textContent=`${currentQ+1}/${questions[selectedCat].length}`;
    document.getElementById('scoreDisplay').textContent='Score: '+score;
    document.getElementById('questionText').textContent=q.q;
    document.getElementById('progressFill').style.width=`${(currentQ/questions[selectedCat].length)*100}%`;
    document.getElementById('options').innerHTML=q.options.map((o,i)=>`<div class="option" onclick="selectAnswer(${i})">${o}</div>`).join('');
    timeLeft=30;document.getElementById('timer').textContent=timeLeft;
    clearInterval(timerInterval);
    timerInterval=setInterval(()=>{timeLeft--;document.getElementById('timer').textContent=timeLeft;if(timeLeft<=0){clearInterval(timerInterval);nextQuestion()}},1000);
}

function selectAnswer(idx){
    clearInterval(timerInterval);
    const correct=questions[selectedCat][currentQ].correct;
    const opts=document.querySelectorAll('.option');
    opts.forEach((o,i)=>{o.classList.add('disabled');if(i===correct)o.classList.add('correct');if(i===idx&&idx!==correct)o.classList.add('wrong')});
    if(idx===correct)score++;
    setTimeout(nextQuestion,1000);
}

function nextQuestion(){currentQ++;showQuestion()}

function showResult(){
    clearInterval(timerInterval);
    document.getElementById('quizScreen').style.display='none';
    document.getElementById('resultScreen').style.display='block';
    document.getElementById('finalScore').textContent=`${score}/${questions[selectedCat].length}`;
    const pct=score/questions[selectedCat].length;
    document.getElementById('resultMsg').textContent=pct>=0.8?'Excellent! 🎉':pct>=0.5?'Good job! 👍':'Keep practicing! 💪';
}

function restartQuiz(){
    document.getElementById('resultScreen').style.display='none';
    document.getElementById('startScreen').style.display='block';
}
