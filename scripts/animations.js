/*
  Student Names: Henry Sanderson, Andres Eguez, Israel Muya
  File Name: about.css
  Current Date: 20 April 2025
*/

document.addEventListener("DOMContentLoaded", function () {
  // Select all images in the about-intro and about-details sections
  const images = document.querySelectorAll(".about-intro img, .about-details .about-section img");

  // Configure the Intersection Observer: when 20% of an image is visible, trigger the animation.
  const observerOptions = {
    threshold: 0.2
  };

  // Hamburger menu 
  const hamburgerMenu = document.getElementById("hamburger-menu");
  const mobileNav = document.getElementById("mobile-nav");

  // Toggle mobile nav so it is visible when hamburger menu is clicked
  hamburgerMenu.addEventListener("click", () => {
    mobileNav.classList.toggle("show");
  });


  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Set an animation delay based on the image's data attribute
        entry.target.style.transitionDelay = entry.target.dataset.delay || '0s';

        // Add the "animate" class to start the fade-in and slide-up effect
        entry.target.classList.add("animate");
        // Stop observing the current image once it's been animated
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Loop through each image and set an incremental delay
  images.forEach((img, index) => {
    img.dataset.delay = `${index * 0.3}s`;
    observer.observe(img);
  });
});


