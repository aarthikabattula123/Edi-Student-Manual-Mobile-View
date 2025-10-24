document.addEventListener("DOMContentLoaded", () => {

  // ===== Profile toggle =====
  // ===== Profile toggle with chart =====
  // ===== Fixed Profile Icon with Chart (No Movement) =====
const profileIcon = document.querySelector('.profile-icon');
const profileDetails = document.querySelector('.profile-details');

profileIcon.addEventListener('click', (e) => {
  e.stopPropagation(); // Prevents unwanted page movement
  profileDetails.classList.toggle('show');

  // Create chart only once
  if (!profileDetails.chartCreated) {
    const ctx = document.getElementById('profileUserChart').getContext('2d');
    new Chart(ctx, {
      type: 'pie',
      data: {
        labels: ['Library Access', 'Practice Zone', 'Digital Resources', 'Life Lessons'],
        datasets: [{
          data: [25, 25, 25, 25],
          backgroundColor: ['#4e79a7', '#f28e2b', '#e15759', '#76b7b2']
        }]
      },
      options: {
        responsive: true,
        animation: false, // 🚫 no movement / animation
        plugins: {
          legend: { position: 'bottom' }
        }
      }
    });
    profileDetails.chartCreated = true;
  }
});

// Hide profile details when clicking outside
document.addEventListener('click', (e) => {
  if (!profileDetails.contains(e.target) && !profileIcon.contains(e.target)) {
    profileDetails.classList.remove('show');
  }
});


  // ===== Slider =====
  let currentIndex = 0;
  const slides = document.querySelector('.slides');
  const dots = document.querySelectorAll('.dot');
  const totalSlides = dots.length;

  function moveToSlide(i) {
    currentIndex = i;
    slides.style.transform = `translateX(-${i * 100}%)`;
    updateDots();
  }

  function updateDots() {
    dots.forEach(dot => dot.classList.remove("active"));
    dots[currentIndex].classList.add("active");
  }


  // ===== User Analytics Chart =====
  const ctx = document.getElementById('userChart').getContext('2d');

  new Chart(ctx, {
    type: 'pie',
    data: {
      labels: ['Library Access', 'Practice Zone', 'Digital Resources', 'Life Lessons'],
      datasets: [{
        data: [25, 25, 25, 25],
        backgroundColor: ['#4e79a7', '#f28e2b', '#e15759', '#76b7b2']
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { position: 'bottom' } }
    }
  });

});



// Puzzle section functionality
// function showPuzzle(type) {
//   const output = document.getElementById("puzzle-output");

//   switch (type) {
//     case "dice":
//       let diceRoll = Math.floor(Math.random() * 6) + 1;
//       output.innerHTML = `<strong>🎲 You rolled: ${diceRoll}</strong>`;
//       break;

//     case "jigsaw":
//       output.innerHTML = `<strong>🧩 Jigsaw Puzzle:</strong> Arrange the pieces to form a picture!`;
//       break;

//     case "puzzle":
//       output.innerHTML = `<strong>🟨 Logic Puzzle:</strong> What comes next in the series? 2, 4, 8, 16, ...`;
//       break;

//     case "maze":
//       output.innerHTML = `<strong>🌀 Maze Challenge:</strong> Find your way from Start ➡ End!`;
//       break;

//     default:
//       output.innerHTML = "Choose a puzzle!";
//   }
// }

