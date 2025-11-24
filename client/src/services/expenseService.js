const API_BASE_URL = '/api/expenses';

/**
 * Fetches all expenses from the backend API.
 * @returns {Promise<Array>} A promise that resolves to a list of expenses.
 */
export const getExpenses = async () => {
  const response = await fetch(API_BASE_URL);
  if (!response.ok) {
    throw new Error('Failed to fetch expenses');
  }
  return response.json();
};

/**
 * Creates a new expense through the backend API.
 * @param {Object} expenseData - Expense payload to create.
 * @returns {Promise<Object>} A promise that resolves to the created expense.
 */
export const createExpense = async (expenseData) => {
  const response = await fetch(API_BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(expenseData),
  });

  if (!response.ok) {
    throw new Error('Failed to create expense');
  }

  return response.json();
};
