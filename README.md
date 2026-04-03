FinTrack — Interactive Finance Dashboard
A modern, responsive finance dashboard built for the Zorvyn Frontend Developer Intern assessment. This project focuses on intuitive UI design, modular component architecture, and functional state management.

# 🚀 Features & Requirements Fulfillment

# 1. Dashboard Overview

Summary Cards: Displays real-time calculations for Total Balance, Income, Expenses, and Savings Rate.

Balance Trend: A time-based bar chart providing a 6-month overview of income versus expenses using Chart.js.

Spending Breakdown: A categorical doughnut chart visualizing spending patterns across different categories.

# 2. Transactions Management

Data Display: A comprehensive list showing date, amount, category, and type (income/expense).

Interactivity: Includes live search functionality, multi-level filtering by type/category, and dynamic sorting by date or amount.

# 3. Role-Based UI Simulation

Demonstrates the ability to handle conditional rendering based on user permissions through a global state toggle:

Admin Mode: Grants full CRUD access, enabling the "+ Add Transaction" button and the "Actions" column (Edit/Delete).

Viewer Mode: Provides a read-only experience. Administrative controls and the action column are automatically removed from the UI to preserve data integrity.

# 4. Dynamic Insights

Dynamic calculation of the Highest Spending Category.

Savings Rate tracking based on total income and expenses.

Month-over-Month (MoM) expense comparison to identify spending trends.

# 5. Technical Quality & State Management

Tech Stack: Built with React 19, Vite, and Chart.js.

Persistence: Uses localStorage to ensure financial data and transactions persist across browser refreshes.

Responsiveness: Utilizes a CSS Grid-based layout to ensure a seamless experience across desktop and mobile devices.

Performance: Optimized data processing using useMemo for filtering and sorting large datasets.

# 🛠️ Setup Instructions

# Install Dependencies

Bash
npm install

# Run Development Server

Bash
npm run dev

# Build for Production

Bash
npm run build
