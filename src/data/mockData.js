export const transactions = [
  { id: "t1",  date: "2026-04-03", description: "Salary Deposit",               category: "Income",         amount: 5800,   type: "income",  status: "completed", account: "Chase Checking" },
  { id: "t2",  date: "2026-04-03", description: "Whole Foods Market",            category: "Groceries",      amount: 134.52, type: "expense", status: "completed", account: "Amex Gold" },
  { id: "t3",  date: "2026-04-02", description: "Netflix Subscription",          category: "Entertainment",  amount: 15.49,  type: "expense", status: "completed", account: "Chase Checking" },
  { id: "t4",  date: "2026-04-02", description: "Shell Gas Station",             category: "Transportation", amount: 62.30,  type: "expense", status: "completed", account: "Amex Gold" },
  { id: "t5",  date: "2026-04-01", description: "Freelance Payment - Acme Corp", category: "Income",         amount: 1200,   type: "income",  status: "completed", account: "Chase Checking" },
  { id: "t6",  date: "2026-04-01", description: "Rent Payment",                  category: "Housing",        amount: 1850,   type: "expense", status: "completed", account: "Chase Checking" },
  { id: "t7",  date: "2026-03-31", description: "Spotify Premium",               category: "Entertainment",  amount: 9.99,   type: "expense", status: "completed", account: "Chase Checking" },
  { id: "t8",  date: "2026-03-31", description: "Gym Membership",                category: "Health",         amount: 49,     type: "expense", status: "completed", account: "Chase Checking" },
  { id: "t9",  date: "2026-03-30", description: "Amazon Purchase",               category: "Shopping",       amount: 87.43,  type: "expense", status: "pending",   account: "Amex Gold" },
  { id: "t10", date: "2026-03-30", description: "Coffee Bean & Tea Leaf",        category: "Dining",         amount: 12.80,  type: "expense", status: "completed", account: "Amex Gold" },
  { id: "t11", date: "2026-03-29", description: "Investment Dividend",           category: "Income",         amount: 215.40, type: "income",  status: "completed", account: "Fidelity Brokerage" },
  { id: "t12", date: "2026-03-29", description: "AT&T Phone Bill",               category: "Utilities",      amount: 85,     type: "expense", status: "completed", account: "Chase Checking" },
  { id: "t13", date: "2026-03-28", description: "Chipotle",                      category: "Dining",         amount: 18.65,  type: "expense", status: "completed", account: "Amex Gold" },
  { id: "t14", date: "2026-03-27", description: "Transfer from Savings",         category: "Transfer",       amount: 500,    type: "income",  status: "completed", account: "Chase Checking" },
  { id: "t15", date: "2026-03-26", description: "Electric Bill",                 category: "Utilities",      amount: 92.15,  type: "expense", status: "completed", account: "Chase Checking" },
  { id: "t16", date: "2026-03-25", description: "Best Buy",                      category: "Shopping",       amount: 329.99, type: "expense", status: "failed",    account: "Amex Gold" },
  { id: "t17", date: "2026-03-24", description: "Insurance Premium",             category: "Insurance",      amount: 210,    type: "expense", status: "completed", account: "Chase Checking" },
  { id: "t18", date: "2026-03-23", description: "Freelance Payment - Beta LLC",  category: "Income",         amount: 800,    type: "income",  status: "completed", account: "Chase Checking" },
];

export const budgetCategories = [
  { id: "b1", name: "Housing",        budgeted: 2000, spent: 1850, color: "#0ea5e9" },
  { id: "b2", name: "Groceries",      budgeted: 400,  spent: 312,  color: "#22c55e" },
  { id: "b3", name: "Dining",         budgeted: 250,  spent: 287,  color: "#f59e0b" },
  { id: "b4", name: "Transportation", budgeted: 200,  spent: 142,  color: "#a855f7" },
  { id: "b5", name: "Entertainment",  budgeted: 100,  spent: 78,   color: "#ec4899" },
  { id: "b6", name: "Health",         budgeted: 150,  spent: 149,  color: "#14b8a6" },
  { id: "b7", name: "Shopping",       budgeted: 300,  spent: 418,  color: "#f43f5e" },
  { id: "b8", name: "Utilities",      budgeted: 200,  spent: 177,  color: "#64748b" },
];

export const portfolio = [
  { ticker: "AAPL",  name: "Apple Inc.",           shares: 25, price: 198.45, change: 3.20,  changePercent: 1.64,  value: 4961.25  },
  { ticker: "MSFT",  name: "Microsoft Corp.",       shares: 15, price: 412.30, change: -2.15, changePercent: -0.52, value: 6184.50  },
  { ticker: "NVDA",  name: "NVIDIA Corp.",          shares: 8,  price: 875.20, change: 22.40, changePercent: 2.63,  value: 7001.60  },
  { ticker: "GOOGL", name: "Alphabet Inc.",         shares: 10, price: 178.90, change: 1.45,  changePercent: 0.82,  value: 1789.00  },
  { ticker: "AMZN",  name: "Amazon.com Inc.",       shares: 12, price: 196.70, change: -0.80, changePercent: -0.41, value: 2360.40  },
  { ticker: "VOO",   name: "Vanguard S&P 500 ETF",  shares: 5,  price: 512.15, change: 4.20,  changePercent: 0.83,  value: 2560.75  },
];

export const monthlyData = [
  { month: "Oct", income: 7200, expenses: 5100, savings: 2100 },
  { month: "Nov", income: 7400, expenses: 5600, savings: 1800 },
  { month: "Dec", income: 9200, expenses: 7100, savings: 2100 },
  { month: "Jan", income: 7100, expenses: 4900, savings: 2200 },
  { month: "Feb", income: 7300, expenses: 5200, savings: 2100 },
  { month: "Mar", income: 8015, expenses: 5400, savings: 2615 },
  { month: "Apr", income: 7000, expenses: 2163, savings: 4837 },
];

export const spendingByCategory = [
  { name: "Housing",        amount: 1850, color: "#0ea5e9" },
  { name: "Shopping",       amount: 418,  color: "#f43f5e" },
  { name: "Groceries",      amount: 312,  color: "#22c55e" },
  { name: "Dining",         amount: 287,  color: "#f59e0b" },
  { name: "Utilities",      amount: 177,  color: "#64748b" },
  { name: "Health",         amount: 149,  color: "#14b8a6" },
  { name: "Transportation", amount: 142,  color: "#a855f7" },
  { name: "Insurance",      amount: 210,  color: "#6366f1" },
  { name: "Entertainment",  amount: 78,   color: "#ec4899" },
];

export const accounts = [
  { name: "Chase Checking",     balance: 8241.30,  type: "checking"   },
  { name: "Amex Gold",          balance: -1243.87, type: "credit"     },
  { name: "Chase Savings",      balance: 24500,    type: "savings"    },
  { name: "Fidelity Brokerage", balance: 24857.50, type: "investment" },
];

export const netWorthHistory = [
  { month: "Oct '25", value: 52100    },
  { month: "Nov '25", value: 53900    },
  { month: "Dec '25", value: 56000    },
  { month: "Jan '26", value: 54700    },
  { month: "Feb '26", value: 56800    },
  { month: "Mar '26", value: 58200    },
  { month: "Apr '26", value: 56354.93 },
];
