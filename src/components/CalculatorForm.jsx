const operations = [
  { value: 'add', label: 'Add (+)' },
  { value: 'subtract', label: 'Subtract (−)' },
  { value: 'multiply', label: 'Multiply (×)' },
  { value: 'divide', label: 'Divide (÷)' },
]

// Collect number inputs and calculator actions from the user.
function CalculatorForm({ values, onValueChange, onCalculate, onClear }) {
  return (
    <form className="calculator-form" onSubmit={onCalculate} noValidate>
      <div className="field">
        <label htmlFor="first-number">First number</label>
        <input
          id="first-number"
          name="firstNumber"
          type="number"
          inputMode="decimal"
          step="any"
          value={values.firstNumber}
          onChange={onValueChange}
          placeholder="Enter the first number"
        />
      </div>

      <div className="field">
        <label htmlFor="second-number">Second number</label>
        <input
          id="second-number"
          name="secondNumber"
          type="number"
          inputMode="decimal"
          step="any"
          value={values.secondNumber}
          onChange={onValueChange}
          placeholder="Enter the second number"
        />
      </div>

      <div className="field">
        <label htmlFor="operation">Operation</label>
        <select id="operation" name="operation" value={values.operation} onChange={onValueChange}>
          {operations.map((operation) => (
            <option key={operation.value} value={operation.value}>
              {operation.label}
            </option>
          ))}
        </select>
      </div>

      <div className="actions">
        <button className="primary-button" type="submit">Calculate</button>
        <button className="secondary-button" type="button" onClick={onClear}>Clear</button>
      </div>
    </form>
  )
}

export default CalculatorForm
