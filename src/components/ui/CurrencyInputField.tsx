import React, { useState, useEffect } from 'react';

const currencySymbols: Record<string, string> = {
  USD: '$',
  INR: '₹',
  EUR: '€',
  GBP: '£',
  BDT: '৳',
};

interface CurrencyInputFieldProps {
  label: string;
  name: string;
  value: string | number;
  currency: string;
  onChange: (data: { value: number; currency: string }) => void;
}

export default function CurrencyInputField({
  label,
  name,
  value,
  currency,
  onChange,
}: CurrencyInputFieldProps) {
  const [rawValue, setRawValue] = useState<string>(String(value));
  const [localCurrency, setLocalCurrency] = useState<string>(currency);

  useEffect(() => {
    setRawValue(String(value));
  }, [value]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let newValue = e.target.value;

    const symbol = currencySymbols[localCurrency];
    if (newValue.startsWith(symbol)) {
      newValue = newValue.replace(symbol, '').trim();
    }

    newValue = newValue.replace(/[^0-9.,]/g, '');

    const dotCount = (newValue.match(/\./g) || []).length;
    if (dotCount > 1) {
      const firstDotIndex = newValue.indexOf('.');
      newValue =
        newValue.slice(0, firstDotIndex + 1) +
        newValue.slice(firstDotIndex + 1).replace(/\./g, '');
    }

    const parts = newValue.split('.');
    if (parts.length === 2 && parts[1].length > 2) {
      parts[1] = parts[1].slice(0, 2);
      newValue = parts.join('.');
    }

    setRawValue(newValue);

    // 🧠 Convert to pure float for submission
    const pureValue = parseFloat(newValue.replace(/,/g, ''));

    onChange({ value: isNaN(pureValue) ? 0 : pureValue, currency: localCurrency });
  };

  const handleCurrencyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedCurrency = e.target.value;
    setLocalCurrency(selectedCurrency);

    const pureValue = parseFloat(rawValue.replace(/,/g, ''));

    onChange({ value: isNaN(pureValue) ? 0 : pureValue, currency: selectedCurrency });
  };

  const formattedDisplay = (() => {
    const safeRawValue = String(rawValue);
    const number = parseFloat(safeRawValue.replace(/,/g, ''));
    const hasDot = safeRawValue.endsWith('.');

    let display = isNaN(number)
      ? safeRawValue
      : number.toLocaleString(undefined, { minimumFractionDigits: 0 });

    if (hasDot && !display.includes('.')) {
      display += '.';
    }

    return display;
  })();

  return (
    <div className="mb-4">
      <label htmlFor={name} className="block text-sm font-semibold">{label}</label>
      <div className="flex mt-2">
        <select
          name="currency"
          value={localCurrency}
          onChange={handleCurrencyChange}
          className="border bg-white text-black p-2 rounded-l-md"
        >
          {Object.keys(currencySymbols).map((curr) => (
            <option key={curr} value={curr}>{curr}</option>
          ))}
        </select>
        <input
          type="text"
          name={name}
          value={`${currencySymbols[localCurrency]} ${formattedDisplay}`}
          onChange={handleInputChange}
          className="border p-2 rounded-r-md w-full"
          placeholder="Amount"
        />
      </div>
    </div>
  );
}
