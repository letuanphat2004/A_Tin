import { useState } from 'react'
import CalculatorForm from './components/CalculatorForm.jsx'
import ResultDisplay from './components/ResultDisplay.jsx'
import { calculate } from './utils/calculate.js'

const initialValues = {
  firstNumber: '',
  secondNumber: '',
  operation: 'add',
}

function App() {
  const [values, setValues] = useState(initialValues)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  // Clear stale output whenever an input or operation changes.
  const handleValueChange = (event) => {
    const { name, value } = event.target
    setValues((currentValues) => ({ ...currentValues, [name]: value }))
    setResult(null)
    setError('')
  }

  const handleCalculate = (event) => {
    event.preventDefault()

    if (values.firstNumber.trim() === '' || values.secondNumber.trim() === '') {
      setResult(null)
      setError('Please enter both numbers.')
      return
    }

    const firstNumber = Number(values.firstNumber)
    const secondNumber = Number(values.secondNumber)

    if (!Number.isFinite(firstNumber) || !Number.isFinite(secondNumber)) {
      setResult(null)
      setError('Please enter valid numbers.')
      return
    }

    try {
      setResult(calculate(firstNumber, secondNumber, values.operation))
      setError('')
    } catch (calculationError) {
      setResult(null)
      setError(calculationError.message)
    }
  }

  // Restore the calculator to its initial state.
  const handleClear = () => {
    setValues(initialValues)
    setResult(null)
    setError('')
  }

  return (
    <main className="page-shell">
      <section className="calculator-card" aria-labelledby="calculator-title">
        <header>
          <p className="eyebrow">Quick &amp; easy</p>
          <h1 id="calculator-title">Simple Calculator</h1>
          <p className="intro">Enter two numbers and choose an operation.</p>
        </header>

        <CalculatorForm
          values={values}
          onValueChange={handleValueChange}
          onCalculate={handleCalculate}
          onClear={handleClear}
        />
        <ResultDisplay result={result} error={error} />
      </section>
    </main>
  )
}

export default App
