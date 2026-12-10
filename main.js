const searchInput = document.querySelector("input[type=search]");

searchInput.addEventListener("search", (e) => {
  console.log("Query:", e.target.value);

  if (e.target.value === "ad") {
    alert("ad");
  }
});