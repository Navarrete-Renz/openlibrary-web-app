
# OpenLibrary Web Application

A web application that allows users to search for books using the Open Library API, view book details, and manage a personal collection of favourite books.

## Features

- Book search by author, title, subject, language, and publication year.
- Paginated search results and detailed book information.
- User registration and JWT-based authentication.
- Personal favourites list stored in MongoDB.
- Protected routes for authenticated users.

## Technologies

- **Frontend:** JavaScript, React, Next.js
- **Backend:** Node.js, Express
- **Database:** MongoDB Atlas
- **UI:** Bootstrap, React Bootstrap
- **State Management:** Jotai
- **Data Fetching:** SWR
- **Form Handling:** React Hook Form
- **Authentication:** JSON Web Tokens (JWT)

## Getting Started

Install the dependencies:

```bash
npm install
```

Configure the user API endpoint in `.env.local`:

```env
NEXT_PUBLIC_API_URL=your_user_api_url
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

A running User API and MongoDB connection are required for authentication and favourites functionality.

## Project Background

Developed independently as part of the WEB422 course at Seneca Polytechnic. The project focused on React development, REST API integration, authentication, and persistent user data.

## Known Limitations

User registration is currently unavailable in the deployed version.
