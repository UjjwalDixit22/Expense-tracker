const fs = require('fs');
const path = require('path');

const dataDirectory = path.join(__dirname, '..', 'data');
const dataFilePath = path.join(dataDirectory, 'expenses.json');

let expenses = [];
let nextId = 1;

/**
 * Loads expenses from the JSON file on disk, if present.
 */
const loadExpensesFromFile = () => {
  try {
    if (!fs.existsSync(dataFilePath)) {
      // Ensure data directory exists even if file does not.
      fs.mkdirSync(dataDirectory, { recursive: true });
      expenses = [];
      nextId = 1;
      return;
    }

    const rawContent = fs.readFileSync(dataFilePath, 'utf-8');
    if (!rawContent) {
      expenses = [];
      nextId = 1;
      return;
    }

    const parsed = JSON.parse(rawContent);
    if (Array.isArray(parsed)) {
      expenses = parsed;
      // Compute next id based on existing data.
      const maxId = expenses.reduce((max, expense) => (expense.id > max ? expense.id : max), 0);
      nextId = maxId + 1;
    } else {
      expenses = [];
      nextId = 1;
    }
  } catch (error) {
    // If anything goes wrong while reading/parsing, start with a clean state.
    expenses = [];
    nextId = 1;
  }
};

/**
 * Persists current expenses array to disk as JSON.
 */
const saveExpensesToFile = () => {
  try {
    fs.mkdirSync(dataDirectory, { recursive: true });
    fs.writeFileSync(dataFilePath, JSON.stringify(expenses, null, 2), 'utf-8');
  } catch (error) {
    // For this simple app, log to console. In production, a proper logger would be used.
    // eslint-disable-next-line no-console
    console.error('Failed to save expenses to file:', error.message);
  }
};

// Initialize the in-memory store from disk when this module is first loaded.
loadExpensesFromFile();

/**
 * Returns all expenses, optionally filtered by category and date range.
 * @param {{ category?: string, from?: string, to?: string }} filters
 * @returns {Array}
 */
const getAllExpenses = (filters = {}) => {
  const { category, from, to } = filters;

  return expenses.filter((expense) => {
    if (category && category !== 'All' && expense.category !== category) {
      return false;
    }

    const expenseDate = new Date(expense.date);

    if (from) {
      const fromDate = new Date(from);
      if (expenseDate < fromDate) {
        return false;
      }
    }

    if (to) {
      const toDate = new Date(to);
      if (expenseDate > toDate) {
        return false;
      }
    }

    return true;
  });
};

/**
 * Adds an expense to the in-memory store.
 * @param {{ amount: number, category: string, date: string, description?: string }} data
 * @returns {Object}
 */
const addExpense = (data) => {
  const { amount, category, date, description } = data;

  if (!amount || !category || !date) {
    throw new Error('Amount, category, and date are required');
  }

  const expense = {
    id: nextId++,
    amount: Number(amount),
    category,
    date,
    description: description || '',
  };

  expenses.push(expense);
  saveExpensesToFile();
  return expense;
};

module.exports = {
  getAllExpenses,
  addExpense,
};

