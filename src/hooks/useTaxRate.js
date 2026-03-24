import { useState, useCallback } from 'react';
import axios from 'axios';

const NO_TAX_STATES = ['OR', 'NH', 'MT', 'DE', 'AK'];

export const useTaxRate = () => {
  const [rate, setRate] = useState(null);
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchRate = useCallback(async (zip) => {
    if (!zip || zip.length !== 5) return;

    const cacheKey = `tax_${zip}`;
    const cached = sessionStorage.getItem(cacheKey);
    if (cached) {
      const data = JSON.parse(cached);
      setRate(data.rate);
      setLocation(data.location);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(`/api/rates?zip=${zip}`);
      const data = response.data;

      if (NO_TAX_STATES.includes(data.state)) {
        setError(`${data.state} has no state sales tax.`);
        setRate(null);
        return;
      }

      sessionStorage.setItem(cacheKey, JSON.stringify(data));
      setRate(data.rate);
      setLocation(data.location);
    } catch (err) {
      setError('Invalid zip code or API error. Please try again.');
      setRate(null);
    } finally {
      setLoading(false);
    }
  }, []);

  return { rate, location, loading, error, fetchRate };
};
