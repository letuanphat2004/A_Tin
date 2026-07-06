// Present validation feedback or the latest calculation result.
function ResultDisplay({ result, error }) {
  if (error) {
    return <div className="message error-message" role="alert">{error}</div>
  }

  return (
    <div className="message result-display" aria-live="polite">
      <span>Result</span>
      <strong>{result ?? '—'}</strong>
    </div>
  )
}

export default ResultDisplay
