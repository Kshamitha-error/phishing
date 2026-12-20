# phishing

## Project Overview

PhishGuard is a MERN stack-based phishing detection system designed to help users identify suspicious messages, check potentially unsafe website URLs, and find whether their email addresses have appeared in publicly reported data breaches.

The application combines a machine-learning-based message classifier with Google Safe Browsing and XposedOrNot API integrations.

## Features

### 1. Message Phishing Detection
- Analyze SMS and WhatsApp messages.
- Identify suspicious keywords and patterns.
- Generate a risk score.
- Display the classification result and detected indicators.

### 2. Website URL Safety Check
- Accept and validate website URLs.
- Check URLs using the Google Safe Browsing API.
- Identify URLs reported for known security threats.
- Display the threat-check result and indicators.

### 3. Email Breach Lookup
- Accept and validate email addresses.
- Check publicly reported breach information using the XposedOrNot API.
- Display available breach details when a match is found.
- Inform users when no matching breach information is returned.

## Technologies Used

**Frontend**
- React.js
- Vite
- JavaScript
- Axios
- CSS
- Lucide React

**Backend**
- Node.js
- Express.js
- JavaScript

**Database**
- MongoDB
- Mongoose

**Machine Learning**
- Multinomial Naive Bayes classifier
- Tokenization
- Laplace smoothing

**External APIs**
- Google Safe Browsing API
- XposedOrNot API

**Development Tools**
- Visual Studio Code
- Git and GitHub
- MongoDB Compass
- Postman

## System Architecture

The application follows a client-server architecture.

1. The user enters a message, website URL, or email address through the React frontend.
2. Axios sends the request to the Express backend.
3. The backend validates the input.
4. Message scans are processed using the Naive Bayes classifier.
5. URL checks use Google Safe Browsing.
6. Email breach lookups use XposedOrNot.
7. Message and URL scan results are stored in MongoDB.
8. The backend returns the result to the frontend for display.

## Project Structure

```text
phishing/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Scan.js
│   ├── routes/
│   │   ├── breachRoutes.js
│   │   └── scanRoutes.js
│   ├── services/
│   │   ├── classifier.js
│   │   └── classifier.test.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── layout/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .gitignore
│   └── package.json
│
├── .gitignore
├── package.json
└── package-lock.json
```

## Installation and Setup

### Prerequisites

Install the following:

- Node.js and npm
- MongoDB
- MongoDB Compass (optional)
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Kshamitha-error/phishing.git
cd phishing
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder using `.env.example` as a reference.

Configure the following variables:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/phishing_detection
CLIENT_URL=http://localhost:5173
GOOGLE_SAFE_BROWSING_API_KEY=your_google_api_key_here
```

Add your own Google Safe Browsing API key. Never publish your actual API key.

Start the backend:

```bash
npm start
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the application at:

http://localhost:5173

## Testing

Backend classifier tests can be executed using:

```bash
cd backend
npm test
```

The classifier test suite currently contains nine tests, all of which passed during development.

The application was also manually tested for:
- Normal and suspicious messages.
- Website URL checks.
- Valid and invalid email inputs.
- API responses and error handling.
- MongoDB scan storage.

## Limitations

- The message classifier is an educational Naive Bayes implementation and is not a production-grade phishing detection model.
- A URL not reported by Google Safe Browsing is not guaranteed to be safe.
- Email breach lookup depends on the information available through XposedOrNot.
- The application does not guarantee detection of every phishing attempt.

## AI-Assisted Development

AI tools were used as development assistants throughout the PhishGuard project. Code0 and ChatGPT were used for different development tasks.
### Code0 VS Code Extension

Code0 was used during development to understand the project structure, review implementation logic and identify potential improvements.

**Activity 1: Project Structure Analysis**
- Asked Code0 to inspect the project files and understand the frontend, backend, database model and API routes.
- Reviewed the files and its explanation to understand how the application components interact.
- Outcome: Gained a clearer understanding of the application architecture.

**Activity 2: Classifier Review**
- Used Code0 to inspect the message classification module.
- Reviewed its suggestions concerning classification logic and test coverage.
- Outcome: Identified potential improvements to the educational Naive Bayes classifier.

**Activity 3: API Validation and Error Handling Review**
- Asked Code0 to inspect the Express API routes without modifying files.
- It identified potential issues involving request validation, malformed input, database errors, external API responses and HTTP status codes.
- Reviewed the findings against the existing implementation.
- Outcome: Created a list of areas for further validation and error-handling improvements.

**Activity 4: Backend Test Coverage Review**
- Asked Code0 to inspect the existing backend tests and identify missing test cases.
- It identified that classifier tests existed, but API routes, database operations and external API failures had no automated tests.
- It recommended additional tests for malformed requests, invalid URLs, database errors, provider failures and unseen classifier examples.
- Outcome: Identified testing gaps and priorities for improving backend reliability.

### Independent Verification

Code0 suggestions were treated as recommendations rather than automatically accepted changes. The implementation was reviewed and tested independently before changes were incorporated.

### ChatGPT Assistance

ChatGPT was also used during development for:
- Planning the application architecture and features.
- Understanding and implementing React frontend components.
- Developing Express backend APIs and MongoDB integration.
- Debugging deployment and API errors.
- Reviewing validation, error handling and test cases.
- Preparing project documentation.

### Independent Verification

Development suggestions were reviewed before being used. Application workflows, API responses, database connectivity, backend tests and frontend production builds were independently checked.

AI tools were used as development assistance, while implementation decisions and verification were carried out by the developer.

## Live Demo

**Live Application:** [PhishGuard](https://phishing-bjgl3wmn7-kshamitha-errors-projects.vercel.app/)



## Screenshots

### Project Interface

![Screenshot 1](screenshots/screenshot1.png)

![Screenshot 2](screenshots/screenshot2.png)

### Message Scanning

![Screenshot 3](screenshots/screenshot3.png)

![Screenshot 4](screenshots/screenshot4.png)

### URL Checking

![Screenshot 5](screenshots/screenshot5.png)

![Screenshot 6](screenshots/screenshot6.png)

### Email Breach Checking

![Screenshot 7](screenshots/screenshot7.png)

![Screenshot 8](screenshots/screenshot8.png)

### Additional Project Screenshots

![Screenshot 9](screenshots/screenshot9.png)

## Project Demo

Watch the complete demonstration of PhishGuard:

[Watch PhishGuard Demo](https://drive.google.com/file/d/1Vodb_M9D4HxF_9Un7pcmiAfJDSrigRXC/view?usp=sharing)

**GitHub Repository:** [PhishGuard GitHub](https://github.com/Kshamitha-error/phishing)

PhishGuard is deployed using Vercel (frontend), Render (backend), and MongoDB Atlas (database).

## Author

**Kshamitha**

GitHub: https://github.com/Kshamitha-error
