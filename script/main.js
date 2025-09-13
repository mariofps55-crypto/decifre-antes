window.onload = function() {
  document.getElementById('introVideo').style.display = 'block';
}

function startGameFromVideo() {
  document.getElementById('introVideo').style.display = 'none';
  document.getElementById('intro').style.display = 'block';
}

function startGame() {
  document.getElementById('intro').style.display = 'none';
  document.getElementById('game').style.display = 'block';
  let timeLeft = 60;
  const timer = document.getElementById('timer');
  timer.innerText = `⏳ Tempo restante: ${timeLeft}s`;
  const countdown = setInterval(() => {
    timeLeft--;
    timer.innerText = `⏳ Tempo restante: ${timeLeft}s`;
    if (timeLeft <= 0) {
      clearInterval(countdown);
      triggerScare();
    }
  }, 1000);
}

function checkAnswer1() {
  const input = document.getElementById('a1');
  const answer = input.value.toLowerCase().trim();
  if (answer === 'ela tem o nome') {
    input.style.borderColor = '#0f0';
    document.getElementById('q1').style.display = 'none';
    document.getElementById('q2').style.display = 'block';
  } else {
    input.style.borderColor = '#f00';
    triggerScare();
  }
}

function checkAnswer2(choice) {
  if (choice === 'espelho') {
    document.getElementById('q2').style.display = 'none';
    document.getElementById('q3').style.display = 'block';
  } else {
    triggerScare();
  }
}

function checkAnswer3() {
  const input = document.getElementById('a3');
  const answer = input.value.toLowerCase().trim();
  if (answer === 'ela está atrás de você') {
    input.style.borderColor = '#0f0';
    document.getElementById('game').style.display = 'none';
    document.getElementById('end').style.display = 'block';
  } else {
    input.style.borderColor = '#f00';
    triggerScare();
  }
}

function triggerScare() {
  document.body.style.backgroundColor = '#111';
  document.body.style.animation = 'glitch 0.2s infinite';
  document.getElementById('game').style.display = 'none';
  document.getElementById('scare').style.display = 'block';
  document.getElementById('scream').play();
  setTimeout(() => {
    document.getElementById('scare').style.display = 'none';
    document.getElementById('end').style.display = 'block';
  }, 4000);
}

function resetGame() {
  document.body.style.backgroundColor = '#000';
  document.body.style.animation = 'none';
  document.getElementById('end').style.display = 'none';
  document.getElementById('intro').style.display = 'block';
  document.getElementById('a1').value = '';
  document.getElementById('a3').value = '';
  document.getElementById('q1').style.display = 'block';
  document.getElementById('q2').style.display = 'none';
  document.getElementById('q3').style.display = 'none';
  document.getElementById('timer').innerText = '';
}

function showHint() {
  document.getElementById('hint').style.display = 'block';
}
