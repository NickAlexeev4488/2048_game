import { Button } from "./src/Button"
import { createLogoEl } from "./src/LogoEl"
import { createDivEl } from "./src/divEl"
import Game from "./src/Game"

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

let menu = createDivEl('menu')
let menuItem2048 = Button('Игра', 'orange')
let menuItemLeader = Button('Лидеры', 'beige')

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
let undoButton = Button('Назад', 'red', () => game.undo())
game.undoButton = undoButton

let saveRecordButton = Button('Сохранить результат', 'orange')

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
endGameContainer.append(refreshButton2, saveRecordButton)
buttonContainer.append(refreshButton, undoButton)
gameContainer.append(scoreDiv, buttonContainer)
board.append(startButton)
main.append(gameContainer, board)

body.append(header, main)