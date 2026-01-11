const express = require('express');
const multer = require('multer');
const csv = require('csv-parse');
const XLSX = require('xlsx');
const Anthropic = require('@anthropic-ai/sdk');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Configure multer for file uploads
const upload = multer({
  dest: 'uploads/',
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY
});

// Store uploaded data in memory (in production, use a database)
const dataStore = new Map();

// Parse CSV file
function parseCSV(filePath) {
  return new Promise((resolve, reject) => {
    const results = [];
    const fileContent = fs.readFileSync(filePath, 'utf-8');

    csv.parse(fileContent, {
      columns: true,
      skip_empty_lines: true
    }, (err, records) => {
      if (err) reject(err);
      else resolve(records);
    });
  });
}

// Parse Excel file
function parseExcel(filePath) {
  const workbook = XLSX.readFile(filePath);
  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];
  return XLSX.utils.sheet_to_json(sheet);
}

// Upload endpoint
app.post('/api/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const filePath = req.file.path;
    const fileExt = path.extname(req.file.originalname).toLowerCase();

    let data;

    if (fileExt === '.csv') {
      data = await parseCSV(filePath);
    } else if (fileExt === '.xlsx' || fileExt === '.xls') {
      data = parseExcel(filePath);
    } else {
      fs.unlinkSync(filePath);
      return res.status(400).json({ error: 'Unsupported file format. Please upload CSV or Excel files.' });
    }

    // Clean up uploaded file
    fs.unlinkSync(filePath);

    // Generate a session ID
    const sessionId = Date.now().toString();
    dataStore.set(sessionId, data);

    res.json({
      success: true,
      sessionId,
      rowCount: data.length,
      columns: data.length > 0 ? Object.keys(data[0]) : [],
      preview: data.slice(0, 5)
    });

  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: 'Failed to process file: ' + error.message });
  }
});

// Chat endpoint - sends data to Claude and gets chart suggestions
app.post('/api/chat', async (req, res) => {
  try {
    const { sessionId, prompt } = req.body;

    if (!sessionId || !dataStore.has(sessionId)) {
      return res.status(400).json({ error: 'Invalid session ID' });
    }

    const data = dataStore.get(sessionId);

    // Prepare data summary for Claude
    const dataSummary = {
      rowCount: data.length,
      columns: Object.keys(data[0]),
      sampleData: data.slice(0, 10)
    };

    // Create the message for Claude
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-5-20250929',
      max_tokens: 4096,
      messages: [{
        role: 'user',
        content: `You are a data visualization expert. I have a dataset with the following structure:

Columns: ${dataSummary.columns.join(', ')}
Row count: ${dataSummary.rowCount}

Sample data (first 10 rows):
${JSON.stringify(dataSummary.sampleData, null, 2)}

User request: ${prompt}

Based on this data and the user's request, provide a JSON response with chart configurations. Return ONLY valid JSON in this exact format:
{
  "explanation": "Brief explanation of what you're visualizing and why",
  "charts": [
    {
      "type": "bar|line|pie|doughnut|scatter",
      "title": "Chart title",
      "xAxis": "column name for x-axis",
      "yAxis": "column name for y-axis",
      "aggregation": "sum|count|average|none",
      "description": "What this chart shows"
    }
  ]
}

Rules:
- Use only columns that exist in the data
- Choose appropriate chart types for the data
- For categorical data with numerical values, use bar or pie charts
- For time series, use line charts
- Limit to 3 charts maximum
- Return ONLY the JSON object, no other text`
      }]
    });

    const responseText = message.content[0].text;

    // Parse Claude's response
    let chartConfig;
    try {
      chartConfig = JSON.parse(responseText);
    } catch (parseError) {
      // Try to extract JSON from the response if Claude added extra text
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        chartConfig = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('Could not parse chart configuration from Claude response');
      }
    }

    // Process the data according to chart specifications
    const processedCharts = chartConfig.charts.map(chart => {
      return {
        ...chart,
        data: processChartData(data, chart)
      };
    });

    res.json({
      explanation: chartConfig.explanation,
      charts: processedCharts
    });

  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: 'Failed to process request: ' + error.message });
  }
});

// Process data for charts
function processChartData(data, chartSpec) {
  const { type, xAxis, yAxis, aggregation } = chartSpec;

  if (type === 'pie' || type === 'doughnut') {
    // For pie charts, aggregate by category
    const aggregated = {};
    data.forEach(row => {
      const category = row[xAxis];
      const value = parseFloat(row[yAxis]) || 0;

      if (aggregation === 'sum' || aggregation === 'none') {
        aggregated[category] = (aggregated[category] || 0) + value;
      } else if (aggregation === 'count') {
        aggregated[category] = (aggregated[category] || 0) + 1;
      } else if (aggregation === 'average') {
        if (!aggregated[category]) {
          aggregated[category] = { sum: 0, count: 0 };
        }
        aggregated[category].sum += value;
        aggregated[category].count += 1;
      }
    });

    if (aggregation === 'average') {
      Object.keys(aggregated).forEach(key => {
        aggregated[key] = aggregated[key].sum / aggregated[key].count;
      });
    }

    return {
      labels: Object.keys(aggregated),
      values: Object.values(aggregated)
    };
  } else {
    // For bar, line, scatter charts
    if (aggregation === 'none') {
      return {
        labels: data.map(row => row[xAxis]),
        values: data.map(row => parseFloat(row[yAxis]) || 0)
      };
    } else {
      // Aggregate data
      const aggregated = {};
      data.forEach(row => {
        const category = row[xAxis];
        const value = parseFloat(row[yAxis]) || 0;

        if (aggregation === 'sum') {
          aggregated[category] = (aggregated[category] || 0) + value;
        } else if (aggregation === 'count') {
          aggregated[category] = (aggregated[category] || 0) + 1;
        } else if (aggregation === 'average') {
          if (!aggregated[category]) {
            aggregated[category] = { sum: 0, count: 0 };
          }
          aggregated[category].sum += value;
          aggregated[category].count += 1;
        }
      });

      if (aggregation === 'average') {
        Object.keys(aggregated).forEach(key => {
          aggregated[key] = aggregated[key].sum / aggregated[key].count;
        });
      }

      return {
        labels: Object.keys(aggregated),
        values: Object.values(aggregated)
      };
    }
  }
}

// Create uploads directory if it doesn't exist
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
