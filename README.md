# URL Shortener Backend

## Description

Built a backend service to generate short URLs from long links and redirect users to the original URL. Implemented RESTful APIs using Node.js and Express, with MongoDB for data storage. Added features like click tracking and input validation.

## Features

- Generate short URLs
- Redirect to original URL
- Click tracking
- Input validation

## Tech Stack

- Node.js
- Express.js
- MongoDB

## API Endpoints

- POST /shorten → Create short URL
- GET /:id → Redirect to original URL

## How to Run

1. Install dependencies:
   npm install

2. Start server:
   node index.js

3. Test API using Postman or browser
