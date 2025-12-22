const images = ["img/me.jpg", "img/mee.jpg", "img/meee.jpg"];

let currentIndex = 0;
const heroImage = document.getElementById("heroImage");

setInterval(() => {
  currentIndex++;

  if (currentIndex >= images.length) {
    currentIndex = 0;
  }

  heroImage.src = images[currentIndex];
}, 5000); // 5 წამი

const buttons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".cards .card");

function setActiveButton(activeBtn) {
  buttons.forEach((b) => b.classList.remove("active"));
  activeBtn.classList.add("active");
}

function filterProjects(category) {
  cards.forEach((card) => {
    const cardCat = card.getAttribute("data-category");

    if (category === "All" || cardCat === category) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const category = btn.textContent.trim();
    setActiveButton(btn);
    filterProjects(category);
  });
});

const firstBtn = document.querySelector(".filter-btn");
if (firstBtn) {
  setActiveButton(firstBtn);
  filterProjects(firstBtn.textContent.trim());
}

const slides = [
  {
    img: "img/mee.jpg",
    text: "Lorem ipsum dolor sit amet consectetur. In enim cursus odio accumsan. Id leo urna velit neque mattis id tellus arcu condimentum.",
    name: "Luka Kldiashvili",
    role: "Web Dev",
  },
  {
    img: "img/man1.webp",
    text: "Lorem ipsum dolor sit amet consectetur. Augue dictum dolor elementum convallis dignissim malesuada commodo ultrices.",
    name: "Thomas Jackson",
    role: "UI/UX Designer",
  },
  {
    img: "img/man2.webp",
    text: "Lorem ipsum dolor sit amet consectetur. Tristique amet sed massa nibh lectus netus in.",
    name: "Smith Johnson",
    role: "Frontend Developer",
  },
  {
    img: "img/man3.webp",
    text: "Lorem ipsum dolor sit amet consectetur. Aliquet donec morbi convallis pretium. Turpis tempus pharetra.",
    name: "Gela Barkalaia",
    role: "Graphic Designer",
  },
];

const photoEl = document.querySelector(".testimonial-photo img");
const textEl = document.querySelector(".testimonial-text");
const nameEl = document.querySelector(".testimonial-name");
const roleEl = document.querySelector(".testimonial-role");
const dots = document.querySelectorAll(".testimonial-dots span");

let current = 0;

function renderSlide(index) {
  const s = slides[index];

  photoEl.src = s.img;
  nameEl.textContent = s.name;
  roleEl.textContent = s.role;

  textEl.innerHTML = `<span class="quote">“</span>${s.text}<span class="quote">”</span>`;

  dots.forEach((d) => d.classList.remove("active"));
  dots[index].classList.add("active");

  current = index;
}

dots.forEach((dot, index) => {
  dot.addEventListener("click", function () {
    renderSlide(index);
  });
});

renderSlide(0);

const form = document.getElementById("contactForm");

const modal = document.getElementById("modal");
const modalText = document.getElementById("modalText");
const modalClose = document.getElementById("modalClose");

function openModal(text) {
  modalText.textContent = text;
  modal.classList.add("show");
}

function closeModal() {
  modal.classList.remove("show");
}

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

async function sendToMainAPI(data) {
  const res = await fetch("https://borjomi.loremipsum.ge/api/send-message", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Main API response not ok");

  const json = await res.json();

  if (json && json.status === 1) return true;

  throw new Error("Main API status not 1");
}

async function sendToFallbackAPI(data) {
  const payload = {
    title: data.name,
    body: data.message,
    userId: 1,
  };

  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Fallback API response not ok");

  return true;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(form);

  const data = {
    name: formData.get("name").trim(),
    email: formData.get("email").trim(),
    website: formData.get("website").trim(),
    message: formData.get("message").trim(),
  };

  if (!data.name || !data.email || !data.website || !data.message) {
    openModal("Please fill all fields.");
    return;
  }

  try {
    await sendToMainAPI(data);

    openModal(
      "Thank you for getting in touch! We appreciate you contacting us."
    );
    form.reset();
  } catch (err) {
    try {
      await sendToFallbackAPI(data);

      openModal(
        "Thank you for getting in touch! We appreciate you contacting us."
      );
      form.reset();
    } catch (err2) {
      openModal("Something went wrong. Please try again.");
    }
  }
  const menuBtn = document.getElementById("menuBtn");
  const navMenu = document.getElementById("navMenu");

  if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", () => {
      navMenu.classList.toggle("open");
    });
  }
});
