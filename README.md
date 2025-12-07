# Somali-English Translation API

A translation API using Node.js, Express.js, OpenAI, and Prisma that translates text between Somali and English.

## Features

- **Somali to English Translation**: Translate Somali text to English
- **English to Somali Translation**: Translate English text to Somali
- **AI-Powered**: Uses OpenAI GPT for accurate, natural translations
- **Translation History**: All translations are saved to the database

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file with your environment variables:

```env
DATABASE_URL="your-postgresql-connection-string"
OPENAI_API_KEY="your-openai-api-key"
```

3. Generate Prisma client and push schema:

```bash
npm run db:generate
npm run db:push
```

4. Start the server:

```bash
npm run dev
```

## API Endpoints

### Translation

- `POST /api/translate/sotoen` - Translate Somali to English
- `POST /api/translate/entoso` - Translate English to Somali

## Usage Examples

### Translate Somali to English

```json
POST /api/translate/sotoen
{
  "text": "Maanta aad ayaan u faraxsanahay."
}
```

**Response:**

```json
{
  "success": true,
  "message": "Translation successful (Somali ➜ English)",
  "data": {
    "input": "Maanta aad ayaan u faraxsanahay.",
    "from": "so",
    "to": "en",
    "translatedText": "I am very happy today."
  }
}
```

### Translate English to Somali

```json
POST /api/translate/entoso
{
  "text": "The students are working very hard."
}
```

**Response:**

```json
{
  "success": true,
  "message": "Translation successful (English ➜ Somali)",
  "data": {
    "input": "The students are working very hard.",
    "from": "en",
    "to": "so",
    "translatedText": "Ardaydu aad bay ugu dadaalayaan shaqadooda."
  }
}
```

## Database Schema

### Translation Model

- `id` (String, Primary Key)
- `text` (String) - Original text
- `translatedText` (String) - Translated text
- `fromLang` (String) - Source language code ("so" or "en")
- `toLang` (String) - Target language code ("so" or "en")
- `createdAt` (DateTime)

## Project Structure

```
Transilation/
├── server.js              # Main server file
├── package.json           # Project dependencies
├── README.md              # Project documentation
├── lib/
│   └── prisma.js          # Prisma client configuration
├── prisma/
│   └── schema.prisma      # Database schema
├── routes/
│   └── translate.js       # Translation routes
└── services/
    └── translateService.js # Translation logic with OpenAI
```

## Technologies Used

- Node.js
- Express.js
- Prisma (ORM)
- PostgreSQL
- OpenAI API (GPT)
- CORS

## Testing

Use Postman or any HTTP client to test the API endpoints.
