import React, { useEffect, useState } from 'react';
import { TextField, Button, Grid, Typography, Paper } from '@mui/material';
import { shortenURL } from '../utils/api';
import ShortenerResult from './ShortenerResult';

const ShortenerForm = () => {
  const [inputs, setInputs] = useState([
    { originalUrl: '', validity: '', shortcode: '' }
  ]);
  const [results, setResults] = useState([]);
  const [error, setError] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('shortened');
    if (stored) {
      setResults(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('shortened', JSON.stringify(results));
  }, [results]);

  const handleChange = (index, field, value) => {
    const newInputs = [...inputs];
    newInputs[index][field] = value;
    setInputs(newInputs);
  };

  const addField = () => {
    if (inputs.length < 5) {
      setInputs([...inputs, { originalUrl: '', validity: '', shortcode: '' }]);
    }
  };

  const validateInput = (input) => {
    const urlPattern = /^(https?:\/\/)[^\s$.?#].[^\s]*$/gm;
    if (!urlPattern.test(input.originalUrl)) return false;
    if (input.validity && isNaN(Number(input.validity))) return false;
    return true;
  };

  const handleSubmit = async () => {
    setError('');
    const validInputs = inputs.filter(validateInput);

    if (validInputs.length === 0) {
      setError('Please enter at least one valid URL input.');
      return;
    }

    const shortened = await Promise.all(
      validInputs.map(async (item) => {
        return await shortenURL(item);
      })
    );

    setResults((prev) => [...shortened, ...prev]); // prepend new results
    setInputs([{ originalUrl: '', validity: '', shortcode: '' }]); // reset form
  };

  return (
    <Paper sx={{ p: 4 }}>
      <Typography variant="h5" gutterBottom>
        URL Shortener
      </Typography>

      {inputs.map((input, index) => (
        <Grid container spacing={2} key={index} sx={{ mb: 2 }}>
          <Grid item xs={12} md={5}>
            <TextField
              label="Original URL"
              fullWidth
              value={input.originalUrl}
              onChange={(e) => handleChange(index, 'originalUrl', e.target.value)}
              required
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <TextField
              label="Validity (minutes)"
              fullWidth
              type="number"
              value={input.validity}
              onChange={(e) => handleChange(index, 'validity', e.target.value)}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField
              label="Custom Shortcode"
              fullWidth
              value={input.shortcode}
              onChange={(e) => handleChange(index, 'shortcode', e.target.value)}
            />
          </Grid>
        </Grid>
      ))}

      {inputs.length < 5 && (
        <Button onClick={addField} sx={{ mb: 2 }}>
          + Add Another URL
        </Button>
      )}

      <div>
        <Button variant="contained" color="primary" onClick={handleSubmit}>
          Shorten
        </Button>
      </div>

      {error && <Typography color="error">{error}</Typography>}

      {results.length > 0 && (
        <ShortenerResult results={results} />
      )}
    </Paper>
  );
};

export default ShortenerForm;
