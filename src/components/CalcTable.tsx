type TInvestmentResult = {
    year: number
    investmentValue: number,
    interestYear: number,
    totalInterest: number,
    investedCapital: number,
}
type TCalcTableProps = {
    results: TInvestmentResult[]
}

const CalcTable = ({ results }: TCalcTableProps) => {
    return (
        <section className="results">
            <table>
                <thead>
                    <tr>
                        <th>Year</th>
                        <th>Investment Value</th>
                        <th>Interest (Year)</th>
                        <th>Total Interest</th>
                        <th>Invested Capital</th>
                    </tr>
                </thead>
                <tbody>
                    {results.map((yearData) => (
                        <tr key={yearData.year}>
                            <td>{yearData.year}</td>
                            <td>${yearData?.investmentValue?.toFixed(2)}</td>
                            <td>${yearData?.interestYear?.toFixed(2)}</td>
                            <td>${yearData?.totalInterest?.toFixed(2)}</td>
                            <td>${yearData?.investedCapital?.toFixed(2)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    )
}

export default CalcTable