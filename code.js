import { Button } from "./src/Button.js"
import { createLogoEl } from "./src/LogoEl.js"
import { createDivEl } from "./src/divEl.js"
import Game from "./src/Game.js"

let body = document.body

let startX = 0
let startY = 0
let swipeThreshold = 30

// Шапка
let header = document.createElement('header')
header.classList.add('headerBlock')

// Составляющие шапки
let logo = createDivEl('logo')
let logo1 = createLogoEl('2', 'beige')
let logo2 = createLogoEl('0', 'gray')
let logo3 = createLogoEl('4', 'darkBeige')
let logo4 = createLogoEl('8', 'orange')

function loadLeaders() {
  const raw = localStorage.getItem('leaders2048')
  if (!raw) return []
  try {
    return JSON.parse(raw)
  } catch {
    return []
  }
}

function saveLeaders(list) {
  localStorage.setItem('leaders2048', JSON.stringify(list))
}

function renderLeaders() {
  leadersList.innerHTML = ''
  const leaders = loadLeaders()

  leaders.slice(0, 10).forEach((item, index) => {
    const row = createDivEl('leaderRow')
    const pos = createDivEl('leaderPos', String(index + 1))
    const name = createDivEl('leaderName', item.name)
    const score = createDivEl('leaderScore', String(item.score) + ' баллов')
    const date = createDivEl('leaderDate', item.date)
    row.append(pos, name, score, date)
    leadersList.append(row)
  })
}

let saveRecord = () => {
  if (!game.isGameOver) return

  const name = nameInput.value.trim() || 'Игрок'
  const score = game.score
  const date = new Date().toLocaleDateString('ru-RU')

  const leaders = loadLeaders()
  leaders.push({ name, score, date })
  leaders.sort((a, b) => b.score - a.score)
  saveLeaders(leaders.slice(0, 10))

  saveRecordButton.setAttribute('disabled', 'true')
  saveRecordButton.classList.add('hidden')
  nameInput.classList.add('hidden')

  const successMsg = createDivEl('saveSuccessMsg', 'Результат успешно сохранён!')
  endGameContainer.append(successMsg)
}

let openGame = () => {
  if (!leadersModal.classList.contains('hidden')) {
    leadersModal.classList.add('hidden')
  }
  if (main.classList.contains('hidden')) {
    main.classList.remove('hidden')
  }
}

let openLeaders = () => {
  renderLeaders()
  if (!main.classList.contains('hidden')) {
    main.classList.add('hidden')
  }
  if (leadersModal.classList.contains('hidden')) {
    leadersModal.classList.remove('hidden')
  }
}

let menu = createDivEl('menu')
let menuItem2048 = Button('Игра', 'orange', openGame)
let menuItemLeader = Button('Лидеры', 'beige', openLeaders)

// Добавляем дочерние теги header
logo.append(logo1, logo2, logo3, logo4)
menu.append(menuItem2048, menuItemLeader)
header.append(logo)
header.append(menu)

// Основная часть (игра)
let main = document.createElement('section')
main.classList.add('main')

// Составляющие основной части (игра)
let board = createDivEl(['board', 'boardBegin'])
let scoreDiv = createDivEl('scoreDiv', '0')
let endGameContainer = createDivEl('endGameCont')
let game = new Game(4, board, scoreDiv, endGameContainer)


let gameContainer = createDivEl('gameCont')
let buttonContainer = createDivEl('btnCont')
let refreshButton = Button('Заново', 'red', () => game.reset())
let refreshButton2 = Button('Заново', 'red', () => game.reset())
let nameInput = document.createElement('input')
nameInput.classList.add('endGameNameInput')
nameInput.placeholder = 'Ваше имя'
let saveRecordButton = Button('Сохранить результат', 'orange', saveRecord)
let undoButton = Button('Назад', 'red', () => game.undo())
game.undoButton = undoButton
game.saveRecordButton = saveRecordButton
game.nameInput = nameInput

let startGame = () => {
  board.classList.remove('boardBegin')
  board.removeChild(startButton)
  board.classList.add('boardGame')
  game.initBoardDom()
  window.addEventListener('keydown', e => {
    switch (e.key) {
      case 'ArrowLeft':
        game.move('left')
        break;
      case 'ArrowRight':
        game.move('right')
        break;
      case 'ArrowUp':
        game.move('up')
        break;
      case 'ArrowDown':
        game.move('down')
        break;
    
      default:
        break;
    }
    if (e.key === 'ArrowLeft') game.move('left')
    if (e.key === 'ArrowRight') game.move('right')
    if (e.key === 'ArrowUp') game.move('up')
    if (e.key === 'ArrowDown') game.move('down')
  })

  window.addEventListener('touchstart', e => {
    const touch = e.touches[0]
    startX = touch.clientX
    startY = touch.clientY
  })
  
  window.addEventListener('touchend', e => {
    const touch = e.changedTouches[0]
    const dx = touch.clientX - startX
    const dy = touch.clientY - startY
  
    if (Math.abs(dx) < swipeThreshold && Math.abs(dy) < swipeThreshold) return
  
    if (Math.abs(dx) > Math.abs(dy)) {
      if (dx > 0) game.move('right')
      else game.move('left')
    } else {
      if (dy > 0) game.move('down')
      else game.move('up')
    }
  })
}

let startButton = Button('Играть', 'orange', startGame)
endGameContainer.append(refreshButton2, nameInput, saveRecordButton)
buttonContainer.append(refreshButton, undoButton)
gameContainer.append(scoreDiv, buttonContainer)
board.append(startButton)
main.append(gameContainer, board)

// Лидеры
let leadersModal = createDivEl(['leadersModal', 'hidden'])
let leadersTitle = createDivEl('leadersTitle', 'Лидеры')
let leadersList = createDivEl('leadersList')

leadersModal.append(leadersTitle, leadersList)


body.append(header, main, leadersModal)