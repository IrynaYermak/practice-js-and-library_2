const API_KEY = "52353296-7e1352dd89e2156c2e1f9fbb2";
const list = document.querySelector(".js-list");

const params = new URLSearchParams({
  key: API_KEY,
  q: "forest",
  category: "backgrounds",
});

fetch(`https://pixabay.com/api/?${params}`)
  .then((data) => {
    if (!data.ok) {
      throw new Error(data.statusText);
    }
    return data.json();
  })
  .then((data) => {
    console.log(data.hits);
    list.insertAdjacentHTML("beforeEnd", createMarkup(data.hits));
  })
  .catch((error) => {
    console.log(error);
  });

function createMarkup(arr) {
  return arr
    .map(
      ({ previewURL, tags, id }) => `
  <li data-id="${id}">
    <img src="${previewURL}" alt="${tags}" width="300px"/>
  </li>`
    )
    .join("");
}
