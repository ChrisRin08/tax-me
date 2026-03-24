const express = require('express');
const axios = require('axios');
const router = express.Router();

router.get('/', async (req, res) => {
  const { zip } = req.query;

  if (!zip || !/^\d{5}$/.test(zip)) {
    return res.status(400).json({ error: 'Invalid zip code' });
  }

  try {
    const response = await axios.get(
      `https://api.taxjar.com/v2/rates/${zip}`,
      {
        headers: {
          Authorization: `Token ${process.env.TAXJAR_API_KEY}`,
        },
      }
    );

    const { rate } = response.data;
    res.json({
      rate: {
        state_rate: rate.state_rate,
        county_rate: rate.county_rate,
        city_rate: rate.city_rate,
        combined_rate: rate.combined_rate,
      },
      location: `${rate.city}, ${rate.state}`,
      state: rate.state,
    });
  } catch (err) {
    res.status(err.response?.status || 500).json({
      error: 'Failed to fetch tax rate',
    });
  }
});

module.exports = router;
