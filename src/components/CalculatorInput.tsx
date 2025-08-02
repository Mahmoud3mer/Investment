type TProps = {
    investment: {
        initialInvestment: number;
        annualInvestment: number;
        expectedReturn: number;
        investmentDuration: number;
    };
    handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const CalculatorInput = ({ investment, handleInputChange }: TProps) => {
    return (
        <section className="investment-calculator">
            <div className="input-group">
                <label htmlFor="initialInvestment">Initial Investment</label>
                <input type="number" name="initialInvestment" placeholder="Initial Investment" onChange={handleInputChange} value={investment.initialInvestment} />
            </div>
            <div className="input-group">
                <label htmlFor="annualInvestment">Annual Investment</label>
                <input type="number" name="annualInvestment" placeholder="Annual Investment" onChange={handleInputChange} value={investment.annualInvestment} />
            </div>
            <div className="input-group">
                <label htmlFor="expectedReturn">Expected Return (%)</label>
                <input type="number" name="expectedReturn" placeholder="Expected Return" onChange={handleInputChange} value={investment.expectedReturn} />
            </div>
            <div className="input-group">
                <label htmlFor="investmentDuration">Investment Duration (years)</label>
                <input type="number" name="investmentDuration" placeholder="Investment Duration" onChange={handleInputChange} value={investment.investmentDuration} />
            </div>
        </section>
    )
}

export default CalculatorInput