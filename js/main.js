
(function ($) {
  $(document).ready(function () {

    // Sticky header active
    if ($("#header").length > 0) {
      $(window).on("scroll", function () {
        var scroll = $(window).scrollTop();

        if (scroll < 1) {
          $("#header").removeClass("sticky");
        } else {
          $("#header").addClass("sticky");
        }
      });
    }

    // Pricing plan tab
    $("#ce-toggle").click(function () {
      $(".plan-toggle-wrap").toggleClass("active");
    });

    $("#ce-toggle").change(function () {
      if ($(this).is(":checked")) {
        $(".tab-content #yearly").hide();
        $(".tab-content #monthly").show();
      } else {
        $(".tab-content #yearly").show();
        $(".tab-content #monthly").hide();
      }
    });

    // Header search
    $(".header-search-btn").on("click", function (e) {
      e.preventDefault();
      $(".header-search-form-wrapper").addClass("open");
      $('.header-search-form-wrapper input[type="search"]').focus();
      $(".body-overlay").addClass("active");
    });

    $(".tx-search-close").on("click", function (e) {
      e.preventDefault();
      $(".header-search-form-wrapper").removeClass("open");
      $("body").removeClass("active");
      $(".body-overlay").removeClass("active");
    });

    // Logo slider
    $(".logo-slider").slick({
      slidesToShow: 7,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 0,
      speed: 8000,
      pauseOnHover: true,
      arrows: false,
      cssEase: "linear",
      responsive: [
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: 3,
            slidesToScroll: 3,
            infinite: true,
            dots: false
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
            slidesToShow: 2,
            slidesToScroll: 1
          }
        }
      ]
    });

    // Logo slider 3
    $(".logo-slider3").slick({
      slidesToShow: 6,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 0,
      speed: 12000,
      pauseOnHover: true,
      arrows: false,
      cssEase: "linear",
      responsive: [
        {
          breakpoint: 1200,
          settings: { slidesToShow: 6 }
        },
        {
          breakpoint: 992,
          settings: { slidesToShow: 4 }
        },
        {
          breakpoint: 768,
          settings: { slidesToShow: 4 }
        },
        {
          breakpoint: 0,
          settings: { slidesToShow: 2 }
        }
      ]
    });

    // Logo slider 4
    $(".logo-slider4").slick({
      slidesToShow: 6,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 0,
      speed: 8000,
      pauseOnHover: true,
      arrows: false,
      cssEase: "linear",
      responsive: [
        {
          breakpoint: 1200,
          settings: { slidesToShow: 2 }
        },
        {
          breakpoint: 992,
          settings: { slidesToShow: 2 }
        },
        {
          breakpoint: 768,
          settings: { slidesToShow: 2 }
        },
        {
          breakpoint: 0,
          settings: { slidesToShow: 2 }
        }
      ]
    });

    // Project style 1 - Hover active
    if ($(".project-two__box li").length) {
      $(".project-two__box li").each(function () {
        let self = $(this);

        self.on("mouseenter", function () {
          $(".project-two__box li").removeClass("active");
          $(this).addClass("active");
        });
      });
    }

    // Project style 1 carousel
    $(".project-two__carousel").owlCarousel({
      loop: true,
      autoplay: true,
      margin: 0,
      nav: false,
      dots: true,
      smartSpeed: 500,
      autoplayTimeout: 10000,
      responsive: {
        0: { items: 1 },
        768: { items: 1 },
        992: { items: 1 },
        1200: { items: 1 }
      }
    });

    // Project style 3 carousel
    $(".project-there__carousel").owlCarousel({
      loop: true,
      autoplay: true,
      margin: 0,
      nav: true,
      navText: [
        '<i class="fa-solid fa-angle-left"></i>',
        '<i class="fa-solid fa-angle-right"></i>'
      ],
      dots: false,
      smartSpeed: 500,
      autoplayTimeout: 10000,
      responsive: {
        0: { items: 1 },
        768: { items: 1 },
        992: { items: 1 },
        1200: { items: 1 }
      }
    });

    // Testimonial 2
    $(".tes2-slider").owlCarousel({
      loop: true,
      autoplay: true,
      margin: 0,
      nav: false,
      dots: true,
      smartSpeed: 500,
      autoplayTimeout: 10000,
      responsive: {
        0: { items: 1 },
        768: { items: 1 },
        992: { items: 1 },
        1200: { items: 1 }
      }
    });

    // Testimonial 1
    $(".tes1-slider").slick({
      autoplay: true,
      autoplaySpeed: 1500,
      slidesToShow: 2,
      arrows: true,
      centerMode: false,
      prevArrow: $(".testimonial-prev-arrow1"),
      nextArrow: $(".testimonial-next-arrow1"),
      draggable: true,
      centerPadding: "40px",
      dots: false,
      responsive: [
        {
          breakpoint: 769,
          settings: {
            arrows: false,
            centerMode: true,
            centerPadding: "40px",
            slidesToShow: 2
          }
        },
        {
          breakpoint: 480,
          settings: {
            arrows: false,
            centerMode: true,
            centerPadding: "40px",
            slidesToShow: 1
          }
        }
      ]
    });

    // Service 7 - Case slider
    $(".case7-slider").slick({
      autoplay: true,
      autoplaySpeed: 1500,
      slidesToShow: 3,
      arrows: true,
      centerMode: false,
      prevArrow: $(".case7-prev-arrow1"),
      nextArrow: $(".case7-next-arrow1"),
      draggable: true,
      centerPadding: "40px",
      dots: false,
      responsive: [
        {
          breakpoint: 769,
          settings: {
            arrows: false,
            centerMode: true,
            centerPadding: "40px",
            slidesToShow: 2
          }
        },
        {
          breakpoint: 480,
          settings: {
            arrows: false,
            centerMode: true,
            centerPadding: "40px",
            slidesToShow: 1
          }
        }
      ]
    });

    // Service 7 - Service slider
    $(".service7-slider").slick({
      autoplay: true,
      autoplaySpeed: 1500,
      slidesToShow: 3,
      arrows: true,
      centerMode: false,
      prevArrow: $(".service7-prev-arrow1"),
      nextArrow: $(".service7-next-arrow1"),
      draggable: true,
      centerPadding: "40px",
      dots: false,
      responsive: [
        {
          breakpoint: 769,
          settings: {
            arrows: false,
            centerMode: true,
            centerPadding: "40px",
            slidesToShow: 2
          }
        },
        {
          breakpoint: 480,
          settings: {
            arrows: false,
            centerMode: true,
            centerPadding: "40px",
            slidesToShow: 1
          }
        }
      ]
    });

    // Testimonial 4
    $(".tes4-slider").slick({
      slidesToShow: 3,
      arrows: true,
      centerMode: false,
      prevArrow: $(".testimonial-prev-arrow1"),
      nextArrow: $(".testimonial-next-arrow1"),
      draggable: true,
      centerPadding: "40px",
      dots: false,
      responsive: [
        {
          breakpoint: 769,
          settings: {
            arrows: false,
            centerMode: true,
            centerPadding: "40px",
            slidesToShow: 2
          }
        },
        {
          breakpoint: 480,
          settings: {
            arrows: false,
            centerMode: true,
            centerPadding: "40px",
            slidesToShow: 1
          }
        }
      ]
    });

    // Testimonial 6
    $(".tes6-slider").slick({
      slidesToShow: 3,
      arrows: true,
      centerMode: false,
      autoplay: true,
      autoplaySpeed: 2000,
      prevArrow: $(".tes6-next-arrow"),
      nextArrow: $(".tes6-prev-arrow"),
      draggable: true,
      fade: false,
      responsive: [
        {
          breakpoint: 769,
          settings: {
            arrows: false,
            centerMode: false,
            centerPadding: "40px",
            slidesToShow: 1
          }
        },
        {
          breakpoint: 480,
          settings: {
            arrows: false,
            centerMode: false,
            centerPadding: "40px",
            slidesToShow: 1
          }
        }
      ]
    });

    // Testimonial gallery
    $(".slider-galeria").slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: true,
      infinite: false,
      asNavFor: ".slider-galeria-thumbs",
      prevArrow: $(".testimonial-next-arrow2"),
      nextArrow: $(".testimonial-prev-arrow2")
    });

    $(".slider-galeria-thumbs").slick({
      slidesToShow: 4,
      slidesToScroll: 1,
      arrows: true,
      asNavFor: ".slider-galeria",
      vertical: true,
      verticalSwiping: true,
      focusOnSelect: true,
      infinite: false,
      prevArrow: $(".testimonial-next-arrow2"),
      nextArrow: $(".testimonial-prev-arrow2")
    });

    // Testimonial 8
    $(".tes8-slider").slick({
      slidesToShow: 1,
      arrows: true,
      centerMode: false,
      loop: true,
      autoplay: true,
      autoplaySpeed: 2000,
      prevArrow: $(".tes8-next-arrow"),
      nextArrow: $(".tes8-prev-arrow"),
      draggable: true,
      fade: false,
      responsive: [
        {
          breakpoint: 769,
          settings: {
            arrows: false,
            centerMode: false,
            centerPadding: "40px",
            slidesToShow: 1
          }
        },
        {
          breakpoint: 480,
          settings: {
            arrows: false,
            centerMode: false,
            centerPadding: "40px",
            slidesToShow: 1
          }
        }
      ]
    });



    /* ==========================================
       HOMEPAGE HERO - PREMIUM TEXT ANIMATION
    ========================================== */

    const heroSlider = $(".hero10-sliders");

    if (heroSlider.length) {

      $(".hero10-btns").hide();

      if (heroSlider.hasClass("slick-initialized")) {
        heroSlider.slick("unslick");
      }

      const heroSlides = heroSlider.find(".hero10-single");

      heroSlides.hide().first().show();

      const heroContent = heroSlides.first().find(".main-heading");

      if (heroContent.length && typeof gsap !== "undefined") {

        const textElements = heroContent.children(
          ".span, h1, p, .button"
        );

        gsap.killTweensOf(textElements);

        gsap.set(textElements, {
          opacity: 0,
          x: -35,
          visibility: "visible"
        });


        gsap.to(textElements, {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.08,
          delay: 0.1,
          ease: "power2.out",
          onComplete: function () {
            gsap.set(textElements, {
              opacity: 1,
              clearProps: "transform"
            });
          }
        });

      }
    }


    // Hover to active
    $(".cs_hover_active").hover(function () {
      $(this).addClass("active").siblings().removeClass("active");
    });

    // AOS animation - Play only once
    if (typeof AOS !== "undefined") {
      AOS.init({
        offset: 100,
        duration: 400,
        easing: "ease-in-out",
        anchorPlacement: "top-bottom",
        disable: "mobile",
        once: true,
        mirror: false
      });
    }

    // Video popup
    if ($(".play-btn").length > 0) {
      $(".play-btn").magnificPopup({
        type: "iframe"
      });
    }

    // Page progress
    var progressPath = document.querySelector(".progress-wrap path");

    if (progressPath) {

      var pathLength = progressPath.getTotalLength();

      progressPath.style.transition =
        progressPath.style.WebkitTransition = "none";

      progressPath.style.strokeDasharray =
        pathLength + " " + pathLength;

      progressPath.style.strokeDashoffset = pathLength;

      progressPath.getBoundingClientRect();

      progressPath.style.transition =
        progressPath.style.WebkitTransition =
        "stroke-dashoffset 10ms linear";

      var updateProgress = function () {
        var scroll = $(window).scrollTop();
        var height = $(document).height() - $(window).height();

        if (height > 0) {
          var progress = pathLength - (scroll * pathLength) / height;
          progressPath.style.strokeDashoffset = progress;
        }
      };

      updateProgress();
      $(window).on("scroll", updateProgress);

      var offset = 50;
      var duration = 550;

      $(window).on("scroll", function () {
        if ($(this).scrollTop() > offset) {
          $(".progress-wrap").addClass("active-progress");
        } else {
          $(".progress-wrap").removeClass("active-progress");
        }
      });

      $(".progress-wrap").on("click", function (event) {
        event.preventDefault();
        $("html, body").animate({ scrollTop: 0 }, duration);
        return false;
      });
    }

    // Product colors
    const colors = $(".accordion1 .accordion-item");

    colors.on("click", function () {
      $(".accordion1 .accordion-item").removeClass("active");
      $(this).addClass("active");
    });

  });


  // Preloader
  $(window).on("load", function () {
    setTimeout(function () {
      $(".preloader").fadeOut(500);
    }, 500);
  });


  // ==========================================
  // TEXT EFFECT ANIMATION - STYLE 1
  // ==========================================

  if ($(".text-anime-style-1").length) {

    let animatedTextElements =
      document.querySelectorAll(".text-anime-style-1");

    animatedTextElements.forEach((element) => {

      let animationSplitText = new SplitText(element, {
        type: "chars, words"
      });

      gsap.from(animationSplitText.words, {
        duration: 1,
        delay: 0.5,
        x: 20,
        autoAlpha: 0,
        stagger: 0.05,
        scrollTrigger: {
          trigger: element,
          start: "top 85%",
          toggleActions: "play none none none",
          once: true
        }
      });

    });
  }


  // ==========================================
  // TEXT EFFECT ANIMATION - STYLE 2
  // ==========================================

  if ($(".text-anime-style-2").length) {

    let animatedTextElements =
      document.querySelectorAll(".text-anime-style-2");

    animatedTextElements.forEach((element) => {

      let animationSplitText = new SplitText(element, {
        type: "chars, words"
      });

      gsap.from(animationSplitText.chars, {
        duration: 1,
        delay: 0.5,
        x: 20,
        autoAlpha: 0,
        stagger: 0.05,
        ease: "power2.out",
        scrollTrigger: {
          trigger: element,
          start: "top 85%",
          toggleActions: "play none none none",
          once: true
        }
      });

    });
  }


  // ==========================================
  // TEXT EFFECT ANIMATION - STYLE 3
  // ==========================================

  if ($(".text-anime-style-3").length) {

    let animatedTextElements =
      document.querySelectorAll(".text-anime-style-3");

    animatedTextElements.forEach((element) => {

      if (element.animation) {
        element.animation.progress(1).kill();

        if (element.split) {
          element.split.revert();
        }
      }

      element.split = new SplitText(element, {
        type: "lines,words,chars",
        linesClass: "split-line"
      });

      gsap.set(element, {
        perspective: 400
      });

      gsap.set(element.split.chars, {
        opacity: 0,
        x: 50
      });

      element.animation = gsap.to(element.split.chars, {
        x: 0,
        y: 0,
        rotateX: 0,
        opacity: 1,
        duration: 1,
        ease: "back.out(1.7)",
        stagger: 0.02,
        scrollTrigger: {
          trigger: element,
          start: "top 95%",
          toggleActions: "play none none none",
          once: true
        }
      });

    });
  }

})(jQuery);


// ==========================================
// RIPPLE BUTTON EFFECT
// ==========================================

const rippleBtns = document.getElementsByClassName("ripple");

function createRipple(event) {

  let ripples = document.createElement("span");

  let x = event.clientX - event.target.getBoundingClientRect().left;
  let y = event.clientY - event.target.getBoundingClientRect().top;

  ripples.style.left = x + "px";
  ripples.style.top = y + "px";

  event.target.appendChild(ripples);

  let clearTimeoutHandle = setTimeout(() => {
    ripples.remove();
  }, 1000);

  event.target.addEventListener("mouseout", function () {
    clearTimeout(clearTimeoutHandle);
    ripples.remove();
  });
}

for (let i = 0; i < rippleBtns.length; i++) {
  rippleBtns[i].addEventListener("mouseover", createRipple);
}


// ==========================================
// LINE PROGRESS BARS
// ==========================================

if ($("#progress1").length) {
  $("#progress1").LineProgressbar({
    percentage: 100
  });
}

if ($("#progress2").length) {
  $("#progress2").LineProgressbar({
    percentage: 98
  });
}

if ($("#progress3").length) {
  $("#progress3").LineProgressbar({
    percentage: 97
  });
}


// ==========================================
// REVEAL IMAGE ANIMATION - PLAY ONLY ONCE
// ==========================================

if ($(".reveal").length && typeof gsap !== "undefined") {

  gsap.registerPlugin(ScrollTrigger);

  const revealContainers = document.querySelectorAll(".reveal");

  revealContainers.forEach((container) => {

    const image = container.querySelector("img");

    if (!image) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top 85%",
        toggleActions: "play none none none",
        once: true
      }
    });

    tl.set(container, {
      autoAlpha: 1
    });

    tl.from(container, {
      duration: 1.2,
      xPercent: -100,
      ease: "power2.out"
    });

    tl.from(image, {
      duration: 1.2,
      xPercent: 100,
      scale: 1.2,
      ease: "power2.out"
    }, "-=1.2");

  });
}
