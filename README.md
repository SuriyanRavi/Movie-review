# Movie Review Application

A simple web application that allows users to search for movie information and view details including posters, ratings, genres, and plots.

## Features

- **Movie Search**: Search for movies by title using the OMDb API
- **Movie Poster Display**: View the movie poster image
- **Movie Information**: Display movie details including:
  - Title and Year
  - IMDb Rating
  - Genre
  - Language
  - Plot Synopsis
- **User-Friendly Interface**: Clean, dark-themed UI with easy-to-use search functionality
- **Multiple Input Methods**: Search by clicking the "Find Movie" button or pressing Enter

## Technologies Used

- **HTML5**: Structure and layout
- **CSS3**: Styling and responsive design
- **JavaScript (ES6+)**: Async/await for API calls, DOM manipulation
- **OMDb API**: External movie database API

## Project Structure

```
Js Mini Project/
├── index.html      # Main HTML file with form and display containers
├── script.js       # JavaScript logic for API calls and DOM updates
├── style.css       # CSS styling for the application
└── README.md       # Project documentation
```

## Installation & Setup

1. Clone or download this project
2. No additional dependencies required - just open `index.html` in a web browser
3. The application requires internet access to fetch movie data from the OMDb API

## How to Use

1. Open the application in your web browser
2. Enter a movie name in the search input field
3. Click the "Find Movie" button or press Enter
4. View the movie poster and information displayed below

## API Key

This project uses the OMDb API which requires an API key. The API key is currently embedded in `script.js`. 

**Note**: For production use, consider:
- Storing the API key securely on a backend server
- Using environment variables
- Implementing rate limiting

To get your own API key, visit [OMDb API](http://www.omdbapi.com/)

## Error Handling

The application includes error handling for:
- Empty search input
- Invalid JSON responses
- API errors (movie not found, HTTP errors)
- Network failures

Error messages are displayed to the user in the error container.

## Browser Compatibility

- Works on all modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript to be enabled

## Future Enhancements

- Add multiple search results display
- Implement movie filtering and sorting options
- Add favorites/watchlist feature
- Store search history
- Add movie recommendations based on genre
- Implement dark/light theme toggle

## Notes

- Movie poster images are fetched from the OMDb API
- "N/A" is displayed for missing data fields
- The application uses `cache: "no-store"` to always get fresh data

---

**Created**: 2025  
**Project Type**: JavaScript Mini Project  
**Status**: Active
