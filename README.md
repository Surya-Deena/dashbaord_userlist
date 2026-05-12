# Dabang Dashboard

A modern, responsive sales analytics dashboard built with React and Tailwind CSS. This dashboard provides real-time insights into sales performance, customer behavior, and business metrics.

## Features

### Part 1: Dashboard UI

- **Today's Sales Overview** - Track total sales, orders, products sold, and new customers with animated counters
- **Visitor Insights** - Line chart showing loyal, new, and unique customer trends over 12 months
- **Total Revenue** - Bar chart comparing online vs offline sales across the week
- **Customer Satisfaction** - Visual representation of month-over-month satisfaction metrics
- **Target vs Reality** - Compare actual sales performance against targets
- **Top Products** - Table view of best-performing products with popularity indicators
- **Sales Mapping** - Geographic visualization of sales by country
- **Volume vs Service Level** - Stacked bar chart showing volume and service metrics

### Part 2: API Integration & Data Table

- **Users Directory** - Fetches and displays user data from JSONPlaceholder API
- **Search Functionality** - Search users by name or email
- **Sorting** - Sort users by name (A-Z or Z-A)
- **Filtering** - Filter users by city
- **Loading States** - Graceful loading spinner while fetching data
- **Error Handling** - User-friendly error messages with retry option

### Additional Features

- Fully responsive design (mobile, tablet, desktop)
- Collapsible sidebar navigation
- Multi-language support dropdown
- User profile menu with quick actions
- Global Search functionality

## Tech Stack

- **React** - Frontend library
- **React Router DOM** - Client-side routing
- **TanStack Query (React Query)** - Data fetching and caching
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Charting library for React
- **React Google Charts** - Google Charts wrapper for geo visualization
- **Lucide React** - Icon library
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
    ```bash
    npm start
    ```

    4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Runs the app in development mode |
| `npm run build` | Builds the app for production |

## Project Structure

```
src/
├── api/
│   ├── index.js          # API exports
│   └── users.js          # Users API functions
├── components/
│   ├── CustomerSatisfaction.jsx
│   ├── Header.jsx
│   ├── Layout.jsx
│   ├── SalesMapping.jsx
│   ├── Sidebar.jsx
│   ├── TargetVsReality.jsx
│   ├── TodaysSales.jsx
│   ├── TopProducts.jsx
│   ├── TotalRevenue.jsx
│   ├── UsersTable.jsx    # Part 2: Users data table
│   ├── VisitorInsights.jsx
│   └── VolumeVsService.jsx
├── content/
│   └── index.js          # Static data and content
├── hooks/
│   ├── index.js          # Hooks exports
│   └── useUsers.js       # TanStack Query hook for users
├── pages/
│   ├── DashboardHome.jsx
│   ├── NotFound.jsx
│   └── UsersPage.jsx     # Part 2: Users page
├── App.js
├── index.js
└── index.css
```

## Usage

### Navigation

- Use the sidebar to navigate between different sections
- Click **Users** in the sidebar to access the Users Directory (Part 2)
- On mobile devices, tap the hamburger menu to open the sidebar
- Click outside the sidebar or the X button to close it on mobile

### Dashboard Widgets (Part 1)

Each widget on the dashboard provides specific insights:

1. **Today's Sales** - Shows 4 key metrics with percentage changes from yesterday
2. **Visitor Insights** - Hover over the line chart to see detailed visitor data
3. **Total Revenue** - Compare daily online and offline revenue
4. **Customer Satisfaction** - View last month vs this month comparison
5. **Target vs Reality** - Monitor sales targets achievement
6. **Top Products** - See product popularity and sales percentages
7. **Sales Mapping** - View global sales distribution
8. **Volume vs Service** - Analyze volume against service levels

### Users Directory (Part 2)

The Users page displays data fetched from `https://jsonplaceholder.typicode.com/users`:

| Column | Description |
|--------|-------------|
| Name | User's full name |
| Email | User's email address |
| Company | Company name |
| City | User's city |

**Features:**
- **Search**: Type in the search box to filter by name or email
- **Sort**: Click the sort button to toggle between A-Z, Z-A, or no sorting
- **Filter**: Use the city dropdown to filter users by their city
- **Retry**: If an error occurs, click "Try Again" to refetch data

### Customization

All dashboard data is centralized in `src/content/index.js`. Modify this file to update:

- Sidebar menu items
- Sales statistics
- Chart data
- Product listings
- User profile information

## API Integration

The application uses TanStack Query for data fetching with the following configuration:

- **Stale Time**: 5 minutes
- **Cache Time**: 10 minutes
- **Refetch on Window Focus**: Disabled
- **Retry**: 1 attempt on failure

API functions are located in `src/api/` and custom hooks in `src/hooks/`.

## Assumptions & Decisions

1. **TanStack Query** was chosen over plain fetch/axios for better caching, loading states, and error handling
2. **City filter** dynamically populates from API response to handle any city values
3. **Sorting** toggles through three states: none → A-Z → Z-A → none
4. **Search** is case-insensitive and matches both name and email fields
5. **Error handling** includes a retry button for user-initiated refetch
