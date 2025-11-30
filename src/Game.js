import { createDivEl } from "./divEl.js"

export default class Game {
  constructor(size, boardEl, scoreEl, endGameContainer) {
    this.size = size
    this.boardEl = boardEl
    this.scoreEl = scoreEl
    this.endGameContainer = endGameContainer
    this.cells = Array(size * size).fill(0)
    this.score = 0
    this.lastState = null
    this.isGameOver = false
    this.isAnimating = false
    this.mergedIndices = new Set()
    this.spawnedIndices = new Set()
  }

  initBoardDom() {
    if (this.boardEl.children.length === 0) {
      for (let i = 0; i < this.size * this.size; i++) {
        const cell = createDivEl('cell')
        cell.dataset.index = i
        this.boardEl.append(cell)
      }
    }
    this.addRandomTile(true)
    this.render()
  }

  render() {
    const cellsDom = Array.from(this.boardEl.querySelectorAll('.cell'))
    
    for (let i = 0; i < cellsDom.length; i++) {
      const value = this.cells[i]
      const cell = cellsDom[i]
  
      cell.textContent = value === 0 ? '' : String(value)
      cell.className = 'cell'
      if (value) cell.classList.add(`cell-${value}`)
      if (value < 10) cell.style.fontSize = '40px'
      else if (value < 100) cell.style.fontSize = '32px'
      else if (value < 1000) cell.style.fontSize = '24px'
      else if (value < 10000) cell.style.fontSize = '20px'
      else cell.style.fontSize = '16px'

      if (value < 20) cell.style.color = "#554e4c"
      else cell.style.color = "#ffffff"
  
      if (this.mergedIndices.has(i)) {
        cell.classList.add('cell-merged')
      }
  
      if (this.spawnedIndices.has(i)) {
        cell.classList.add('cell-new')
      }
    }
    this.scoreEl.textContent = String(this.score)
  }

  index(row, col) {
    return row * this.size + col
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
      this.spawnedIndices.add(idx)
    }
  }

  reset() {
    if (this.endGameContainer.parentNode === this.boardEl) {
      this.boardEl.removeChild(this.endGameContainer)
      this.endGameContainer.classList.remove('endGameCont_visible')
    }

    this.undoButton.removeAttribute('disabled')
    this.saveRecordButton.removeAttribute('disabled')
    this.saveRecordButton.classList.remove('hidden')
    this.nameInput.classList.remove('hidden')
    this.nameInput.value = ''

    const msg = this.endGameContainer.querySelector('.saveSuccessMsg')
    if (msg) msg.remove()
  
    this.cells = Array(this.size * this.size).fill(0)
    this.score = 0
    this.lastState = null
    this.isGameOver = false
    this.mergedIndices.clear()
    this.spawnedIndices.clear()
    this.addRandomTile(true)
    this.render()
  }

  undo() {
    if (!this.lastState) return
    this.cells = [...this.lastState.cells]
    this.score = this.lastState.score
    this.lastState = null
    this.render()
  }

  move(direction) {
    if (this.isAnimating || this.isGameOver) return
    const beforeCells = [...this.cells]
    const beforeScore = this.score
    let moved = false
    switch (direction) {
      case "left":
        moved = this.moveLine('row', false)
        break
      case "right":
        moved = this.moveLine('row', true)
        break
      case "up":
        moved = this.moveLine('col', false)
        break
      case "down":
        moved = this.moveLine('col', true)
        break
      default:
        return
    }

    this.isAnimating = true
    this.saveLastState(beforeCells, beforeScore)
    this.render()
  
    setTimeout(() => {
      this.addRandomTile()
      this.render()
      this.spawnedIndices.clear()
      if (!this.canMove()) {
        this.showEndGame()
      }
    }, 150)
    setTimeout(() => {
      this.isAnimating = false
    }, 200);
  }

  canMove() {
    for (let i = 0; i < this.cells.length; i++) {
      if (this.cells[i] === 0) return true
    }
  
    for (let row = 0; row < this.size; row++) {
      for (let col = 0; col < this.size - 1; col++) {
        const idx = row * this.size + col
        const rightIdx = idx + 1
        if (this.cells[idx] === this.cells[rightIdx]) return true
      }
    }
  
    for (let row = 0; row < this.size - 1; row++) {
      for (let col = 0; col < this.size; col++) {
        const idx = row * this.size + col
        const downIdx = idx + this.size
        if (this.cells[idx] === this.cells[downIdx]) return true
      }
    }
  
    return false
  }

  saveLastState(snapshotCells, snapshotScore) {
    this.lastState = {
      cells: [...snapshotCells],
      score: snapshotScore
    }
  }

  compressAndMerge(line) {
    let current = line.filter(v => v !== 0)
    const mergedAt = []
  
    while (true) {
      let changed = false
      const next = []
  
      let i = 0
      while (i < current.length) {
        if (i + 1 < current.length && current[i] === current[i + 1]) {
          const merged = current[i] * 2
          this.score += merged
          next.push(merged)
          mergedAt.push(next.length - 1)
  
          changed = true
          i += 2
        } else {
          next.push(current[i])
          i += 1
        }
      }
  
      current = next
      if (!changed) break
    }
  
    while (current.length < this.size) {
      current.push(0)
    }
  
    return { line: current, mergedAt }
  }

  moveLine(type, reverse = false) {
    this.mergedIndices.clear()
    let moved = false
  
    for (let i = 0; i < this.size; i++) {
      const line = []
      const indices = []
  
      for (let j = 0; j < this.size; j++) {
        const idx = type === 'row' ? this.index(i, j) : this.index(j, i)
        line.push(this.cells[idx])
        indices.push(idx)
      }
  
      if (reverse) {
        line.reverse()
        indices.reverse()
      }
  
      const { line: newLine, mergedAt } = this.compressAndMerge(line)
  
      const mergedGlobal = mergedAt.map(pos => indices[pos])
  
      if (reverse) {
        newLine.reverse()
        indices.reverse()
        mergedGlobal.reverse()
      }
  
      for (let j = 0; j < this.size; j++) {
        const idx = indices[j]
        if (this.cells[idx] !== newLine[j]) {
          moved = true
          this.cells[idx] = newLine[j]
        }
      }
  
      mergedGlobal.forEach(idx => this.mergedIndices.add(idx))
    }
  
    return moved
  }
  
  showEndGame() {
    this.isGameOver = true
    this.isAnimating = false
    this.boardEl.append(this.endGameContainer)
    void this.endGameContainer.offsetWidth
    this.undoButton.setAttribute('disabled', 'true')
    setTimeout(() => {
      this.endGameContainer.classList.add('endGameCont_visible')
    }, 800);
  }  

}