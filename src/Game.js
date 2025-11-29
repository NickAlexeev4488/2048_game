import { createDivEl } from "./divEl"

export default class Game {
  constructor(size, boardEl, scoreEl) {
    this.size = size
    this.boardEl = boardEl
    this.scoreEl = scoreEl
    this.cells = Array(size * size).fill(0)
    this.score = 0
    this.lastState = null
    this.initBoardDom()
    this.addRandomTile(true)
    this.render()
  }

  initBoardDom() {
    if (this.boardEl.children.length === 0) {
      for (let i = 0; i < this.size * this.size; i++) {
        const cell = createDivEl('cell')
        cell.dataset.index = i
        this.boardEl.append(cell)
      }
    }
  }

  render() {
    const cellsDom = Array.from(this.boardEl.children)
    for (let i = 0; i < cellsDom.length; i++) {
      const value = this.cells[i]
      const cell = cellsDom[i]
      cell.textContent = value === 0 ? '' : String(value)
      cell.className = 'cell'
      if (value) cell.classList.add(`cell-${value}`)
    }
    this.scoreEl.textContent = String(this.score)
  }

  addRandomTile(first = false) {
    const empty = []
    for (let i = 0; i < this.cells.length; i++) {
      if (this.cells[i] === 0) empty.push(i)
    }
    if (empty.length === 0) return
  
    const count = first ? Math.random() < 0.5 ? 2 : 3 : Math.random() < 0.5 ? 1 : 2
  
    for (let k = 0; k < count; k++) {
      if (empty.length === 0) break
      const idx = empty.splice(Math.floor(Math.random() * empty.length), 1)[0]
      const value = Math.random() < 0.6 ? 2 : 4
      this.cells[idx] = value
    }
  }

}