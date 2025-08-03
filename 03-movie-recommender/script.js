// Starter data
const movies = [
  { title: "Inception", genre: "Sci-Fi", rating: 8.8 },
  { title: "Frozen", genre: "Animation", rating: 7.5 },
  { title: "The Godfather", genre: "Crime", rating: 9.2 },
  { title: "Interstellar", genre: "Sci-Fi", rating: 8.6 }
];

// Start coding here...

// 1. Filter movies with rating ≥ 8
const filteredMovies = movies.filter(movie => movie.rating >= 8);
const filteredList = document.getElementById('filtered-movies');
filteredMovies.forEach(movie => {
  const li = document.createElement('li');
  li.textContent = movie.title;
  filteredList.appendChild(li);
});

// 2. Create movie descriptions
const descriptionList = document.getElementById('movie-descriptions');
movies.forEach(movie => {
  const li = document.createElement('li');
  li.textContent = `${movie.title} (${movie.genre}) - ${movie.rating} ⭐`;
  descriptionList.appendChild(li);
});

// 3. Recommend function
function recommend(movie, minRating = 8) {
  return movie.rating >= minRating;
}

const checkList = document.getElementById('recommendation-check');
movies.forEach(movie => {
  const li = document.createElement('li');
  const status = recommend(movie) ? "Recommended ✅" : "Not Recommended ❌";
  li.textContent = `${movie.title}: ${status}`;
  checkList.appendChild(li);
});
