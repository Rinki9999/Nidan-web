// Auto year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Counter animation
const counters = document.querySelectorAll('.count');
const speed = 200; 

counters.forEach(counter => {
  const updateCount = () => {
    const target = +counter.getAttribute('data-target');
    const count = +counter.innerText;
    const inc = target / speed;

    if (count < target) {
      counter.innerText = Math.ceil(count + inc);
      setTimeout(updateCount, 20);
    } else {
      counter.innerText = target.toLocaleString();
    }
  };
  updateCount();
});

// Simple form handling
document.getElementById("subscribeForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const email = document.getElementById("email").value;
  alert("Thanks for subscribing: " + email);
  this.reset();
});
