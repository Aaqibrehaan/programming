const accessKey = "jKwUHyaXwaXTZ8RXKjV5w1cUcRzkBRVmLRsj_63Pju8";
const searchForm = document.querySelector("form");
const SearchInput = document.querySelector(".search-input");
const imagesContainer = document.querySelector(".image-container");
const loadMoreBtn = document.querySelector(".loadMoreBtn");

let page = 1;

// function to fetch images using unsplash API
const fetchImages = async (query, pageNo) => {
  try {
    if (pageNo === 1) {
      imagesContainer.innerHTML = "";
    }
    const url = `https://api.unsplash.com/search/photos?query=${query}&per_page=28&page=${pageNo}&client_id=${accessKey}`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.results.length > 0) {
      data.results.forEach((photo) => {
        //creating image Div
        const imageElement = document.createElement("div");
        imageElement.classList.add("imageDiv");
        imageElement.innerHTML = `<img src="${photo.urls.regular}"/>`;

        //creating overlay
        const overlayElement = document.createElement("div");
        overlayElement.classList.add("overlay");

        //creating overlay text
        const overlayText = document.createElement("h3");
        overlayText.innerText = `${photo.alt_description}`;

        overlayElement.appendChild(overlayText);
        imageElement.appendChild(overlayElement);

        imagesContainer.appendChild(imageElement);
      });

      if (data.total_pages === pageNo) {
        loadMoreBtn.style.display = "none";
      } else {
        loadMoreBtn.style.display = "block";
      }
    } else {
      imagesContainer.innerHTML = `<h2>No Image Found.</h2>`;
    }
  } catch (error) {
    imagesContainer.innerHTML = `<h2>Failed to fetch images. Plaese try again later.</h2>`;
  }
};

// adding eventListener to search form
searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const inputText = SearchInput.value.trim();
  if (inputText !== "") {
    page = 1;
    fetchImages(inputText, page);
  } else {
    imagesContainer.innerHTML = `<h2>Please enter a search query.</h2>`;
    if (loadMoreBtn.style.display === "block") {
      loadMoreBtn.style.display = "none";
    }
  }
});

// adding eventListener to load more button to fetch more images
loadMoreBtn.addEventListener("click", () => {
  fetchImages(SearchInput.value.trim(), ++page);
});
