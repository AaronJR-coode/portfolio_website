const searchInput = document.getElementById("search");
const suggestionsBox = document.getElementById("suggestions");

let debounceTimer;

function debounce(func, delay) {
  return function (...args) {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => func.apply(this, args), delay);
  };
}

async function fetchSuggestions(query) {
  if (!query) {
    suggestionsBox.style.display = "none";
    return;
  }

  suggestionsBox.innerHTML = '<li class="loading">Loading...</li>';
  suggestionsBox.style.display = "block";

  try {
    const response = await fetch(
      `https://www.thesportsdb.com/api/v1/json/3/searchteams.php?t=${query}`
    );
    const data = await response.json();

    suggestionsBox.innerHTML = "";

    if (!data.teams) {
      suggestionsBox.innerHTML = '<li class="error">No results found</li>';
      return;
    }

    data.teams.slice(0, 5).forEach(team => {
      const li = document.createElement("li");
      li.textContent = team.strTeam;

      li.addEventListener("click", () => {
        searchInput.value = team.strTeam;
        suggestionsBox.style.display = "none";
      });

      suggestionsBox.appendChild(li);
    });

  } catch (error) {
    suggestionsBox.innerHTML = '<li class="error">Error fetching results</li>';
  }
}

const debouncedSearch = debounce(fetchSuggestions, 400);

searchInput.addEventListener("input", (e) => {
  debouncedSearch(e.target.value.trim());
});

document.addEventListener("click", function(e) {
  if (!e.target.closest(".search-container")) {
    suggestionsBox.style.display = "none";
  }
});
