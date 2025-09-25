# SpiceCraft - Indian Recipe Generator

A web application that generates authentic Indian recipes based on ingredients you have available, powered by the Gemini AI API.

## Features

- Enter ingredients you have available
- Choose from different Indian cuisine types
- Generate authentic recipes with detailed instructions
- Save favorite recipes
- Create grocery lists from recipes

## Tech Stack

- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Node.js with Express.js
- **API Integration**: Google Gemini API for AI-generated recipes

## Setup Instructions

1. Clone this repository
2. Install dependencies
   ```
   npm install
   ```
3. Set up your Gemini API key in `backend/server.js`
4. Start the server
   ```
   node backend/server.js
   ```
5. Open your browser and navigate to `http://localhost:5000`

## API Key Setup

You need to obtain an API key from Google's Gemini API. Once you have it, replace the placeholder in `backend/server.js`:

```javascript
const GEMINI_API_KEY = "YOUR_API_KEY_HERE";
```

## Project Structure

- `frontend/` - Contains all frontend HTML, CSS, and JavaScript
- `backend/` - Contains the Express server and API integration
  - `server.js` - Main server file with API routes

## Usage

1. Enter ingredients in the input field
2. Select cuisine type from the dropdown
3. Click "Generate Recipe" to get an AI-generated recipe
4. Save recipes you like or add ingredients to your grocery list

## License

MIT

## Acknowledgments

- Google Gemini API for natural language generation
- Recipe inspiration from traditional Indian cuisine