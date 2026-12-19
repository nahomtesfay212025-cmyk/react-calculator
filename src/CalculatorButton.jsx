function CalculatorButton({ label, onClick }) {
  return (
    <button onClick={onClick}>{label}</button>
  )
}

export default CalculatorButton