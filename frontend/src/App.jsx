import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import LoanForm from './components/LoanForm.jsx';
import EmiResult from './components/EmiResult.jsx';
import LoanChart from './components/LoanChart.jsx';
import { calculateEmi } from './services/calculationService.js';
import { validateLoanInputs } from './utils/loanValidation.js';

const DEFAULT_FORM_VALUES = {
  amount: '1000000',
  annualRate: '9',
  tenureMonths: '120',
};

const App = () => {
  const [formValues, setFormValues] = useState(DEFAULT_FORM_VALUES);
  const [calculation, setCalculation] = useState(null);
  const [calculationError, setCalculationError] = useState('');
  const [isCalculating, setIsCalculating] = useState(false);

  const validation = useMemo(
    () => validateLoanInputs(formValues),
    [formValues]
  );

  useEffect(() => {
    if (!validation.isValid) {
      setCalculation(null);
      setCalculationError('');
      setIsCalculating(false);
      return undefined;
    }

    const controller = new AbortController();
    let isCurrentRequest = true;

    setCalculation(null);
    setCalculationError('');
    setIsCalculating(true);

    const timeoutId = setTimeout(async () => {
      try {
        const result = await calculateEmi(
          {
            amount: Number(formValues.amount),
            annualRate: Number(formValues.annualRate),
            tenureMonths: Number(formValues.tenureMonths),
          },
          controller.signal
        );

        if (isCurrentRequest) {
          setCalculation(result);
        }
      } catch (error) {
        if (isCurrentRequest && error.name !== 'AbortError') {
          setCalculationError(error.message);
        }
      } finally {
        if (isCurrentRequest) {
          setIsCalculating(false);
        }
      }
    }, 250);

    return () => {
      isCurrentRequest = false;
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [formValues, validation.isValid]);

  const handleInputChange = (field, value) => {
    setFormValues((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleReset = () => {
    setFormValues(DEFAULT_FORM_VALUES);
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <Header />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <LoanForm
              values={formValues}
              errors={validation.errors}
              isValid={validation.isValid}
              onChange={handleInputChange}
              onReset={handleReset}
            />
          </div>

          <div className="space-y-6 lg:col-span-7">
            <EmiResult
              calculation={calculation}
              error={calculationError}
              isCalculating={isCalculating}
              isValid={validation.isValid}
            />
            <LoanChart
              calculation={calculation}
              error={calculationError}
              isCalculating={isCalculating}
              isValid={validation.isValid}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
