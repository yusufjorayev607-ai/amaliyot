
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


  const header = document.getElementById("header");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("sticky");
    } else {
      header.classList.remove("sticky");
    }
  });
const menuBtn = document.querySelector(`.menu-btn`)
	const navigation = document.querySelector(`.navigation`)
	const navigationItems = document.querySelectorAll(`.nav a`)


	menuBtn.addEventListener(`click`, () => {
		menuBtn.classList.toggle(`active`);
		navigation.classList.toggle(`active`);
	})

	navigationItems.forEach(navItme => {
		navItme.addEventListener(`click`, () => {
			menuBtn.classList.remove(`active`)
			navigation.classList.remove(`active`)
		})
	})
