// =======================
// SAFE LOAD WRAPPER
// =======================
document.addEventListener("DOMContentLoaded", () => {

  // =======================
  // MENU
  // =======================
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("menu");

  if (toggle && menu) {
    toggle.onclick = () => {
      menu.classList.toggle("active");
    };
  }

  // =======================
  // SLIDER (SAFE)
  // =======================
  let index = 0;
  const slides = document.querySelector(".slides");
  const dotsContainer = document.querySelector(".dots");
  const slider = document.querySelector(".slider");

  if (slides && slider) {

    const total = slides.children.length;
    let interval;

    if (dotsContainer) {
      for (let i = 0; i < total; i++) {
        let dot = document.createElement("span");
        dot.addEventListener("click", () => {
          index = i;
          updateSlider();
        });
        dotsContainer.appendChild(dot);
      }
    }

    const dots = dotsContainer ? dotsContainer.children : [];

    function updateSlider() {
      slides.style.transform = `translateX(-${index * 100}%)`;

      if (dots.length) {
        for (let d of dots) d.classList.remove("active");
        dots[index].classList.add("active");
      }
    }

    function startAuto() {
      interval = setInterval(() => {
        index = (index + 1) % total;
        updateSlider();
      }, 3000);
    }

    function stopAuto() {
      clearInterval(interval);
    }

    const nextBtn = document.querySelector(".next");
    const prevBtn = document.querySelector(".prev");

    if (nextBtn && prevBtn) {
      nextBtn.onclick = () => {
        index = (index + 1) % total;
        updateSlider();
      };

      prevBtn.onclick = () => {
        index = (index - 1 + total) % total;
        updateSlider();
      };
    }

    slider.addEventListener("mouseenter", stopAuto);
    slider.addEventListener("mouseleave", startAuto);

    updateSlider();
    startAuto();
  }

  // =======================
  // COUNTER
  // =======================
  document.querySelectorAll(".counter").forEach(c => {
    let update = () => {
      let target = +c.dataset.target;
      let count = +c.innerText;

      if (count < target) {
        c.innerText = Math.ceil(count + target / 100);
        setTimeout(update, 20);
      } else {
        c.innerText = target;
      }
    };
    update();
  });

  // =======================
  // LIGHTBOX
  // =======================
  const imgs = document.querySelectorAll(".gallery-img");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");

  if (lightbox && lightboxImg) {
    imgs.forEach(img => {
      img.onclick = () => {
        lightbox.style.display = "flex";
        lightboxImg.src = img.src;
      };
    });

    lightbox.onclick = () => {
      lightbox.style.display = "none";
    };
  }

  // =======================
  // LOADER (PAKSA HILANG)
  // =======================
  const loader = document.getElementById("loader");
  if (loader) {
    setTimeout(() => {
      loader.style.opacity = "0";
      setTimeout(() => {
        loader.style.display = "none";
      }, 500);
    }, 1000);
  }

  // =======================
  // AOS INIT
  // =======================
  if (typeof AOS !== "undefined") {
    AOS.init({
      once: false,
      duration: 1000,
      easing: "ease-in-out",
      mirror: true   // 🔥 animasi balik saat scroll ke atas
    });
  }

});

// =======================
// PROGRESS BAR
// =======================
window.addEventListener("scroll", () => {
  const scroll = window.scrollY;
  const height = document.body.scrollHeight - window.innerHeight;
  const progress = (scroll / height) * 100;

  document.getElementById("progress-bar").style.width = progress + "%";
});

// =======================
// REVEAL ANIMATION
// =======================
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  const windowHeight = window.innerHeight;

  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;

    if (top < windowHeight - 100) {
      el.classList.add("active");
    } else {
      el.classList.remove("active"); // biar bisa ulang
    }
  });
}

window.addEventListener("scroll", revealOnScroll);

// =======================
// PARALLAX HERO
// =======================
window.addEventListener("scroll", () => {
  const hero = document.querySelector(".hero");
  let offset = window.scrollY;
  hero.style.backgroundPositionY = offset * 0.5 + "px";
});

document.addEventListener("mousemove", e => {
  const cursor = document.querySelector(".cursor");
  cursor.style.top = e.clientY + "px";
  cursor.style.left = e.clientX + "px";
});

// FOOTER ACCORDION MOBILE
document.querySelectorAll(".footer-title").forEach(title => {
  title.addEventListener("click", () => {
    title.parentElement.classList.toggle("active");
  });
});

const form = document.querySelector(".contact-form");

if(form){
  form.addEventListener("submit", function(e){
    e.preventDefault();

    const data = new FormData(form);

    fetch(form.action, {
      method: "POST",
      body: data,
      headers: {
        'Accept': 'application/json'
      }
    }).then(() => {
  form.reset();
  showPopup();
});
  });
}

function showPopup(){
  document.getElementById("popup").classList.add("active");
}

function closePopup(){
  document.getElementById("popup").classList.remove("active");
}

/* CLOSE KLIK LUAR */
document.addEventListener("click", function(e){
  const popup = document.getElementById("popup");
  if(e.target === popup){
    closePopup();
  }
});

// TOGGLE MENU
const toggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

toggle.onclick = () => {
  menu.classList.toggle("active");
};

// DROPDOWN MOBILE
document.querySelectorAll(".dropdown").forEach(item=>{
  item.addEventListener("click",()=>{
    item.classList.toggle("active");
  });
});

window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");

  if (window.scrollY > 80) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// =======================
// SAFE APPLE NAVBAR
// =======================

document.addEventListener("DOMContentLoaded", () => {

  // NAVBAR SCROLL
  const nav = document.querySelector(".navbar");

  if(nav){
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        nav.classList.add("scrolled");
      } else {
        nav.classList.remove("scrolled");
      }
    });
  }

  // MENU TOGGLE
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("menu");

  if(toggle && menu){
    toggle.onclick = () => {
      menu.classList.toggle("active");
    };
  }

  // DROPDOWN MOBILE
  const dropdowns = document.querySelectorAll(".dropdown");

  if(dropdowns.length > 0){
    dropdowns.forEach(item => {
      item.addEventListener("click", () => {
        item.classList.toggle("active");
      });
    });
  }

});

// DROPDOWN CLICK (ANTI HILANG)
document.querySelectorAll(".dropdown > a").forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    const parent = link.parentElement;

    // tutup dropdown lain
    document.querySelectorAll(".dropdown").forEach(d => {
      if (d !== parent) d.classList.remove("active");
    });

    // toggle dropdown
    parent.classList.toggle("active");
  });
});

// CLOSE SAAT KLIK LUAR (FIX)
document.addEventListener("click", (e) => {
  if (!e.target.closest(".dropdown")) {
    document.querySelectorAll(".dropdown").forEach(d => {
      d.classList.remove("active");
    });
  }
});

// =======================
// CINEMATIC KEPSEK
// =======================
document.addEventListener("DOMContentLoaded", () => {

  const section = document.querySelector(".kepsek.cinematic");
  if (!section) return;

  const items = section.querySelectorAll(".cinematic-item");
  const lines = section.querySelectorAll(".line");
  const bg = section.querySelector(".kepsek-bg");

  // reveal saat masuk viewport
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {

        // item (foto + text)
        items.forEach((el, i) => {
          setTimeout(() => el.classList.add("show"), i * 200);
        });

        // text line muncul satu-satu
        lines.forEach((el, i) => {
          setTimeout(() => el.classList.add("show"), 300 + i * 150);
        });

        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  observer.observe(section);

  // parallax background halus
  window.addEventListener("scroll", () => {
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      const offset = rect.top * 0.1;
      bg.style.transform = `translateY(${offset}px)`;
    }
  });

});

// =======================
// INTERACTIVE CARD PRO
// =======================
document.addEventListener("DOMContentLoaded", () => {

  const cards = document.querySelectorAll(".unggul-card");

  cards.forEach(card => {

    const glow = card.querySelector(".glow");

    // MOUSE MOVE (3D EFFECT)
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / 15;
      const rotateY = (centerX - x) / 15;

      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;

      // GLOW FOLLOW CURSOR
      glow.style.left = x - 75 + "px";
      glow.style.top = y - 75 + "px";
    });

    // RESET
    card.addEventListener("mouseleave", () => {
      card.style.transform = "rotateX(0) rotateY(0) scale(1)";
    });

    // CLICK ACTIVE
    card.addEventListener("click", () => {
      cards.forEach(c => c.classList.remove("active"));
      card.classList.add("active");
    });

  });

});

document.addEventListener("DOMContentLoaded", () => {

  const items = document.querySelectorAll(".reveal");

  if (!items.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {

        items.forEach((el, i) => {
          setTimeout(() => {
            el.classList.add("active");
          }, i * 120); // delay berurutan
        });

        obs.disconnect(); // 🔥 stop biar ringan
      }
    });
  }, { threshold: 0.2 });

  observer.observe(items[0]);

});

document.addEventListener("DOMContentLoaded", () => {

  const hero = document.querySelector(".hero-keunggulan");

  if (!hero) return;

  hero.style.opacity = 0;
  hero.style.transform = "translateY(50px)";

  setTimeout(() => {
    hero.style.transition = "all 1s ease";
    hero.style.opacity = 1;
    hero.style.transform = "translateY(0)";
  }, 200);

});

document.addEventListener("DOMContentLoaded", () => {

  const hero = document.querySelector(".hero-keunggulan");
  const bg = document.querySelector(".hero-bg");
  const light = document.querySelector(".spotlight");

  if (!hero || !bg || !light) return;

  // PARALLAX SCROLL
  window.addEventListener("scroll", () => {
    const rect = hero.getBoundingClientRect();

    if (rect.top < window.innerHeight && rect.bottom > 0) {
      const offset = rect.top * 0.2;
      bg.style.transform = `translateY(${offset}px)`;
    }
  });

  // SPOTLIGHT FOLLOW MOUSE (DESKTOP)
  hero.addEventListener("mousemove", (e) => {
    const rect = hero.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    light.style.left = x + "px";
    light.style.top = y + "px";
  });

});