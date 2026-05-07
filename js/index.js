const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = "8e6d398d3d511656ffd175c7db6ff20f";

let movies = [];

let searchValue = "";

async function getPopularMovies() {
  const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
  const data = await response.json();
  return data.results;
}

getPopularMovies().then((data) => {
  movies = data;
  moviesDisplay();
});

function moviesDisplay() {
  const content = document.getElementById("gridBody");
  content.innerHTML = "";

  if (!movies || movies.length === 0) {
    content.innerHTML = `<p class="text-center text-light">No movies found 😔</p>`;
    return;
  }

  let str = "";
  for (let i = 0; i < movies.length; i++) {
    str += `
      <div class="item col-12 col-sm-6 col-md-4 col-lg-3">
        <div class="innerContent card rounded-top-5 bg-black h-100">
          <img class="card-img-top rounded-top-5" 
               src="https://image.tmdb.org/t/p/w500${movies[i].poster_path || ""}" 
               alt="${movies[i].title || "Movie poster"}" />
          <div class="card-body bg-black rounded-bottom-4">
            <h6 class="card-title text-white">${movies[i].title || "No Title"}</h6>
            <p class="card-text text-light">${(movies[i].overview || "").split(" ", 15).join(" ")}...</p>
            <p class="text-light">Release date: ${movies[i].release_date || "N/A"}</p>
            <div class="movie-meta mt-auto">
              <span>⭐ ${movies[i].vote_average || 0}</span>
              <span>🌐 ${movies[i].original_language?.toUpperCase() || "N/A"}</span>
            </div>
          </div>
        </div>
      </div>`;
  }
  content.innerHTML = str;
}

async function searchMovies(query) {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`,
  );
  const data = await response.json();
  return data.results || [];
}

const searchInput = document.getElementById("searchWord");
const searchBtn = document.querySelector(".search-btn");

searchBtn.addEventListener("click", () => {
  searchValue = searchInput.value.trim();

  if (searchValue) {
    searchMovies(searchValue).then((data) => {
      movies = data;
      moviesDisplay();
    });
  } else {
    getPopularMovies().then((data) => {
      movies = data;
      moviesDisplay();
    });
  }
});
