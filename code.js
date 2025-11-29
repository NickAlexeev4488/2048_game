import { Button } from "./src/Button"
import { createLogoEl } from "./src/LogoEl"

let body = document.body

// Шапка
let header = document.createElement('header')
header.classList.add('headerBlock')

// Составляющие шапки
let logo = document.createElement('div')
logo.classList.add('logo')
let logo1 = createLogoEl('2', 'beige')
let logo2 = createLogoEl('0', 'gray')
let logo3 = createLogoEl('4', 'darkBeige')
let logo4 = createLogoEl('8', 'orange')

let menu = document.createElement('div')
menu.classList.add('menu')
let menuItem2048 = Button('Игра', 'orange')
let menuItemLeader = Button('Лидеры', 'beige')


// Добавляем дочерние теги header
logo.append(logo1, logo2, logo3, logo4)
menu.append(menuItem2048, menuItemLeader)
header.append(logo)
header.append(menu)

body.append(header)