const form = document.getElementById("search-form");
const input = document.getElementById("breed-input");
const datalist = document.getElementById("breeds-list");
const loader = document.getElementById("loader");
const card = document.getElementById("cat-card");

const API_KEY =
  "live_UIslX41cAMW2DMj5diTptB5NV0pdBG9mWQuGA9dpgKRZtEeFHvoYcOam0Nmdj3vU";
const BASE_URL = "https://api.thecatapi.com/v1/breeds";
//   'x-api-key'

// fetchBreeds();

// function fetchBreeds() {
//   axios(BASE_URL)
//     .then((res) => {
//       console.log(res);
//     })
//     .catch((error) => {
//       console.log(error);
//     });
// }
