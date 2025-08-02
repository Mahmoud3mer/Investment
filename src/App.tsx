import { useState } from "react";
import { calculateInvestmentResults } from "./utils/calculateInvestmentResults";
import CalcTable from "./components/CalcTable";
import Header from "./components/Header";
import CalculatorInput from "./components/CalculatorInput";

function App() {
  const [investment, setInvestment] = useState({
    initialInvestment: 1400,
    annualInvestment: 500,
    expectedReturn: 5.5,
    investmentDuration: 12,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, name } = e.target;
    setInvestment({
      ...investment,
      [name]: +value || 0,
    })
  }

  const inputIsValid = investment.investmentDuration > 0;

  const results = inputIsValid ? calculateInvestmentResults(investment.initialInvestment, investment.annualInvestment, investment.expectedReturn, investment.investmentDuration) : [];

  return (
    <>

      <Header />
      {!inputIsValid && <p className="error">Please enter a valid investment duration.</p>}
      <CalculatorInput investment={investment} handleInputChange={handleInputChange} />

      <CalcTable results={results}/>

    </>
  )
}

export default App
