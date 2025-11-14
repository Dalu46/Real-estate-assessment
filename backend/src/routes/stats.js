const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();
const DATA_PATH = path.join(__dirname, '../../../data/items.json');

const { mean } = require('../utils/stats');

let cachedStats = null;

fs.watch(DATA_PATH, () => {
  cachedStats = null;
});

router.get("/", (req, res, next) => {
  if (cachedStats) {
    return res.json({ ...cachedStats, cached: true });
  }

  fs.readFile(DATA_PATH, "utf8", (err, raw) => {
    if (err) return next(err);

    const items = JSON.parse(raw);

    cachedStats = {
      total: items.length,
      averagePrice: mean(items.map(i => i.price)),
    };

    res.json({ ...cachedStats, cached: false });
  });
});

module.exports = router;