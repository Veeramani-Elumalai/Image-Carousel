import initDropdowns from "./js/initDropDown";
import "./styles.css";

// Import images
import img1 from "./assets/img1.jpg";
import img2 from "./assets/img2.jpg";
import img3 from "./assets/img3.jpg";
import img4 from "./assets/img4.jpg";

initDropdowns("click");

let slideIndex = 1;

// Make functions globally accessible
window.plusSlides = function(n) {
  showSlides(slideIndex += n);
};

window.currentSlide = function(n) {
  showSlides(slideIndex = n);
};

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("frames");
  let dots = document.getElementsByClassName("dot");
  if (n > slides.length) {slideIndex = 1}    
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";  
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";  
  dots[slideIndex-1].className += " active";
}

// Initialize carousel when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  // Update image sources with webpack-processed paths
  const images = document.querySelectorAll('.frames img');
  const imageSources = [img1, img2, img3, img4];
  
  images.forEach((img, index) => {
    if (imageSources[index]) {
      img.src = imageSources[index];
    }
  });
  
  showSlides(slideIndex);
});