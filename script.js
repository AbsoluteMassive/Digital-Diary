// Storing references to the input fields in variables
const titleInput = document.getElementById("title");
const textAreaInput = document.getElementById("textarea");
const form = document.getElementById("form");

// reading from local storage without stopping the script if the browser blocks it
function readStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

//"let" to allow reassignment for the array
let articles = [];
//including previous entries in the array
const entries = readStorage("entries");
// conditional to check if there are previous entries
if (entries) {
  articles = JSON.parse(entries);
}
// shows a message on the field if it only contains spaces
function hasText(input) {
  if (input.value.trim() === "") {
    input.setCustomValidity("Please write something other than spaces.");
    input.reportValidity();
    return false;
  }
  return true;
}
//function to create and push the object into the array using submit event
function saveEntry(event) {
  // stops the browser from reloading and putting the entry in the URL
  event.preventDefault();
  if (!hasText(titleInput) || !hasText(textAreaInput)) {
    return;
  }
  const formData = {
    title: titleInput.value.trim(),
    textarea: textAreaInput.value.trim(),
  };
  articles.push(formData); // push to array
  localStorage.setItem("entries", JSON.stringify(articles)); // saving it to local storage using JSON
  location.href = "vault.html";
}
// checking if the page contains the form
if (form) {
  form.addEventListener("submit", saveEntry);
  // clearing the message once the user starts typing again
  [titleInput, textAreaInput].forEach((input) => {
    input.addEventListener("input", () => input.setCustomValidity(""));
  });
}

const homeContainer = document.querySelector(".entriesM");
function recentEntries() {
  const recentArticles = articles.slice(-5).reverse();
  let div;
  // for loop to loo through the array
  for (let i = 0; i < recentArticles.length; i++) {
    if (i % 2 === 0) {
      div = document.createElement("div");
      if ((i / 2) % 2 === 0) {
        div.classList.add("entries-first-container");
      } else {
        div.classList.add("entries-second-container");
      }
      homeContainer.appendChild(div);
    }
    //creating and then appending the elements
    const title = recentArticles[i].title;
    const paragraph = recentArticles[i].textarea;
    const article = document.createElement("article");
    const h2 = document.createElement("h2");
    h2.textContent = title;
    const p = document.createElement("p");
    p.textContent = paragraph;
    article.appendChild(h2);
    article.appendChild(p);
    div.appendChild(article);
  }
}
// checking if the page has the container for the articles
if (homeContainer) {
  recentEntries();
}
// displaying the entries to the vault
const vaultContainer = document.querySelector(".entries-container");
function allArticles() {
  const allArticles = articles.reverse();
  for (let i = 0; i < allArticles.length; i++) {
    const title = allArticles[i].title;
    const paragraph = allArticles[i].textarea;
    const article = document.createElement("article");
    const h2 = document.createElement("h2");
    h2.textContent = title;
    const p = document.createElement("p");
    p.textContent = paragraph;
    article.appendChild(h2);
    article.appendChild(p);
    vaultContainer.appendChild(article);
  }
}
if (vaultContainer) {
  allArticles();
}

// toggle button for small screen to display an additional div under the nav
const toggleBtn = document.querySelector(".nav-toggle");
const allContainer = document.querySelector(".all-container");
const icon = document.querySelector(".fa-bars");
function toggleFunction() {
  allContainer.classList.toggle("toggle");
  //icon toggle
  if (icon.classList.contains("fa-bars")) {
    icon.classList.replace("fa-bars", "fa-x");
  } else {
    icon.classList.replace("fa-x", "fa-bars");
  }
}

toggleBtn.addEventListener("click", toggleFunction);

// clear entries function attached to buttons
function clearEntries() {
  const confirmPopUp = confirm("Are you sure?");
  if (confirmPopUp) {
    localStorage.removeItem("entries");
    location.reload();
  }
}
const clearBtn = document.getElementById("clear-btn");
const clearBtn2 = document.getElementById("clear-btn2");
if (clearBtn) {
  clearBtn.addEventListener("click", clearEntries);
}
if (clearBtn2) {
  clearBtn2.addEventListener("click", clearEntries);
}
/*clearBtn.addEventListener("click", () => {
  const confirmPopUp = confirm("Are you sure?");
  if (confirmPopUp) {
    localStorage.removeItem("entries");
    location.reload();
  }
}); */
// form clear
const discard = document.getElementById("discard");
if (discard) {
  discard.addEventListener("click", () => {
    form.reset();
  });
}
//toggle for dark mode
const btn = document.querySelector("button#dark-mode");
const btn2 = document.getElementById("dark-mode2");
// adds or removes dark mode and updates the text on both buttons
function applyTheme(isDark) {
  document.body.classList.toggle("dark-mode", isDark);
  const label = isDark
    ? '<i class="fa-solid fa-sun"></i> Light Mode'
    : '<i class="fa-regular fa-moon"></i> Dark Mode';
  [btn, btn2].forEach((button) => {
    if (button) {
      button.innerHTML = label;
    }
  });
}

function changeTheme() {
  const isDark = !document.body.classList.contains("dark-mode");
  applyTheme(isDark);
  try {
    localStorage.setItem("themeChoice", isDark);
  } catch {
    // the theme still changes, it just won't be remembered
  }
}

// using the saved theme when the page loads
applyTheme(readStorage("themeChoice") === "true");

// the Back button can show an old copy of the page, so apply the saved theme again
window.addEventListener("pageshow", (event) => {
  const savedTheme = readStorage("themeChoice");
  if (event.persisted && savedTheme !== null) {
    applyTheme(savedTheme === "true");
  }
});

if (btn) {
  btn.addEventListener("click", changeTheme);
}
if (btn2) {
  btn2.addEventListener("click", changeTheme);
}
