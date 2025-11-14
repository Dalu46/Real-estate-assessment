const express = require("express");
const fs = require("fs").promises;
const path = require("path");
const router = express.Router();
const DATA_PATH = path.join(__dirname, "../../../data/items.json");

async function readData() {
  const raw = await fs.readFile(DATA_PATH, "utf8");
  return JSON.parse(raw);
}

async function writeData(data) {
  await fs.writeFile(DATA_PATH, JSON.stringify(data, null, 2));
}

// GET /api/items
router.get("/", async (req, res, next) => {
  try {
    // const data = readData();
    const data = await readData();
    const { limit: limitParam, q, page: pageParam } = req.query;
    let results = data;

    if (q) {
      // Simple substring search (sub‑optimal)
      const lowerCaseQuery = q.toLowerCase();
      results = results.filter(item => 
        // Filter based on the search query
        item.name.toLowerCase().includes(lowerCaseQuery)
      )
    }

    // Convert the requested limit to an integer, defaulting to the total result size if invalid.
    const limit = parseInt(limitParam) || 10; // Default limit of 10 items per page
    const page = parseInt(pageParam) || 1;    // Default to page 1

    // Ensure limit and page are positive
    if (limit <= 0 || page <= 0) {
      return res.status(400).json({ error: 'Page and limit must be positive integers.' });
    }

    const totalItems = results.length;
    const totalPages = Math.ceil(totalItems / limit);
    
    // Calculate the slice boundaries
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    // Slice the data to get the items for the current page
    const paginatedItems = results.slice(startIndex, endIndex);

    // Send Response with Data and Metadata
    res.json({
      items: paginatedItems, // The current page's data
      page: page,
      limit: limit,
      totalItems: totalItems,
      totalPages: totalPages
    });

    res.json(results);
  } catch (err) {
    next(err);
  }
});

// GET /api/items/:id
router.get("/:id", (req, res, next) => {
  try {
    const data = readData();
    const item = data.find((i) => i.id === parseInt(req.params.id));
    if (!item) {
      const err = new Error("Item not found");
      err.status = 404;
      throw err;
    }
    res.json(item);
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const item = req.body;
    const data = await readData();

    item.id = Date.now();
    data.push(item);

    await writeData(data);

    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
