let input = document.querySelector('input'),
  btn = document.querySelector('.btn'),
  timeOut = document.querySelector('p span'),
  gameBox = document.querySelector('.game__box'),
  score = 0,
  time = 0,
  interval = 0


btn.addEventListener('click', (e) => {
  e.preventDefault()

  if (input.value > 4) {
    time = input.value
    input.value = ''
    clearInterval(interval)
    startGame()
    let result = document.querySelector('.result')
    if (result) {
      result.style.display = 'none'
    }
  }

})

function startGame() {
  btn.style.transform = 'scale(0)'
  interval = setInterval(() => logic(), 1000)
  createBall()
}

function logic() {
  if (time) {
    let currentTime = --time
    timeOut.innerHTML = formatTime(currentTime)
    console.log(currentTime)
  } else {
    clearInterval(interval)
    endGame()
  }
}


function formatTime(num) {

  let min = Math.floor(num / 60)
  let sec = num % 60

  min = num < 10 ? '0' + min : min

  sec = num < 10 ? '0' + sec : sec

  return `${min}:${sec}`
}

function endGame() {
  btn.style.transform = 'scale(1)'
  gameBox.innerHTML = `<h2 class="result">Вы набрали: ${score} очков</h2>`
}

function createBall() {

  let coor = gameBox.getBoundingClientRect()
  let ball = document.createElement('div')
  let size = 50
  let x = rand(0, coor.width - size)
  let y = rand(0, coor.height - size)

  ball.classList.add('ball')
  ball.style.width = size + 'px'
  ball.style.height = size + 'px'
  ball.style.background = 'red'
  ball.style.borderRadius = '50%'
  ball.style.position = 'absolute'
  ball.style.left = x + 'px'
  ball.style.top = y + 'px'
  gameBox.append(ball)
}


function rand(min, max) {
  return Math.floor(Math.random() * (max + 1 - min) + min)
}


gameBox.addEventListener('click', (e) => {

  if (e.target.classList.contains('ball')) {
    score++
    e.target.remove()
    createBall()
  }

})







