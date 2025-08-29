(function ($) {
  "use strict";

  $(function () {
    var $win = $(window);
    var $header = $("header.header-area");
    var $sub = $(".sub-header");

    function subH() {
      return $sub.outerHeight() || 0;
    }

    // initial position: header below visible sub-header
    $header.css("top", subH() + "px");

    function onScroll() {
      var scroll = $win.scrollTop();

      if (scroll > 100) {
        // SCROLLED: hide sub-header, stick header to very top + white bg
        $sub.stop(true, true).slideUp(200);
        $header
          .addClass("background-header") // white + shadow (your CSS)
          .css("top", "0"); // at very top
      } else {
        // TOP: show sub-header, put header right below it (no bg-header)
        $sub.stop(true, true).slideDown(200, function () {
          $header
            .removeClass("background-header") // remove the top:0 !important
            .css("top", subH() + "px"); // push under the sub-header
        });
      }
    }

    $win.on("scroll resize", onScroll);
    onScroll(); // run once on load
  });

  $(".filters ul li").click(function () {
    $(".filters ul li").removeClass("active");
    $(this).addClass("active");

    var data = $(this).attr("data-filter");
    $grid.isotope({
      filter: data,
    });
  });

  var $grid = $(".grid").isotope({
    itemSelector: ".all",
    percentPosition: true,
    masonry: {
      columnWidth: ".all",
    },
  });

  const Accordion = {
    settings: {
      // Expand the first item by default
      first_expanded: false,
      // Allow items to be toggled independently
      toggle: false,
    },

    openAccordion: function (toggle, content) {
      if (content.children.length) {
        toggle.classList.add("is-open");
        let final_height = Math.floor(content.children[0].offsetHeight);
        content.style.height = final_height + "px";
      }
    },

    closeAccordion: function (toggle, content) {
      toggle.classList.remove("is-open");
      content.style.height = 0;
    },

    init: function (el) {
      const _this = this;

      // Override default settings with classes
      let is_first_expanded = _this.settings.first_expanded;
      if (el.classList.contains("is-first-expanded")) is_first_expanded = true;
      let is_toggle = _this.settings.toggle;
      if (el.classList.contains("is-toggle")) is_toggle = true;

      // Loop through the accordion's sections and set up the click behavior
      const sections = el.getElementsByClassName("accordion");
      const all_toggles = el.getElementsByClassName("accordion-head");
      const all_contents = el.getElementsByClassName("accordion-body");
      for (let i = 0; i < sections.length; i++) {
        const section = sections[i];
        const toggle = all_toggles[i];
        const content = all_contents[i];

        // Click behavior
        toggle.addEventListener("click", function (e) {
          if (!is_toggle) {
            // Hide all content areas first
            for (let a = 0; a < all_contents.length; a++) {
              _this.closeAccordion(all_toggles[a], all_contents[a]);
            }

            // Expand the clicked item
            _this.openAccordion(toggle, content);
          } else {
            // Toggle the clicked item
            if (toggle.classList.contains("is-open")) {
              _this.closeAccordion(toggle, content);
            } else {
              _this.openAccordion(toggle, content);
            }
          }
        });

        // Expand the first item
        if (i === 0 && is_first_expanded) {
          _this.openAccordion(toggle, content);
        }
      }
    },
  };

  (function () {
    // Initiate all instances on the page
    const accordions = document.getElementsByClassName("accordions");
    for (let i = 0; i < accordions.length; i++) {
      Accordion.init(accordions[i]);
    }
  })();

  $(".owl-service-item").owlCarousel({
    items: 3,
    loop: true,
    dots: true,
    nav: true,
    autoplay: true,
    margin: 30,
    responsive: {
      0: {
        items: 1,
      },
      600: {
        items: 2,
      },
      1000: {
        items: 3,
      },
    },
  });

  $(".owl-courses-item").owlCarousel({
    items: 4,
    loop: true,
    dots: true,
    nav: true,
    autoplay: true,
    margin: 30,
    responsive: {
      0: {
        items: 1,
      },
      600: {
        items: 2,
      },
      1000: {
        items: 4,
      },
    },
  });

  // Menu Dropdown Toggle
  if ($(".menu-trigger").length) {
    $(".menu-trigger").on("click", function () {
      $(this).toggleClass("active");
      $(".header-area .nav").slideToggle(200);
    });
  }

  // Menu elevator animation
  $(".scroll-to-section a[href*=\\#]:not([href=\\#])").on("click", function () {
    if (
      location.pathname.replace(/^\//, "") ==
        this.pathname.replace(/^\//, "") &&
      location.hostname == this.hostname
    ) {
      var target = $(this.hash);
      target = target.length ? target : $("[name=" + this.hash.slice(1) + "]");
      if (target.length) {
        var width = $(window).width();
        if (width < 991) {
          $(".menu-trigger").removeClass("active");
          $(".header-area .nav").slideUp(200);
        }
        $("html,body").animate(
          {
            scrollTop: target.offset().top - 80,
          },
          700
        );
        return false;
      }
    }
  });

  $(document).ready(function () {
    $(document).on("scroll", onScroll);

    //smoothscroll
    $('.scroll-to-section a[href^="#"]').on("click", function (e) {
      e.preventDefault();
      $(document).off("scroll");

      $(".scroll-to-section a").each(function () {
        $(this).removeClass("active");
      });
      $(this).addClass("active");

      var target = this.hash,
        menu = target;
      var target = $(this.hash);
      $("html, body")
        .stop()
        .animate(
          {
            scrollTop: target.offset().top - 79,
          },
          500,
          "swing",
          function () {
            window.location.hash = target;
            $(document).on("scroll", onScroll);
          }
        );
    });
  });

  function onScroll(event) {
    var scrollPos = $(document).scrollTop();
    $(".nav a").each(function () {
      var currLink = $(this);
      var refElement = $(currLink.attr("href"));
      if (
        refElement.position().top <= scrollPos &&
        refElement.position().top + refElement.height() > scrollPos
      ) {
        $(".nav ul li a").removeClass("active");
        currLink.addClass("active");
      } else {
        currLink.removeClass("active");
      }
    });
  }

  // Page loading animation
  $(window).on("load", function () {
    if ($(".cover").length) {
      $(".cover").parallax({
        imageSrc: $(".cover").data("image"),
        zIndex: "1",
      });
    }

    $("#preloader").animate(
      {
        opacity: "0",
      },
      600,
      function () {
        setTimeout(function () {
          $("#preloader").css("visibility", "hidden").fadeOut();
        }, 300);
      }
    );
  });

  const dropdownOpener = $(".main-nav ul.nav .has-sub > a");

  // Open/Close Submenus
  if (dropdownOpener.length) {
    dropdownOpener.each(function () {
      var _this = $(this);

      _this.on("tap click", function (e) {
        var thisItemParent = _this.parent("li"),
          thisItemParentSiblingsWithDrop = thisItemParent.siblings(".has-sub");

        if (thisItemParent.hasClass("has-sub")) {
          var submenu = thisItemParent.find("> ul.sub-menu");

          if (submenu.is(":visible")) {
            submenu.slideUp(450, "easeInOutQuad");
            thisItemParent.removeClass("is-open-sub");
          } else {
            thisItemParent.addClass("is-open-sub");

            if (thisItemParentSiblingsWithDrop.length === 0) {
              thisItemParent
                .find(".sub-menu")
                .slideUp(400, "easeInOutQuad", function () {
                  submenu.slideDown(250, "easeInOutQuad");
                });
            } else {
              thisItemParent
                .siblings()
                .removeClass("is-open-sub")
                .find(".sub-menu")
                .slideUp(250, "easeInOutQuad", function () {
                  submenu.slideDown(250, "easeInOutQuad");
                });
            }
          }
        }

        e.preventDefault();
      });
    });
  }

  function visible(partial) {
    var $t = partial,
      $w = jQuery(window),
      viewTop = $w.scrollTop(),
      viewBottom = viewTop + $w.height(),
      _top = $t.offset().top,
      _bottom = _top + $t.height(),
      compareTop = partial === true ? _bottom : _top,
      compareBottom = partial === true ? _top : _bottom;

    return (
      compareBottom <= viewBottom && compareTop >= viewTop && $t.is(":visible")
    );
  }

  $(window).scroll(function () {
    if (visible($(".count-digit"))) {
      if ($(".count-digit").hasClass("counter-loaded")) return;
      $(".count-digit").addClass("counter-loaded");

      $(".count-digit").each(function () {
        var $this = $(this);
        jQuery({
          Counter: 0,
        }).animate(
          {
            Counter: $this.text(),
          },
          {
            duration: 3000,
            easing: "swing",
            step: function () {
              $this.text(Math.ceil(this.Counter));
            },
          }
        );
      });
    }
  });
  // ------------------------------
  // About Us Carousel Dynamic JS
  // ------------------------------
  $(function () {
    const carouselElement = document.getElementById("aboutCarousel");
    if (!carouselElement) return; // skip if no carousel

    const carouselItems = carouselElement.querySelectorAll(".carousel-item");
    let currentIndex = 0;
    const intervalTime = 4000; // 4 seconds

    function showSlide(index) {
      carouselItems.forEach((item, i) => {
        item.classList.remove("active");
        if (i === index) item.classList.add("active");
      });
    }

    function nextSlide() {
      currentIndex = (currentIndex + 1) % carouselItems.length;
      showSlide(currentIndex);
    }

    // Auto-slide
    setInterval(nextSlide, intervalTime);

    // Manual controls
    const prevBtn = carouselElement.querySelector(".carousel-control-prev");
    const nextBtn = carouselElement.querySelector(".carousel-control-next");

    if (prevBtn && nextBtn) {
      prevBtn.addEventListener("click", function () {
        currentIndex =
          (currentIndex - 1 + carouselItems.length) % carouselItems.length;
        showSlide(currentIndex);
      });
      nextBtn.addEventListener("click", function () {
        nextSlide();
      });
    }
  });
  // ------------------------------
  // Meetings Page Filter Logic
  // ------------------------------
  // ------------------------------
  // Meetings Page Filter Logic (Scoped per section)
  // ------------------------------
  $(document).ready(function () {
    $(".filters li").on("click", function () {
      let $this = $(this);
      let $section = $this.closest("section"); // scope to the current section

      // Remove active class from all filters in this section
      $section.find(".filters li").removeClass("active");
      $this.addClass("active");

      // Get selected filter value
      let filterValue = $this.data("filter");

      // Loop through only items inside this section
      $section.find(".templatemo-item-col").each(function () {
        let category = $(this).data("category"); // item's category

        if (filterValue === "all" || category === filterValue) {
          // Show filtered items with fade-in
          $(this)
            .removeClass("hidden")
            .css({ opacity: 0, transform: "scale(0.95)" })
            .animate({ opacity: 1, transform: "scale(1)" }, 400);
        } else {
          // Hide unfiltered items
          $(this).addClass("hidden");
        }
      });
    });
  });

  function initAnimatedHeadings() {
    const headings = document.querySelectorAll(".animated-heading");
    if (!headings.length) return;

    headings.forEach((heading) => {
      const text = heading.textContent;
      heading.innerHTML = text
        .split("")
        .map((letter, idx) =>
          letter === " " ? " " : `<span style="--i:${idx}">${letter}</span>`
        )
        .join("");

      function animateOnScroll() {
        const top = heading.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (top < windowHeight - 100) {
          heading.classList.add("active");
          window.removeEventListener("scroll", animateOnScroll);
        }
      }

      window.addEventListener("scroll", animateOnScroll);
      animateOnScroll(); // run if already in view
    });
  }

  $(document).ready(function () {
    initAnimatedHeadings();
  });
  const playBtn = document.getElementById('playVideo');
const video = document.getElementById('localVideo');

playBtn.addEventListener('click', function(e) {
  e.preventDefault();             // Prevent default link behavior
  playBtn.style.display = 'none'; // Hide the play icon
  video.style.display = 'block';  // Show the video
  video.play();                   // Play the video
});
// Hide loader when the page is fully loaded
window.addEventListener("load", () => {
  const loader = document.getElementById("loader-wrapper");
  loader.classList.add("hidden"); // Hide instantly when page is ready
});

// Show loader on link/button clicks ONLY if navigation happens
document.querySelectorAll("a[href], button[type='submit']").forEach(el => {
  el.addEventListener("click", e => {
    const href = el.getAttribute("href");

    // If it's an anchor link or JavaScript:void, skip loader
    if (href && (href.startsWith("#") || href.startsWith("javascript"))) {
      return;
    }

    // Show loader before navigating to next page
    const loader = document.getElementById("loader-wrapper");
    loader.classList.remove("hidden");
  });
});


document.addEventListener("DOMContentLoaded", function () {
  const track = document.querySelector(".testimonial-track");
  const cards = document.querySelectorAll(".testimonial-card");
  const prevBtn = document.querySelector(".prev-btn");
  const nextBtn = document.querySelector(".next-btn");

  let index = 0;
  let cardsPerView = getCardsPerView();

  // Detect cards per view based on screen width
  function getCardsPerView() {
    if (window.innerWidth >= 1024) return 3; // Desktop
    if (window.innerWidth >= 768) return 2;  // Tablet
    return 1;                               // Mobile
  }

  // Update slider position
  function updateSlidePosition() {
    cardsPerView = getCardsPerView();
    const cardWidth = cards[0].offsetWidth + 20; // Add gap (20px)
    const maxIndex = cards.length - cardsPerView;

    // Clamp index within bounds
    if (index > maxIndex) index = maxIndex;
    if (index < 0) index = 0;

    track.style.transform = `translateX(${-index * cardWidth}px)`;
  }

  // Next button
  nextBtn.addEventListener("click", () => {
    if (index < cards.length - cardsPerView) {
      index++;
      updateSlidePosition();
    }
  });

  // Prev button
  prevBtn.addEventListener("click", () => {
    if (index > 0) {
      index--;
      updateSlidePosition();
    }
  });

  // Auto-slide every 5 seconds
  let autoSlide = setInterval(() => {
    if (index < cards.length - cardsPerView) {
      index++;
    } else {
      index = 0;
    }
    updateSlidePosition();
  }, 5000);

  // Pause auto-slide when hovering
  track.addEventListener("mouseenter", () => clearInterval(autoSlide));
  track.addEventListener("mouseleave", () => {
    autoSlide = setInterval(() => {
      if (index < cards.length - cardsPerView) {
        index++;
      } else {
        index = 0;
      }
      updateSlidePosition();
    }, 5000);
  });

  // Update on window resize
  window.addEventListener("resize", () => {
    updateSlidePosition();
  });

  // Initial call
  updateSlidePosition();
});
})(window.jQuery);
