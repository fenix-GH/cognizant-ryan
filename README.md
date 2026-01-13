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
   REACT_APP_OPENAI_API_KEY=your_openai_api_key_here
   ```
   
   **Important**: Replace `your_openai_api_key_here` with your actual OpenAI API key.

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Open your browser**
   
   The app will automatically open at [http://localhost:3000](http://localhost:3000)

## Usage

1. Enter your prompt in the text area at the bottom of the screen
2. Click "Send" or press Enter to submit
3. Wait for the AI response (you'll see a loading indicator)
4. View your conversation history
5. Use "Clear History" button to remove all messages

## Project Structure

```
cognizant-ryan/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js          # App header with clear button
│   │   ├── Header.css
│   │   ├── ChatMessage.js     # Individual message component
│   │   ├── ChatMessage.css
│   │   ├── InputArea.js       # Input form component
│   │   └── InputArea.css
│   ├── App.js                 # Main app component
│   ├── App.css
│   ├── index.js               # Entry point
│   └── index.css
├── .gitignore
├── package.json
└── README.md
```

## API Configuration

The app uses OpenAI's Chat Completions API. The configuration can be modified in `src/App.js`:

- **Model**: Currently set to `gpt-3.5-turbo` (can be changed to `gpt-4` if you have access)
- **Max Tokens**: 500 (adjustable)
- **Temperature**: 0.7 (adjustable for creativity)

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
- The API key is stored in environment variables and should never be committed to version control
- The app is fully responsive and works on mobile devices

## License

This project was created for the Cognizant Frontend Engineer Technical Assessment.

---

**Author**: Ryan Nabozniak  
**Assessment**: Frontend Engineer Technical Assessment  
**Date**: 2024
