# Netflix Clone — React, Firebase, TMDB API

This project is a Netflix-style web application built using React, Firebase Authentication, and TMDB API. It includes a Login page, Home page with dynamic movie sections, and a Player page for streaming selected content. The application focuses on clean UI, responsive layout, and real-time content fetching.

---

## Features

### Login Page
- Built with Firebase email/password authentication  
- Input validation and error handling  
- Redirects authenticated users to the Home page  
- Prevents access to Home/Player pages without authentication  

### Home Page
- Netflix-inspired layout with hero banner and content rows  
- Movie data fetched dynamically using the TMDB API  
- Category-based sections such as Trending, Popular, and Top Rated  
- Responsive design compatible with desktop, tablet, and mobile  
- Navbar with profile dropdown and smooth scroll behavior  

### Player Page
- Plays selected movie using TMDB-provided video sources (or custom player)  
- Displays title and movie information  
- Clean and minimal player layout  
- Includes option to navigate back to the Home page  
- Dynamic loading based on selected movie ID  

### Movie Data Integration
- TMDB API used for fetching:
  - Movie details  
  - Banners  
  - Thumbnails  
  - Categories and genres  
- API responses mapped to UI sections for a real Netflix feel  

### Authentication
- Firebase Authentication for login and session management  
- Protected routes using React Router  
- Auto-redirect for logged-in and logged-out users  

---

## Tech Stack

### Frontend
- React.js  
- React Router  
- CSS  

### Backend / Services
- Firebase Authentication  
- TMDB API  

### Tools
- Git & GitHub  
- VS Code  

---

# Output

## Home page

<img width="1907" height="959" alt="Screenshot 2025-11-17 001204" src="https://github.com/user-attachments/assets/1d1349a9-8f56-4a6e-9488-316a8300711f" />
<img width="1911" height="911" alt="Screenshot 2025-11-17 001224" src="https://github.com/user-attachments/assets/d8b2bd57-428c-4854-8fe2-a8f2eba3d335" />


## Login page

<img width="1919" height="909" alt="Screenshot 2025-11-17 001508" src="https://github.com/user-attachments/assets/ffb0d7f4-bb7d-4748-8ee0-fe5cdaa8a80d" />


## player page
<img width="1916" height="904" alt="Screenshot 2025-11-17 001543" src="https://github.com/user-attachments/assets/53b65a81-2cb6-4ced-8043-31847fbded92" />



