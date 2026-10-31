// ================= API CONFIG =================

const TOKEN =
  "z0WjD6u4koA8AJcCey750XpKUyo22gYX6TfQxKNmimnQhtxFj4MvBh5yW8Y6m9Ya";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_URL = "https://image.tmdb.org/t/p/w500";

const slider = document.getElementById("movieSlider");
const loader = document.getElementById("loader");

// ================= LOADER =================

function showLoader(show) {
  loader.style.display = show ? "block" : "none";
}

// ================= FETCH MOVIES =================

async function fetchMovies() {
  try {
    showLoader(true);

    const res = await fetch(
      `${BASE_URL}/trending/movie/week?api_key=${TOKEN }`
    );

    const data = await res.json();

    displayMovies(data.results);

    showLoader(false);
  } catch (error) {
    console.error("Error fetching movies:", error);
    showLoader(false);
  }
}

fetchMovies();

// ================= DISPLAY MOVIES =================

function displayMovies(movies) {
  slider.innerHTML = "";

  movies.forEach((movie) => {
    if (!movie.poster_path) return;

    const card = document.createElement("div");
    card.classList.add("movie-card");

    card.innerHTML = `
      <div class="movie-image">
        <img src="${IMG_URL + movie.poster_path}">
        <div class="rating">⭐ ${movie.vote_average.toFixed(1)}</div>
      </div>
      <h3>${movie.title}</h3>
      <button class="fav-btn">🤍</button>
    `;

    const favBtn = card.querySelector(".fav-btn");

    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    // Check already favorite
    if (favorites.some((fav) => fav.id === movie.id)) {
      favBtn.textContent = "❤️";
    }

    // Toggle favorite
    favBtn.addEventListener("click", (e) => {
      e.stopPropagation();

      let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

      const index = favorites.findIndex((fav) => fav.id === movie.id);

      if (index === -1) {
        favorites.push(movie);
        favBtn.textContent = "❤️";
      } else {
        favorites.splice(index, 1);
        favBtn.textContent = "🤍";
      }

      localStorage.setItem("favorites", JSON.stringify(favorites));
      updateFavCount();
    });

    // Modal open
    card.addEventListener("click", () => {
      document.getElementById("movieModal").style.display = "flex";
      document.getElementById("modalImg").src =
        IMG_URL + movie.poster_path;
      document.getElementById("modalTitle").innerText =
        movie.title;
    });

    slider.appendChild(card);
  });

  updateFavCount();
}

// ================= FAVORITE COUNT =================

function updateFavCount() {
  const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  document.getElementById("favCount").innerText =
    `(${favorites.length})`;
}

// ================= SLIDER BUTTONS =================

document.querySelector(".right").onclick = () => {
  slider.scrollLeft += 300;
};

document.querySelector(".left").onclick = () => {
  slider.scrollLeft -= 300;
};

// ================= AUTO SLIDE =================

setInterval(() => {
  slider.scrollLeft += 220;

  if (slider.scrollLeft >= slider.scrollWidth - slider.clientWidth) {
    slider.scrollLeft = 0;
  }
}, 3000);

// ================= CLOSE MODAL =================

document.querySelector(".close").onclick = () => {
  document.getElementById("movieModal").style.display = "none";
};

// ================= DARK MODE =================

document.getElementById("themeToggle").onclick = () => {
  document.body.classList.toggle("light");
};

// ================= SEARCH FILTER =================

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();

  const cards = document.querySelectorAll(".movie-card");

  cards.forEach((card) => {
    const title = card.querySelector("h3").innerText.toLowerCase();

    if (title.includes(value)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});