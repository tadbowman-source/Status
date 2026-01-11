# 📊 AI Chart Generator - Powered by Claude

A web application that lets you upload spreadsheets and generate beautiful, insightful charts using Claude AI. Simply upload your data, describe what you want to visualize, and Claude will analyze your data and create the perfect charts.

## ✨ Features

- **Easy File Upload**: Support for CSV and Excel files (up to 10MB)
- **AI-Powered Analysis**: Claude analyzes your data and suggests the best visualizations
- **Natural Language Prompts**: Ask for charts in plain English (e.g., "Show me sales by region")
- **Multiple Chart Types**: Bar charts, line charts, pie charts, doughnut charts, and scatter plots
- **Data Preview**: See a sample of your uploaded data before creating charts
- **Beautiful UI**: Modern, responsive design with smooth animations
- **Real-time Generation**: Watch as Claude creates your charts instantly

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- An Anthropic API key ([Get one here](https://console.anthropic.com/))

### Installation

1. **Clone or download this repository**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up your environment variables**
   ```bash
   cp .env.example .env
   ```

4. **Edit `.env` and add your Anthropic API key**
   ```
   ANTHROPIC_API_KEY=your_actual_api_key_here
   PORT=3000
   ```

5. **Start the server**
   ```bash
   npm start
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

## 📖 How to Use

1. **Upload Your Spreadsheet**
   - Click "Choose File" and select a CSV or Excel file
   - The app will show a preview of your data

2. **Ask Claude to Create Charts**
   - Type what you want to visualize in natural language
   - Examples:
     - "Show me total sales by region"
     - "Create a line chart of revenue over time"
     - "Compare product categories with a pie chart"
     - "Show the relationship between price and quantity"

3. **View Your Charts**
   - Claude will analyze your data and create appropriate charts
   - Charts are interactive and can be viewed in detail

## 💡 Example Prompts

- "Show me the top 5 products by revenue"
- "Create a trend chart for monthly sales"
- "Compare sales across different regions"
- "What's the distribution of customer age groups?"
- "Show me the correlation between marketing spend and sales"

## 🛠️ Development

Run in development mode with auto-restart:

```bash
npm run dev
```

## 📁 Project Structure

```
Status/
├── public/
│   ├── index.html      # Main HTML file
│   ├── style.css       # Styles
│   └── app.js          # Frontend JavaScript
├── uploads/            # Temporary file storage (auto-created)
├── server.js           # Express backend server
├── package.json        # Dependencies
├── .env                # Environment variables (create this)
└── README.md           # This file
```

## 🔧 API Endpoints

### POST `/api/upload`
Upload a spreadsheet file.

**Request**: multipart/form-data with file
**Response**:
```json
{
  "success": true,
  "sessionId": "1234567890",
  "rowCount": 100,
  "columns": ["Name", "Value", "Date"],
  "preview": [...]
}
```

### POST `/api/chat`
Generate charts based on a prompt.

**Request**:
```json
{
  "sessionId": "1234567890",
  "prompt": "Show me sales by region"
}
```

**Response**:
```json
{
  "explanation": "I've created a bar chart...",
  "charts": [
    {
      "type": "bar",
      "title": "Sales by Region",
      "data": {...},
      "description": "..."
    }
  ]
}
```

## 🎨 Supported Chart Types

- **Bar Chart**: Best for comparing categories
- **Line Chart**: Perfect for trends over time
- **Pie Chart**: Shows proportions of a whole
- **Doughnut Chart**: Similar to pie charts with a hole in the center
- **Scatter Plot**: Displays relationships between two variables

## 🔒 Security Notes

- Files are temporarily stored and deleted after processing
- Data is kept in memory only for the session
- Use environment variables for sensitive configuration
- In production, consider adding authentication and rate limiting

## 🐛 Troubleshooting

**"Failed to process file"**
- Check that your file is a valid CSV or Excel format
- Ensure file size is under 10MB
- Verify that the file has headers in the first row

**"Invalid session ID"**
- Try uploading the file again
- Clear your browser cache

**Charts not appearing**
- Check the browser console for errors
- Ensure your ANTHROPIC_API_KEY is valid
- Try a simpler prompt

## 📝 License

MIT

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues or pull requests.

## 🙏 Acknowledgments

- Powered by [Claude AI](https://www.anthropic.com/)
- Charts rendered with [Chart.js](https://www.chartjs.org/)
- Built with Express.js and vanilla JavaScript
