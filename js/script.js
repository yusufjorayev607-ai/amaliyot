
const body = document.body;
const toggle = document.getElementById("themeToggle");

// Sahifa ochilganda
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark");
}

// Bosilganda
toggle.onclick = () => {
  body.classList.toggle("dark");

  // holatni saqlash
  if (body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
};

	//loadere

	const loaderWrapper = document.querySelector(`.loader-wrapper`)

	setTimeout(() => {
		loaderWrapper.style.display = `none`
	}, 1000)