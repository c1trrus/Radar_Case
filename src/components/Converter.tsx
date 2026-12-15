import React, { useState, useEffect } from 'react';

type Rates = { [key: string]: number };

export const Converter: React.FC = () => {
  const [amount, setAmount] = useState<string>('1');
  const [fromCurrency, setFromCurrency] = useState<string>('USD');
  const [toCurrency, setToCurrency] = useState<string>('EUR');
  const [rates, setRates] = useState<Rates>({});
  const [result, setResult] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRates = async () => {
      setLoading(true);
      try {
        const response = await fetch('https://open.er-api.com/v6/latest/USD');
        const data = await response.json();
        if (data && data.rates) setRates(data.rates);
        else setError('Не удалось загрузить курсы валют.');
      } catch {
        setError('Ошибка сети при загрузке курсов.');
      } finally {
        setLoading(false);
      }
    };
    fetchRates();
  }, []);

  useEffect(() => {
    if (!rates[fromCurrency] || !rates[toCurrency]) {
      setResult(null);
      return;
    }
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount)) {
      setResult(null);
      return;
    }
    const amountInUSD = numAmount / rates[fromCurrency];
    setResult(amountInUSD * rates[toCurrency]);
  }, [amount, fromCurrency, toCurrency, rates]);

  const currencyOptions = ['USD', 'EUR', 'RUB', 'GBP', 'JPY', 'CNY'];

  if (loading) return <div className="card"><div className="status">Загрузка курсов валют...</div></div>;
  if (error) return <div className="card"><div className="status error">{error}</div></div>;

  return (
    <div className="card">
      <h2>Конвертер валют</h2>

      <div className="field">
        <label htmlFor="amount">Сумма</label>
        <input
          id="amount"
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="from">Из валюты</label>
        <select id="from" value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)}>
          {currencyOptions.map((cur) => <option key={cur} value={cur}>{cur}</option>)}
        </select>
      </div>

      <div className="field">
        <label htmlFor="to">В валюту</label>
        <select id="to" value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
          {currencyOptions.map((cur) => <option key={cur} value={cur}>{cur}</option>)}
        </select>
      </div>

      <div className="result">
        {result !== null ? result.toFixed(2) : '—'} {toCurrency}
      </div>
    </div>
  );
};