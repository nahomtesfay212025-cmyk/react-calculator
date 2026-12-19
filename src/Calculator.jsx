import { useState } from 'react'
import './Calculator.css'
import CalculatorButton from './CalculatorButton'

function Calculator() {
  const [display, setDisplay] = useState('0')
  const [firstNumber, setFirstNumber] = useState(null)
  const [operator, setOperator] = useState(null)



    function handleNumberClick(number) {
    if (display === '0') {
      setDisplay(number)
    } else {
      setDisplay(display + number)
    }
  }

  function handleDecimalClick() {
  if (!display.includes('.')) {
    setDisplay(display + '.')
  }
}

  function handleOperatorClick(selectedOperator) {
    setFirstNumber(Number(display))
    setOperator(selectedOperator)
    setDisplay('0')
  }

  function handleEqualsClick() {
    if (operator === '+') {
      setDisplay(String(firstNumber + Number(display)))
    }
    else if (operator === '-') {
        setDisplay(String(firstNumber - Number(display)))
    }
    else if (operator === '*') {
        setDisplay(String(firstNumber * Number(display)))
    }
    else if (operator === '/') {
        if (Number(display) !== 0){
        setDisplay(String(firstNumber / Number(display)))
        }
        else{
            setDisplay("error")
        }

    }

    setFirstNumber(null)
    setOperator(null)
  }
    function handleClear() {
    setDisplay('0')
    setFirstNumber(null)
    setOperator(null)
    }

  return (
    <div className="calculator">
      <h2>{display}</h2>

      <div className="row">
        <CalculatorButton label="7" onClick={() => handleNumberClick('7')} />
        <CalculatorButton label="8" onClick={() => handleNumberClick('8')} />
        <CalculatorButton label="9" onClick={() => handleNumberClick('9')} />
      </div>

      <div className="row">
        <CalculatorButton label="4" onClick={() => handleNumberClick('4')} />
        <CalculatorButton label="5" onClick={() => handleNumberClick('5')} />
        <CalculatorButton label="6" onClick={() => handleNumberClick('6')} />
      </div>

      <div className="row">
        <CalculatorButton label="1" onClick={() => handleNumberClick('1')} />
        <CalculatorButton label="2" onClick={() => handleNumberClick('2')} />
        <CalculatorButton label="3" onClick={() => handleNumberClick('3')} />
      </div>

      <div className="row">
        <CalculatorButton label="C" onClick={handleClear} />
        <CalculatorButton label="0" onClick={() => handleNumberClick('0')} />
        <CalculatorButton label="." onClick={handleDecimalClick} />
      </div>

      <div className="row operation-row">
        <CalculatorButton label="+" onClick={() => handleOperatorClick('+')}/>
        <CalculatorButton label="-" onClick={() => handleOperatorClick('-')}/>
        <CalculatorButton label="*" onClick={() => handleOperatorClick('*')}/>
        <CalculatorButton label="/" onClick={() => handleOperatorClick('/')}/>
      </div>

      <div className="row equals-row">
        <CalculatorButton label="=" onClick={handleEqualsClick} />
      </div>
    </div>
  )
}

export default Calculator