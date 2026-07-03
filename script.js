// Create the observer
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    // If the element is currently visible on the screen
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      
      // Optional: Stop observing the element once it has animated in
      // so it doesn't animate again if they scroll up and back down
      observer.unobserve(entry.target);
    }
  });
}, {
  // 0.1 means the animation triggers when 10% of the element is visible
  threshold: 0.1, 
  // Optional: adds a buffer before triggering, useful for early triggers
  rootMargin: "0px 0px -50px 0px" 
});

// Find all elements with the 'fade-up' class and tell the observer to watch them
const hiddenElements = document.querySelectorAll('.part2');
hiddenElements.forEach((el) => observer.observe(el));