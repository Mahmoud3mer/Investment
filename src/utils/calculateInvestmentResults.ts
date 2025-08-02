export function calculateInvestmentResults(
  initialInvestment: number,
  annualInvestment: number,
  expectedReturn: number,
  duration: number
) {
  const annualData = []; // مصفوفة لتخزين البيانات لكل سنة
  let currentSavings = initialInvestment; // المبلغ الحالي للاستثمار
  let totalAnnualInterest = 0; // إجمالي الفائدة المتراكمة

  // حلقة تكرارية على كل سنة من سنوات الاستثمار
  for (let i = 0; i < duration; i++) {
    const interestEarnedInYear = currentSavings * (expectedReturn / 100); // الفائدة المكتسبة في هذه السنة
    currentSavings += interestEarnedInYear + annualInvestment; // تحديث المبلغ الحالي للاستثمار
    totalAnnualInterest += interestEarnedInYear; // تحديث إجمالي الفائدة المتراكمة

    // إضافة بيانات هذه السنة إلى المصفوفة
    annualData.push({
      year: i + 1, // السنة الحالية
      investmentValue: currentSavings, // القيمة الإجمالية للاستثمار في نهاية هذه السنة
      interestYear: interestEarnedInYear, // الفائدة المكتسبة في هذه السنة
      totalInterest: totalAnnualInterest, // إجمالي الفائدة المتراكمة حتى نهاية هذه السنة
      investedCapital: initialInvestment + annualInvestment * (i + 1), // إجمالي رأس المال المستثمر (الاستثمار الأولي + الاستثمارات السنوية المتراكمة)
    });
  }

  return annualData; // إرجاع مصفوفة بالنتائج لكل سنة
}