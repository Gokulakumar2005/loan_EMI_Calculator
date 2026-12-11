import { useCallback, useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import LoanForm from './components/LoanForm.jsx';
import EmiResult from './components/EmiResult.jsx';
import LoanChart from './components/LoanChart.jsx';
import CalculationHistory from './components/CalculationHistory.jsx';
import calculateEmi, { validateLoanInputs } from './utils/emiCalculator.js';
import {
  deleteCalculation,
  getCalculationById,
  getCalculations,
  saveCalculation,
} from './services/calculationService.js';

const DEFAULT_FORM_VALUES = {
  amount: '1000000',
  annualRate: '9',
  tenureMonths: '120',
};

const App = () => {
  const [formValues, setFormValues] = useState(DEFAULT_FORM_VALUES);
  const [calculations, setCalculations] = useState([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(true);
  const [historyError, setHistoryError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [loadingRecordId, setLoadingRecordId] = useState(null);

  const validation = useMemo(
    () => validateLoanInputs(formValues),
    [formValues]
  );

  const liveResult = useMemo(
    () =>
      calculateEmi(
        formValues.amount,
        formValues.annualRate,
        formValues.tenureMonths
      ),
    [formValues]
  );

  const fetchHistory = useCallback(async () => {
    setIsLoadingHistory(true);
    setHistoryError('');
    try {
      const response = await getCalculations();
      setCalculations(Array.isArray(response?.data) ? response.data : []);
    } catch (error) {
      setHistoryError(error.message || 'Failed to load calculation history.');
    } finally {
      setIsLoadingHistory(false);
    }
  }, []);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  const handleInputChange = (field, value) => {
    setSaveStatus(null);
    setFormValues((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleReset = () => {
    setFormValues(DEFAULT_FORM_VALUES);
    setSaveStatus(null);
  };

  const handleSave = async () => {
    if (!validation.isValid || isSaving) return;

    setIsSaving(true);
    setSaveStatus(null);

    try {
      const response = await saveCalculation({
        amount: Number(formValues.amount),
        annualRate: Number(formValues.annualRate),
        tenureMonths: Number(formValues.tenureMonths),
      });

      setSaveStatus({
        type: 'success',
        message: response?.message || 'Calculation saved successfully.',
      });

      await fetchHistory();
    } catch (error) {
      setSaveStatus({
        type: 'error',
        message: error.message || 'Failed to save calculation.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    setHistoryError('');

    try {
      await deleteCalculation(id);
      await fetchHistory();
    } catch (error) {
      setHistoryError(error.message || 'Failed to delete calculation.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleSelectCalculation = async (id) => {
    setLoadingRecordId(id);
    setHistoryError('');

    try {
      const response = await getCalculationById(id);
      const record = response?.data;
      if (record) {
        setFormValues({
          amount: String(record.amount),
          annualRate: String(record.annualRate),
          tenureMonths: String(record.tenureMonths),
        });
        setSaveStatus({
          type: 'success',
          message: 'Loaded saved calculation parameters into the calculator.',
        });
      }
    } catch (error) {
      setHistoryError(error.message || 'Failed to load calculation details.');
    } finally {
      setLoadingRecordId(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <Header />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        {/* Top Dashboard Grid: Form Left, Results & Breakdown Right */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <LoanForm
              values={formValues}
              errors={validation.errors}
              isValid={validation.isValid}
              onChange={handleInputChange}
              onSave={handleSave}
              onReset={handleReset}
              isSaving={isSaving}
              saveStatus={saveStatus}
              onClearStatus={() => setSaveStatus(null)}
            />
          </div>

          <div className="space-y-6 lg:col-span-7">
            <EmiResult
              amount={formValues.amount}
              annualRate={formValues.annualRate}
              tenureMonths={formValues.tenureMonths}
              calculation={liveResult}
              isValid={validation.isValid}
            />
            <LoanChart
              amount={formValues.amount}
              calculation={liveResult}
              isValid={validation.isValid}
            />
          </div>
        </div>

        {/* Calculation History Table */}
        <CalculationHistory
          calculations={calculations}
          isLoading={isLoadingHistory}
          error={historyError}
          onRefresh={fetchHistory}
          onDelete={handleDelete}
          onSelectCalculation={handleSelectCalculation}
          deletingId={deletingId}
          loadingRecordId={loadingRecordId}
        />
      </main>
    </div>
  );
};

export default App;
