# Expense Tracker

Full-stack Expense Tracker application built with **React** + **Bootstrap** (frontend) and **Node.js/Express** (backend).

## Project Structure

```text
expense-tracker/
  client/              # React frontend
    src/
      components/      # Reusable UI components
        ExpenseForm.js
        ExpenseList.js
        ExpenseSummary.js
        ChartComponent.js
      pages/           # Page-level views
        Dashboard.js
      services/        # API service wrappers
        expenseService.js
      utils/           # Helper functions
        filters.js
      assets/          # Styles, images
        styles.css
      App.js
      index.js
  server/              # Node/Express backend
    src/
      index.js         # Express entrypoint
      dataStore.js     # In-memory data handling
```

## Requirements Implemented

- Add expense (amount, category, date, description).
- View expenses in a table.
- Filter expenses by category and date range.
- Show total per category.
- Optional chart: bar chart of spending per category.

---

## Running the Project Locally

### 1. Start the Backend (Express API)

```bash
cd expense-tracker/server
npm start
```

This starts the API on `http://localhost:5000` with endpoints:

- `GET /api/expenses` – list expenses, optional query params: `category`, `from`, `to`.
- `POST /api/expenses` – create expense.

### 2. Start the Frontend (React + Bootstrap)

In a separate terminal:

```bash
cd expense-tracker/client
npm start
```

This starts the React dev server on `http://localhost:3000`.

The frontend is configured to call the backend at:

```text
http://localhost:5000/api/expenses
```

Make sure the backend is running first.

---

## Notes

- Data is stored **in-memory** in the backend (`dataStore.js`) – it will reset on server restart.
- Components follow naming conventions:
  - Components: `PascalCase` (e.g., `ExpenseForm.js`).
  - Functions/variables: `camelCase`.
- Layout uses Bootstrap grid and cards for clean UI.
