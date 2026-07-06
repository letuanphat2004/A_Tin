// Perform the selected arithmetic operation with validated numbers.
export function calculate(firstNumber, secondNumber, operation) {
  switch (operation) {
    case 'add':
      return firstNumber + secondNumber
    case 'subtract':
      return firstNumber - secondNumber
    case 'multiply':
      return firstNumber * secondNumber
    case 'divide':
      if (secondNumber === 0) {
        throw new Error('Cannot divide by zero.')
      }
      return firstNumber / secondNumber
    default:
      throw new Error('Please select a valid operation.')
  }
}
