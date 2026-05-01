# Language Detector Backend 🚀

This is the backend service for the Language Detector application. It handles language detection requests, communicates with an external AI service, and stores the history of detections in a database.

## 🛠️ Features
- **Language Detection**: Receives text and returns the detected language name, ISO code, and flag emoji.
- **AI Integration**: Uses an external AI service to accurately identify languages.
- **History Tracking**: Automatically saves every detection request to MongoDB for future reference.
- **Data Mapping**: Converts language codes into human-readable names and flag emojis.

---

## 🚀 Getting Started

### 1. Installation
Install the project dependencies using npm:
```bash
npm install
```

### 2. Environment Variables
Create a `.env` file in the root directory and add the following:
```env
PORT=5000
DB_URL=your_mongodb_connection_string
AI_API_URL=your_external_ai_service_url
```

### 3. Run the Server
To start the server in development mode (with auto-restart):
```bash
npm run dev
```
The server will run at `http://localhost:5000`.

---

## 📡 API Endpoints (For Frontend)

### 1. Detect Language
Identify the language of a given text.

- **URL**: `/detect`
- **Method**: `POST`
- **Body Request**:
```json
{
  "text": "Hello, how are you?"
}
```

- **Success Response**:
```json
{
  "language": "English",
  "code": "en",
  "flag": "🇺🇸"
}
```

- **Error Response (Empty Text)**:
```json
{
  "error": "Text is required"
}
```

---

## 📁 Project Structure
- `index.js`: The entry point of the application.
- `src/modules/language/`: Contains the routes and logic (controller) for language detection.
- `src/utils/`: Utility functions (like mapping codes to flags).
- `DB/`: Database connection and schema models.

## 💻 Tech Stack
- **Node.js & Express**: Backend framework.
- **MongoDB & Mongoose**: Database for storing history.
- **CORS**: Enabled for all origins to allow frontend access.
- **ISO-639-3**: Library used for accurate language data.

---

**Note for Frontend Team:** If you need any additional endpoints (like fetching detection history), please let the backend team know!
