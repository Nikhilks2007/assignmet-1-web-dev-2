document.addEventListener("DOMContentLoaded", () => {

  const form = document.querySelector('.form');
  const eventcards = document.querySelector('.cards');
  const clearBtn = document.querySelector('.clearall');
  const sampleBtn = document.querySelector('.sample');

  const eventTitle = document.getElementById('eventTitle');
  const eventDate = document.getElementById('eventDate');
  const category = document.getElementById('category');
  const description = document.getElementById('description');

  function createCard(title, date, cat, desc) {
    const card = document.createElement('div');
    card.classList.add('card');

    card.innerHTML = `
      <div class="dlt">×</div>
      <h3>${title}</h3>
      <p>📅 ${date}</p>
      <button>${cat}</button>
      <p>${desc}</p>
    `;

    // Delete button
    card.querySelector('.dlt').addEventListener('click', () => {
      card.remove();
    });

    eventcards.appendChild(card);
  }

  // Add Event button
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    createCard(
      eventTitle.value,
      eventDate.value,
      category.value,
      description.value
    );

    form.reset();
  });

  // Clear All button
  clearBtn.addEventListener('click', () => {
    eventcards.innerHTML = "";
  });

  // Sample button
  sampleBtn.addEventListener('click', () => {
    createCard("Tech Meetup", "2026-01-22", "Meetup", "Networking session");
    createCard("Social Night", "2026-02-10", "Social", "Fun evening event");
    createCard("Webinar: JS Deep Dive", "2026-03-01", "Webinar", "Async + Promises");
  });

  // Keyboard demo
  document.addEventListener("keydown", function (event) {
    document.getElementById("keyOutput").textContent =
      "You pressed: " + event.key;
  });

});
