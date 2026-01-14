# AI Chat Application - Cognizant Technical Assessment

A modern, responsive AI-integrated web application built with React that allows users to interact with OpenAI's GPT models through a clean and intuitive chat interface.

## Features

- ✅ **Prompt Input & Submit**: Clean input area with submit functionality
- ✅ **AI Integration**: Fetches responses from OpenAI API (GPT-3.5-turbo)
- ✅ **Dynamic Display**: Real-time message display with smooth animations
- ✅ **Error Handling**: Comprehensive error handling with user-friendly messages
- ✅ **Loading States**: Visual feedback during API requests
- 🎁 **Chat History**: Saves and displays past prompts/responses (localStorage)
- 🎁 **Clear Button**: Allows users to clear chat history

## Tech Stack

- **React 18.2.0**: Modern React with hooks
- **Express.js**: Backend proxy server to handle API requests
- **CSS3**: Custom styling with gradients and animations
- **OpenAI API**: GPT-3.5-turbo for AI responses

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd cognizant-ryan
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   PORT=3001
   ```
   
   **Important**: 
   - Replace `your_openai_api_key_here` with your actual OpenAI API key
   - The API key is now stored on the backend server (more secure)
   - The backend runs on port 3001 by default

4. **Start the application**
   
   You have two options:
   
   **Option A: Run both servers together (recommended)**
   ```bash
   npm run dev
   ```
   This will start both the backend server (port 3001) and frontend (port 3000) simultaneously.
   
   **Option B: Run servers separately**
   
   Terminal 1 - Start backend server:
   ```bash
   npm run server
   ```
   
   Terminal 2 - Start frontend:
   ```bash
   npm start
   ```

5. **Open your browser**
   
   The app will automatically open at [http://localhost:3000](http://localhost:3000)
   
   **Note**: Make sure the backend server is running on port 3001 for the app to work properly.

## Usage

1. Enter your prompt in the text area at the bottom of the screen
2. Click "Send" or press Enter to submit
3. Wait for the AI response (you'll see a loading indicator)
4. View your conversation history
5. Use "Clear History" button to remove all messages

## API Configuration

The app uses OpenAI's Chat Completions API through a backend proxy server. The configuration can be modified in `server.js`:

- **Model**: Currently set to `gpt-3.5-turbo` (can be changed to `gpt-4` if you have access)
- **Max Tokens**: 500 (adjustable)
- **Temperature**: 0.7 (adjustable for creativity)

**Why a backend proxy?**
- Prevents CORS issues when calling OpenAI API from the browser
- Keeps API keys secure on the server (never exposed to the client)
- Better security and follows best practices

## Error Handling

The application handles various error scenarios:
- Missing or invalid API key
- Network errors
- API rate limits
- Invalid responses
- Empty prompts

All errors are displayed in a user-friendly format within the chat interface.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Building for Production

To create a production build:

```bash
npm run build
```

This creates an optimized build in the `build` folder that can be deployed to any static hosting service.

## Notes

- Chat history is stored in browser localStorage and persists across sessions
- The API key is stored in environment variables on the backend server and should never be committed to version control
- The app is fully responsive and works on mobile devices
- The backend server handles all API requests to avoid CORS issues
- Make sure both servers are running for the app to function properly

## License

This project was created for the Cognizant Frontend Engineer Technical Assessment.

---

**Author**: Ryan Nabozniak  
**Assessment**: Frontend Engineer Technical Assessment  

