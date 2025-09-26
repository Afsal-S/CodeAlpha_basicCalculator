class Calculator {
  constructor() {
    this.display = document.getElementById("display")
    this.operationDisplay = document.getElementById("operation-display")
    this.currentValue = "0"
    this.previousValue = null
    this.operation = null
    this.waitingForOperand = false

    this.init()
  }

  init() {
    this.bindEvents()
    this.updateDisplay()
  }

  bindEvents() {
    // Button clicks
    document.querySelectorAll(".btn").forEach((button) => {
      button.addEventListener("click", (e) => {
        this.handleButtonClick(e.target)
      })
    })

    // Keyboard support
    document.addEventListener("keydown", (e) => {
      this.handleKeyPress(e)
    })
  }

  handleButtonClick(button) {
    const number = button.dataset.number
    const operation = button.dataset.operation
    const action = button.dataset.action

    // Visual feedback
    this.addButtonFeedback(button)

    if (number !== undefined) {
      this.inputNumber(number)
    } else if (operation) {
      this.performOperation(operation)
    } else if (action) {
      this.handleAction(action)
    }
  }

  handleKeyPress(event) {
    const { key } = event
    let button = null

    if (key >= "0" && key <= "9") {
      this.inputNumber(key)
      button = document.querySelector(`[data-number="${key}"]`)
    } else if (key === ".") {
      this.handleAction("decimal")
      button = document.querySelector('[data-action="decimal"]')
    } else if (key === "+") {
      this.performOperation("+")
      button = document.querySelector('[data-operation="+"]')
    } else if (key === "-") {
      this.performOperation("-")
      button = document.querySelector('[data-operation="-"]')
    } else if (key === "*") {
      this.performOperation("×")
      button = document.querySelector('[data-operation="×"]')
    } else if (key === "/") {
      event.preventDefault()
      this.performOperation("÷")
      button = document.querySelector('[data-operation="÷"]')
    } else if (key === "Enter" || key === "=") {
      this.handleAction("calculate")
      button = document.querySelector('[data-action="calculate"]')
    } else if (key === "Escape") {
      this.handleAction("clear")
      button = document.querySelector('[data-action="clear"]')
    } else if (key === "Backspace") {
      this.handleAction("backspace")
      button = document.querySelector('[data-action="backspace"]')
    }

    if (button) {
      this.addButtonFeedback(button)
    }
  }

  addButtonFeedback(button) {
    button.classList.add("active")
    setTimeout(() => {
      button.classList.remove("active")
    }, 150)
  }

  inputNumber(num) {
    if (this.waitingForOperand) {
      this.currentValue = num
      this.waitingForOperand = false
    } else {
      this.currentValue = this.currentValue === "0" ? num : this.currentValue + num
    }
    this.updateDisplay()
  }

  handleAction(action) {
    switch (action) {
      case "decimal":
        this.inputDecimal()
        break
      case "clear":
        this.clear()
        break
      case "backspace":
        this.backspace()
        break
      case "calculate":
        this.calculate()
        break
    }
  }

  inputDecimal() {
    if (this.waitingForOperand) {
      this.currentValue = "0."
      this.waitingForOperand = false
    } else if (this.currentValue.indexOf(".") === -1) {
      this.currentValue += "."
    }
    this.updateDisplay()
  }

  clear() {
    this.currentValue = "0"
    this.previousValue = null
    this.operation = null
    this.waitingForOperand = false
    this.updateDisplay()
    this.updateOperationDisplay()
  }

  backspace() {
    if (this.currentValue.length > 1) {
      this.currentValue = this.currentValue.slice(0, -1)
    } else {
      this.currentValue = "0"
    }
    this.updateDisplay()
  }

  performOperation(nextOperation) {
    const inputValue = Number.parseFloat(this.currentValue)

    if (this.previousValue === null) {
      this.previousValue = inputValue
    } else if (this.operation) {
      const currentValue = this.previousValue || 0
      let result

      switch (this.operation) {
        case "+":
          result = currentValue + inputValue
          break
        case "-":
          result = currentValue - inputValue
          break
        case "×":
          result = currentValue * inputValue
          break
        case "÷":
          result = inputValue !== 0 ? currentValue / inputValue : 0
          break
        default:
          return
      }

      this.currentValue = String(result)
      this.previousValue = result
      this.updateDisplay()
    }

    this.waitingForOperand = true
    this.operation = nextOperation
    this.updateOperationDisplay()
  }

  calculate() {
    if (this.operation && this.previousValue !== null) {
      this.performOperation("")
      this.operation = null
      this.previousValue = null
      this.waitingForOperand = true
      this.updateOperationDisplay()
    }
  }

  updateDisplay() {
    this.display.textContent = this.currentValue
  }

  updateOperationDisplay() {
    if (this.operation && this.previousValue !== null) {
      this.operationDisplay.textContent = `${this.previousValue} ${this.operation}`
    } else {
      this.operationDisplay.textContent = ""
    }
  }
}

// Initialize calculator when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new Calculator()
})
