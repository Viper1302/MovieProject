const searchBtn = document.getElementById("searchBtn");
const searchText = document.getElementById("searchInput");
const movieResults = document.getElementById("movieResults");
const favorites = document.getElementById("favorites");
const arrFav = [];

async function fetchData(query) {
  try {
    const response = await fetch(
      `https://www.omdbapi.com/?i=tt3896198&apikey=4ab07e9d&s=${query}`
    );

    if (!response.ok) {
      throw new Error("Response is not ok");
    }

    const data = await response.json();

    if (data.Response === "True") {
      displayMovies(data.Search);
    } else {
      console.log("Movie not found");
      movieResults.innerHTML = `<p>Movie Not Found for: ${query}</p>`;
    }
  } 
  catch (error) {
    console.log("Error: ", error);
  }
}

searchBtn.addEventListener("click", () => {
  const query = searchText.value.trim();
  if (query) {
    fetchData(query);
  }
});

function displayMovies(movies) {
  movieResults.innerHTML = ""; // Clear previous results

  movies.forEach((movie) => {
    const movieCard = document.createElement("div");
    movieCard.classList = "movie-card";

    movieCard.innerHTML = `
      <img src="${movie.Poster}" alt="${movie.Title}">
      <h3>${movie.Title}</h3>
      <p>${movie.Year}</p>
    `;

    const favButton = document.createElement("button");
    favButton.textContent = "Add to favourites";
    favButton.addEventListener("click", () => {
      if (!arrFav.includes(movie)) {
        arrFav.push(movie);
        console.log("Favourites:", arrFav);
        localStorage.setItem("favorites", JSON.stringify(arrFav));
        displayFavMovies(arrFav); 
      } else {
        console.log(`${movie.Title} is already in favourites.`);
      }
    });

    movieCard.appendChild(favButton);
    movieResults.appendChild(movieCard);
  });
}

//favourites

function displayFavMovies(arrFavs) {
  favorites.innerHTML="";

  arrFavs.forEach((favMovie,index) => {
    const movieCard = document.createElement("div");
    movieCard.classList = "movie-card";
    movieCard.innerHTML = `
      <img src="${favMovie.Poster}" alt="${favMovie.Title}">
      <h3>${favMovie.Title}</h3>
      <p>${favMovie.Year}</p>
    `;
    const removeFavButton = document.createElement("button");
    removeFavButton.textContent = "Remove from favourites";
    removeFavButton.addEventListener("click", () => {
      arrFav.splice(index, 1);
      localStorage.setItem("favorites", JSON.stringify(arrFav));
      displayFavMovies(arrFav);
    });
    movieCard.appendChild(removeFavButton);
    favorites.appendChild(movieCard);
 } );
}

// On page load
window.addEventListener("DOMContentLoaded", () => {
  const storedFavs = localStorage.getItem("favorites");
  if (storedFavs) {
    const parsedFavs = JSON.parse(storedFavs);
    arrFav.push(...parsedFavs); // Fill your existing array
    displayFavMovies(arrFav);
  }
});

