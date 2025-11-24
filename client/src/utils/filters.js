/**
 * Filters expenses by category and date range.
 * @param {Array} expenses - List of expenses to filter.
 * @param {{ category: string, fromDate: string, toDate: string }} filters - Filter criteria.
 * @returns {Array} Filtered expenses.
 */
export const filterExpensesByCriteria = (expenses, filters) => {
  const { category, fromDate, toDate } = filters;

  return expenses.filter((expense) => {
    // Filter by category when not "All".
    if (category && category !== 'All' && expense.category !== category) {
      return false;
    }

    const expenseDate = new Date(expense.date);

    if (fromDate) {
      const from = new Date(fromDate);
      if (expenseDate < from) {
        return false;
      }
    }

    if (toDate) {
      const to = new Date(toDate);
      if (expenseDate > to) {
        return false;
      }
    }

    return true;
  });
};
