let body = document.body

// Шапка
let header = document.createElement('header')
header.classList.add('headerBlock')

// Составляющие шапки
let logo = document.createElement('div')
logo.classList.add('logo')
let logo1 = document.createElement('span')
logo1.textContent = '2'
logo1.classList.add('beige')
let logo2 = document.createElement('span')
logo2.textContent = '0'
logo2.classList.add('gray')
let logo3 = document.createElement('span')
logo3.textContent = '4'
logo3.classList.add('darkBeige')
let logo4 = document.createElement('span')
logo4.textContent = '8'
logo.classList.add('orange')

let menu = document.createElement('div')
menu.classList.add('menu')
let menuItem2048 = document.createElement('div')
menuItem2048.textContent = 'Игра'
menuItem2048.classList.add('menuItem', 'orange')
let menuItemLeader = document.createElement('div')
menuItemLeader.textContent = 'Лидеры'
menuItemLeader.classList.add('menuItem', 'beige')


// Добавляем дочерние теги header
logo.append(logo1, logo2, logo3, logo4)
menu.append(menuItem2048, menuItemLeader)
header.append(logo)
header.append(menu)

body.append(header)