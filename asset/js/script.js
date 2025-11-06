$(function () {

  // ---------- Mobile Nav ----------
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav');
  const navClose = document.getElementById('nav-close');

  function closeNav() {
    nav.classList.remove('open');
    document.body.classList.remove('menu-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.innerHTML = '<i class="bx bx-menu" aria-hidden="true"></i>';
  }

  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    document.body.classList.toggle('menu-open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.innerHTML = isOpen
      ? '<i class="bx bx-x" aria-hidden="true"></i>'
      : '<i class="bx bx-menu" aria-hidden="true"></i>';
  });

  if (navClose) {
    navClose.addEventListener('click', closeNav);
  }

  nav.addEventListener('click', (e) => {
    if (e.target.classList.contains('nav-link')) closeNav();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeNav();
      closeLightbox();
    }
  });

  // ---------- Header shrink on scroll ----------
  const headerEl = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      headerEl.classList.add('shrink');
    } else {
      headerEl.classList.remove('shrink');
    }
  });

  // ---------- Active Link on Scroll & Sticky ----------
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const header = document.getElementById('header');

  function onScroll() {
    const scrollY = window.pageYOffset;
    header.classList.toggle('is-sticky', scrollY > 80);

    sections.forEach(sec => {
      const rect = sec.getBoundingClientRect();
      const top = rect.top + window.scrollY - 120;
      const bottom = top + sec.offsetHeight;

      if (scrollY >= top && scrollY < bottom) {
        const id = sec.getAttribute('id');
        navLinks.forEach(a => a.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }
  window.addEventListener('scroll', onScroll);
  onScroll();



  // ---------- ScrollReveal (reset enabled for every scroll) ----------
  if (window.ScrollReveal) {
    const sr = ScrollReveal({ distance: '60px', duration: 1200, delay: 150, easing: 'ease', reset: true });
    sr.reveal('.home-content', { origin: 'top' });
    sr.reveal('.about-img', { origin: 'left' });
    sr.reveal('.about-text', { origin: 'right' });
    sr.reveal('.about-card', { interval: 100, origin: 'bottom' });
    sr.reveal('.principal-photo', { origin: 'left' });
    sr.reveal('.principal-text', { origin: 'right' });
    sr.reveal('.service-card', { interval: 80, origin: 'bottom' });
    sr.reveal('.faculty-card', { interval: 80, origin: 'bottom' });
    sr.reveal('.gallery-item', { interval: 80, origin: 'bottom' });
    sr.reveal('.testi-card', { interval: 80, origin: 'bottom' });
    sr.reveal('.contact-form', { origin: 'bottom' });
  }

  // ---------- Counter (re-triggers on re-entry) ----------
  (function counterWhenVisible() {
    const counters = document.querySelectorAll('.counter');
    if (!counters.length) return;

    const runCounter = (el) => {
      const target = +el.getAttribute('data-target') || 0;
      const speed = 30; // lower = faster
      const steps = 100;
      const increment = Math.max(1, Math.ceil(target / steps));
      el.dataset.running = '1';

      function tick() {
        const current = +el.innerText.replace(/\D/g, '') || 0;
        if (current < target) {
          el.innerText = String(Math.min(current + increment, target));
          setTimeout(tick, speed);
        } else {
          el.innerText = target + '+';
          delete el.dataset.running;
        }
      }
      tick();
    };

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const el = entry.target;
        if (entry.isIntersecting && !el.dataset.running) {
          if (/\+$/.test(el.textContent)) el.textContent = '0';
          runCounter(el);
        }
      });
    }, { threshold: 0.3 });

    counters.forEach(c => observer.observe(c));
  })();

  // ---------- Lightbox (responsive + body scroll lock) ----------


  $(function () {
    let imgWraper = Array.from(document.querySelectorAll(".gallery-item img"));
    let preview = document.querySelector(".lightbox");
    let previewImg = document.querySelector(".lightbox-img");
    let cross = document.querySelector(".close");
    let right = document.querySelector(".right");
    let left = document.querySelector(".left");

    imgWraper.map((item, index) => {
      item.addEventListener("click", () => {
        preview.classList.add("open");
        previewImg.src = imgWraper[index].src;
        right.addEventListener("click", function () {
          index++;
          if (imgWraper.length == index) {
            index = 0;
          }
          previewImg.src = imgWraper[index].src;
        })
        left.addEventListener("click", function () {
          index--;
          if (index < 0) {
            index = imgWraper.length - 1;
          }
          previewImg.src = imgWraper[index].src;
        })
      })
    })

    cross.addEventListener("click", function () {
      preview.classList.remove("open");
    });
  });
  // ================= Teachers Carousel =================


  $('.slider').slick({
    infinite: true,
    slidesToShow: 4,
    slidesToScroll: 4,
    nextArrow: `<span class="next"><iconify-icon icon="iconamoon:arrow-right-2-duotone" width="24" height="24"></iconify-icon></span>`,
    prevArrow: `<span class="prev"><iconify-icon icon="iconamoon:arrow-left-2-duotone" width="24" height="24"></iconify-icon></span>`,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
      // You can unslick at a given breakpoint now by adding:
      // settings: "unslick"
      // instead of a settings object
    ]
  });
  // ---------- Simple contact feedback ----------
  const form = document.querySelector('.contact-form');
  const msg = document.getElementById('msg');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      msg.textContent = 'Thanks! Your message has been sent.';
      setTimeout(() => { msg.textContent = ''; form.reset(); }, 2500);
    });
  }


  // FAQ START 
  $(function () {
    if ($('.accordion-list').length) {
      $('.accordion-list').on('click', '.accordion-title', function (e) {
        e.preventDefault();
        // remove siblings activities
        $(this).closest('.accordion-list-item').siblings().removeClass('open').find('.accordion-desc').slideUp();
        $(this).closest('.accordion-list-item').siblings().find('.ni').addClass('ni-plus').removeClass('ni-minus');

        // add slideToggle into this
        $(this).closest('.accordion-list-item').toggleClass('open').find('.accordion-desc').slideToggle();
        $(this).find('.ni').toggleClass('ni-plus ni-minus');
      });
    }
  });

  // ---------- TypedJS ----------
  $(".multiple-text").typer({
    strings: [
      "Where knowledge meets creativity.",
      "A center of excellence in technical education.",
      "Empowering future engineers and innovators.",
    ],
    typeSpeed: 30,
    backspaceSpeed: 20,
    backspaceDelay: 2000,
    repeatDelay: 800,
    repeat: true,
    autoStart: true,
    startDelay: 100,
    cursor: true,

  });
  // scroll top 


  $('.bck').backToTop({

    fxName: 'bottomToTop',

    // duration of animation
    fxTransitionDuration: 300,
    scrollDuration: 300

  });



});