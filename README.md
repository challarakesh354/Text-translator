# Text Translator

A simple **Text Translator web application** built using **React.js, Node.js, Express.js, and MyMemory Translation API**.

## Features

* Translate text from one language to another
* Simple and user-friendly interface
* React.js frontend
* Node.js + Express.js backend
* Uses MyMemory Translation API

## Tech Stack

* **Frontend:** React.js, Axios
* **Backend:** Node.js, Express.js
* **Translation API:** MyMemory

## Project Structure

```text
Text-translator/
├── frontend/
└── backend/
```

## How to Run

### Backend

```bash
cd backend
npm install
npm start
```

Backend runs on:

```text
http://localhost:5000
```

### Frontend

Open another terminal:

```bash
cd frontend
npm install
npm start
```

Frontend runs on:

```text
http://localhost:3000
```

## API

### Translate Text

**POST**

```text
/api/translate
```

Request:

```json
{
  "text": "Hello",
  "fromLang": "en",
  "toLang": "fr"
}
```

Response:

```json
{
  "translatedText": "Bonjour"
}
```

## Author

**Rakesh Challa**

