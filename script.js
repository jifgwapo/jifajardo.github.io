// Smooth scroll with navbar offset
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    const targetElement = document.querySelector(targetId);
    const navbarHeight = document.querySelector(".navbar").offsetHeight;

    // Offset position so section appears below navbar
    const elementPosition = targetElement.offsetTop;
    const offsetPosition = elementPosition - navbarHeight + 10; // +10 for breathing room

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth"
    });
  });
});

// Typing Effect for Hero Section
const typedText = document.getElementById("typed-text");
const phrases = ["Full Stack Developer", "Problem Solver", "Tech Enthusiast"];
let i = 0, j = 0, currentPhrase = [], isDeleting = false;

// Animate progress bars when visible
function animateSkills() {
  const skills = document.querySelectorAll(".progress-bar");
  skills.forEach(skill => {
    const skillValue = skill.getAttribute("data-skill");
    const skillPos = skill.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (skillPos < windowHeight - 50 && !skill.classList.contains("filled")) {
      skill.style.width = skillValue + "%";
      skill.classList.add("filled");
    }
  });
}

window.addEventListener("scroll", animateSkills);
window.addEventListener("load", animateSkills);


function loop() {
  typedText.innerHTML = currentPhrase.join("");

if (i < phrases.length) {
  if (!isDeleting && j < phrases[i].length) {
    currentPhrase.push(phrases[i][j]);
    j++;
  }

  if (isDeleting && j > 0) {
    currentPhrase.pop();
    j--;
  }

  if (!isDeleting && j === phrases[i].length) {
    isDeleting = true;
    setTimeout(loop, 1400); // pause before deleting
    return;
  }

  if (isDeleting && j === 0) {
    isDeleting = false;
    i++;
    if (i === phrases.length) i = 0; // restart loop
  }
}

  setTimeout(loop, isDeleting ? 60 : 120);
}

loop();




