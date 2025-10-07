//JS for Mobile Menu
  const menuBtn = document.getElementById("menu-btn");
  const menu = document.getElementById("menu");
  menuBtn.addEventListener("click", () => {
    menu.classList.toggle("hidden");
    menu.classList.toggle("flex");
    menu.classList.toggle("flex-col");
  });

  //nav links
  const navItems = document.querySelectorAll('.nav-item');

navItems.forEach(item => {
  let timer;
  const dropdown = item.querySelector('.dropdown');
  if (!dropdown) return;

  item.addEventListener('mouseenter', () => {
    clearTimeout(timer);
    document.querySelectorAll('.dropdown').forEach(d => d.classList.add('hidden'));
    dropdown.classList.remove('hidden');
  });

  item.addEventListener('mouseleave', () => {
    timer = setTimeout(() => {
      dropdown.classList.add('hidden');
    }, 200); // delay before hiding
  });
});


  // Handle sub-dropdowns
  document.querySelectorAll('.border-b').forEach(subItem => {
    const subDropdown = subItem.querySelector('.sub-dropdown');
    if (subDropdown) {
      subItem.addEventListener('mouseenter', () => {
        subDropdown.classList.remove('hidden');
      });
      subItem.addEventListener('mouseleave', () => {
        subDropdown.classList.add('hidden');
      });
    }
  });
  


//   Carousel 1
const track = document.getElementById("carousel-track");
const slides = track.children;
const dots = document.querySelectorAll(".dot");
const totalSlides = slides.length;
const slideWidth = slides[0].offsetWidth;
let index = 0; // start at first slide
let autoplay;

// set initial position
track.style.transform = `translateX(-${index * slideWidth}px)`;

// Update dots
function updateDots() {
  dots.forEach((dot, i) => {
    dot.classList.toggle("bg-orange-500", i === index);
    dot.classList.toggle("bg-gray-300", i !== index);
  });
}

// Move to slide
function moveToSlide(newIndex) {
  index = (newIndex + totalSlides) % totalSlides; // ✅ wrap around
  track.style.transition = "transform 0.7s ease-in-out";
  track.style.transform = `translateX(-${index * slideWidth}px)`;
  updateDots();
}

// Arrows
function nextSlide() {
  moveToSlide(index + 1);
}

function prevSlide() {
  moveToSlide(index - 1);
}

// Controls
document.getElementById("next").onclick = () => {
  nextSlide();
  clearInterval(autoplay);
};
document.getElementById("prev").onclick = () => {
  prevSlide();
  clearInterval(autoplay);
};

// Dot navigation
dots.forEach(dot => {
  dot.onclick = () => {
    moveToSlide(parseInt(dot.dataset.index));
    clearInterval(autoplay);
  };
});

// Autoplay
function startAutoplay() {
  autoplay = setInterval(nextSlide, 4000);
}
function stopAutoplay() {
  clearInterval(autoplay);
}
startAutoplay();

// Pause on hover
carousel.addEventListener("mouseenter", stopAutoplay);
carousel.addEventListener("mouseleave", startAutoplay);

updateDots();


// TRENDING SECTION

  const activeClasses = ["text-[#e74c3c]", "border-[#e74c3c]"];
  const inactiveClasses = ["text-gray-700", "border-transparent"];
  const navLinks = document.querySelectorAll("#navLinks .nav-link");

  navLinks.forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      // Remove active state from all links
      navLinks.forEach(l => {
        l.classList.remove(...activeClasses);
        if (!l.classList.contains("text-gray-700")) {
          l.classList.add(...inactiveClasses);
        }
      });

      // Add active state to clicked link
      this.classList.remove(...inactiveClasses);
      this.classList.add(...activeClasses);
    });
  });

// Carousel 2
(() => {
    // Initialize every carousel on the page
    document.querySelectorAll("[data-carousel]").forEach((root) => {
      const track = root.querySelector("[data-carousel-track]");
      const panels = Array.from(track.children);
      const indicatorsWrap = root.querySelector("[data-carousel-indicators]");
      const delay = Number(root.getAttribute("data-autoplay")) || 4000;

      let activePos = 0;
      let timerId = null;

      // Create indicators to match panels
      const indicatorButtons = panels.map((_, i) => {
        const b = document.createElement("button");
        b.setAttribute("type", "button");
        b.dataset.carouselDot = String(i);
        b.className =
          "w-3 h-3 rounded-full bg-white/60 hover:bg-white outline-none ring-0";
        indicatorsWrap.appendChild(b);
        return b;
      });

      function applyTransform() {
        // Use container width for consistent panel width, independent of image load
        const unit = root.clientWidth;
        track.style.transform = `translateX(-${activePos * unit}px)`;

        // Update indicator styles
        indicatorButtons.forEach((btn, i) => {
          btn.classList.toggle("opacity-100", i === activePos);
          btn.classList.toggle("opacity-60", i !== activePos);
          btn.classList.toggle("w-4", i === activePos);
          btn.classList.toggle("h-4", i === activePos);
        });
      }

      function goTo(pos) {
        const count = panels.length;
        activePos = ((pos % count) + count) % count; // wrap
        applyTransform();
      }

      function startAutoplay() {
        stopAutoplay();
        timerId = setInterval(() => goTo(activePos + 1), delay);
      }

      function stopAutoplay() {
        if (timerId) clearInterval(timerId);
        timerId = null;
      }

      // Click on indicators to jump
      indicatorsWrap.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-carousel-dot]");
        if (!btn) return;
        goTo(Number(btn.dataset.carouselDot));
        startAutoplay(); // restart cycle after interaction
      });

      // Keep layout correct on resize (e.g., responsive container width)
      window.addEventListener("resize", applyTransform);

      // Optional: pause on hover (remove if you don't want it)
      root.addEventListener("mouseenter", stopAutoplay);
      root.addEventListener("mouseleave", startAutoplay);

      // Kickoff
      goTo(0);
      startAutoplay();
    });
  })();

// Popular Video
const wrapper = document.getElementById("video-carousel-inner");
  const items = document.querySelectorAll(".video-item");
  const btnPrev = document.getElementById("video-prev");
  const btnNext = document.getElementById("video-next");
  const markerBox = document.getElementById("video-markers");

  let pos = 1;
  let step = items[0].offsetWidth;
  let autoTimer;

  // Create markers
  items.forEach((_, i) => {
    const m = document.createElement("button");
    m.className = `w-3 h-3 rounded-full ${i === 0 ? "bg-orange-500" : "bg-gray-300"}`;
    m.dataset.go = i;
    markerBox.appendChild(m);
  });
  const markers = document.querySelectorAll("#video-markers button");

  // Clone edges
  const firstClone = items[0].cloneNode(true);
  const lastClone = items[items.length - 1].cloneNode(true);
  firstClone.id = "clone-first";
  lastClone.id = "clone-last";
  wrapper.appendChild(firstClone);
  wrapper.insertBefore(lastClone, items[0]);

  const allItems = document.querySelectorAll(".video-item, #clone-first, #clone-last");

  // Set start
  wrapper.style.transform = `translateX(-${step * pos}px)`;

  function goTo() {
    wrapper.style.transition = "transform 0.6s ease-in-out";
    wrapper.style.transform = `translateX(-${step * pos}px)`;
    updateMarkers();
  }

  function updateMarkers() {
    let real = pos - 1;
    if (real >= items.length) real = 0;
    if (real < 0) real = items.length - 1;
    markers.forEach(m => m.classList.replace("bg-orange-500", "bg-gray-300"));
    markers[real].classList.replace("bg-gray-300", "bg-orange-500");
  }

  function startAuto() {
    autoTimer = setInterval(() => {
      pos++;
      goTo();
    }, 4000);
  }
  function stopAuto() { clearInterval(autoTimer); }

  btnNext.addEventListener("click", () => { pos++; goTo(); });
  btnPrev.addEventListener("click", () => { pos--; goTo(); });

  markers.forEach(m => {
    m.addEventListener("click", e => {
      pos = parseInt(e.target.dataset.go) + 1;
      goTo();
    });
  });

  wrapper.addEventListener("transitionend", () => {
    if (allItems[pos].id === "clone-first") {
      wrapper.style.transition = "none";
      pos = 1;
      wrapper.style.transform = `translateX(-${step * pos}px)`;
    }
    if (allItems[pos].id === "clone-last") {
      wrapper.style.transition = "none";
      pos = allItems.length - 2;
      wrapper.style.transform = `translateX(-${step * pos}px)`;
    }
  });

  window.addEventListener("resize", () => {
    step = items[0].offsetWidth;
    wrapper.style.transition = "none";
    wrapper.style.transform = `translateX(-${step * pos}px)`;
  });

  // autoplay
  startAuto();
  document.getElementById("video-carousel").addEventListener("mouseenter", stopAuto);
  document.getElementById("video-carousel").addEventListener("mouseleave", startAuto);

  // touch swipe
  let startX = 0;
  let endX = 0;

  wrapper.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
  });

  wrapper.addEventListener("touchmove", e => {
    endX = e.touches[0].clientX;
  });

  wrapper.addEventListener("touchend", () => {
    let diff = startX - endX;
    if (Math.abs(diff) > 50) { // swipe threshold
      if (diff > 0) { pos++; goTo(); }   // swipe left
      else { pos--; goTo(); }           // swipe right
    }
    startX = 0; endX = 0;
  });