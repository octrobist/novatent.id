jQuery(document).ready(function ($) {
  /***--------  mobile-nav   ------- ***/
  $('.mobile-nav .menu-item-has-children').on('click', function (event) {
    $(this).toggleClass('active');
    event.stopPropagation();
  });

  $('#mobile-menu').click(function () {
    $(this).toggleClass('open');
    $('#mobile-nav').toggleClass('open');
  });

  $('#desktop-menu').click(function () {
    $(this).toggleClass('open');
    $('.desktop-menu').toggleClass('open');
  });

  $('#res-cross').click(function () {
    $('#mobile-nav').removeClass('open');
    $('#mobile-menu').removeClass('open')
  });
});
/***--------  search-box   ------- ***/
if (jQuery('.search-box-outer').length) {
  jQuery('.search-box-outer').on('click', function () {
    jQuery('body').addClass('search-active');
  });
  jQuery('.close-search').on('click', function () {
    jQuery('body').removeClass('search-active');
  });
}


// 

function inVisible(element) {
  //Checking if the element is
  //visible in the viewport
  var WindowTop = $(window).scrollTop();
  var WindowBottom = WindowTop + $(window).height();
  var ElementTop = element.offset().top;
  var ElementBottom = ElementTop + element.height();
  //animating the element if it is
  //visible in the viewport
  if ((ElementBottom <= WindowBottom) && ElementTop >= WindowTop)
    animate(element);
}

function animate(element) {
  //Animating the element if not animated before
  if (!element.hasClass('ms-animated')) {
    var maxval = element.data('max');
    var html = element.html();
    element.addClass("ms-animated");
    $({
      countNum: element.html()
    }).animate({
      countNum: maxval
    }, {
      //duration 5 seconds
      duration: 5000,
      easing: 'linear',
      step: function () {
        element.html(Math.floor(this.countNum) + html);
      },
      complete: function () {
        element.html(this.countNum + html);
      }
    });
  }

}

//When the document is ready
$(function () {
  $(window).scroll(function () {
    $("h2[data-max]").each(function () {
      inVisible($(this));
    });
  })
});

function inVisible(element) {
  var WindowTop = $(window).scrollTop();
  var WindowBottom = WindowTop + $(window).height();
  var ElementTop = element.offset().top;
  var ElementBottom = ElementTop + element.height();
  if ((ElementBottom <= WindowBottom) && ElementTop >= WindowTop)
    animate(element);
}

function animate(element) {
  if (!element.hasClass('ms-animated')) {
    var maxval = element.data('max');
    var html = element.html();
    element.addClass("ms-animated");
    $({
      countNum: element.html()
    }).animate({
      countNum: maxval
    }, {
      duration: 5000,
      easing: 'linear',
      step: function () {
        element.html(Math.floor(this.countNum) + html);
      },
      complete: function () {
        element.html(this.countNum + html);
      }
    });
  }

}
$(function () {
  $(window).scroll(function () {
    $("h2[data-max]").each(function () {
      inVisible($(this));
    });
  })
});

// count end

if (typeof Swiper !== 'undefined') {
  var swiper = new Swiper(".hero-one-slider", {
    slidesPerView: 1,
    loop: true,
    speed: 1000,
    freeMode: true,
    effect: "fade",
    autoplay: {
      delay: 3000,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
  });
  var swiper = new Swiper(".hero-two-slider", {
    slidesPerView: 1,
    loop: true,
    speed: 1000,
    freeMode: true,
    effect: "fade",
    autoplay: {
      delay: 3000,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
  });

  var swiper = new Swiper(".hero-three-slider", {
    slidesPerView: 1,
    loop: true,
    speed: 1000,
    freeMode: true,
    grabCursor: true,
    effect: "fade",
    autoplay: {
      delay: 3000,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
  });
  var swiper = new Swiper(".flip-img", {
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: "auto",
    speed: 1000,
    coverflowEffect: {
      rotate: 50,
      stretch: 0,
      depth: 100,
      modifier: 1,
      slideShadows: true,
    },
    autoplay: {
      delay: 3000,
    },
    pagination: {
      el: ".swiper-pagination",
    },
  });
  var swiper = new Swiper(".innovative-slider", {

    slidesPerView: 1,
    loop: true,
    speed: 1000,
    freeMode: true,
    grabCursor: true,
    effect: "creative",
    autoplay: {
      delay: 3000,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    creativeEffect: {
      prev: {
        shadow: true,
        translate: ["-20%", 0, -1],
      },
      next: {
        translate: ["100%", 0, 0],
      },
    }
  });
  var swiper = new Swiper(".visit-slider", {
    slidesPerView: 3,
    spaceBetween: 30,
    loop: true,
    speed: 1000,
    freeMode: true,
    centeredSlides: true,
    autoplay: {
      delay: 3000,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    breakpoints: {
      1: {
        slidesPerView: 1,
      },
      500: {
        slidesPerView: 1,
      },
      992: {
        slidesPerView: 3,
      },
    },
  });
  var swiper = new Swiper(".testimonial-slider", {
    slidesPerView: 1,
    loop: true,
    speed: 1000,
    freeMode: true,
    autoplay: {
      delay: 3000,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
  });
  var swiper = new Swiper(".blog-slider", {
    slidesPerView: 2,
    loop: true,
    speed: 1000,
    spaceBetween: 20,
    freeMode: true,
    autoplay: {
      delay: 3000,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      1: {
        slidesPerView: 1,
      },
      556: {
        slidesPerView: 2,
      },
    },
  });
  var swiper = new Swiper(".company-slider", {
    slidesPerView: 4,
    spaceBetween: 30,
    loop: true,
    speed: 1000,
    freeMode: true,
    autoplay: {
      delay: 3000,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    breakpoints: {
      1: {
        slidesPerView: 1,
      },
      556: {
        slidesPerView: 2,
      },
      992: {
        slidesPerView: 3,
      },
      1200: {
        slidesPerView: 4,
      },
    },
  });
  var swiper = new Swiper(".mySwiper", {
    slidesPerView: 4,
    spaceBetween: 30,
    loop: true,
    speed: 1000,
    freeMode: true,
    autoplay: {
      delay: 2000,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      10: {
        slidesPerView: 1,
      },
      480: {
        slidesPerView: 2,
      },
      768: {
        slidesPerView: 3,
      },
      1200: {
        slidesPerView: 4,
      },
    },
  });
}

/*************  accordion-item ****************/

$('.accordion-item .heading').on('click', function (e) {
  e.preventDefault();

  if ($(this).closest('.accordion-item').hasClass('active')) {
    $('.accordion-item').removeClass('active');
  } else {
    $('.accordion-item').removeClass('active');

    $(this).closest('.accordion-item').addClass('active');
  }
  var $content = $(this).next();
  $content.slideToggle(100);
  $('.accordion-item .content').not($content).slideUp('fast');
});

// end


//  progress_bar

$(document).ready(function () {
  progress_bar();
});

function progress_bar() {
  var speed = 30;
  var items = $('.progress_bar').find('.progress_bar_item');

  items.each(function () {
    var item = $(this).find('.progress');
    var itemValue = item.data('progress');
    var i = 0;
    var value = $(this);

    var count = setInterval(function () {
      if (i <= itemValue) {
        var iStr = i.toString();
        item.css({
          'width': iStr + '%'
        });
        value.find('.item_value').html(iStr + '%');
      }
      else {
        clearInterval(count);
      }
      i++;
    }, speed);
  });
}


$(".wwb-ul li").hover(function () {
  $(".wwb-ul li").removeClass("active");
  $(this).addClass("active");
});

function scrollTopPercentage() {
  const scrollPercentage = () => {
    const scrollTopPos = document.documentElement.scrollTop;
    const calcHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollValue = Math.round((scrollTopPos / calcHeight) * 100);
    const scrollElementWrap = $("#scroll-percentage");

    scrollElementWrap.css("background", `conic-gradient( #fff ${scrollValue}%, #000 ${scrollValue}%)`);

    // ScrollProgress
    if (scrollTopPos > 100) {
      scrollElementWrap.addClass("active");
    } else {
      scrollElementWrap.removeClass("active");
    }

    if (scrollValue < 99) {
      $("#scroll-percentage-value").text(`${scrollValue}%`);
    } else {
      $("#scroll-percentage-value").html('<i class="fa-solid fa-arrow-up-long"></i>');
    }
  }
  window.onscroll = scrollPercentage;
  window.onload = scrollPercentage;
  // Back to Top
  function scrollToTop() {
    document.documentElement.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }
  $("#scroll-percentage").on("click", scrollToTop);
}
scrollTopPercentage(); 
 
/*----------------------------------------------------------------------------------------------------
---------------------------------------- heading hover ----------------------------------------------
----------------------------------------------------------------------------------------------------*/


(function($) {
    function title_animation() {
    var tg_var = jQuery('.sec-title-animation');
    if (!tg_var.length) {
      return;
    }
    const quotes = document.querySelectorAll(".sec-title-animation .title-animation");

    quotes.forEach(quote => {

      //Reset if needed
      if (quote.animation) {
        quote.animation.progress(1).kill();
        quote.split.revert();
      }

      var getclass = quote.closest('.sec-title-animation').className;
      var animation = getclass.split('animation-');
      if (animation[1] == "style4") return

      quote.split = new SplitText(quote, {
        type: "lines,words,chars",
        linesClass: "split-line"
      });
      gsap.set(quote, {
        perspective: 400
      });

      // if (animation[1] == "style1") {
      //   gsap.set(quote.split.chars, {
      //     opacity: 0,
      //     y: "90%",
      //     rotateX: "-40deg"
      //   });
      // }
      if (animation[1] == "style2") {
        gsap.set(quote.split.chars, {
          opacity: 0,
          x: "50"
        });
      }
      // if (animation[1] == "style3") {
      //   gsap.set(quote.split.chars, {
      //     opacity: 0,
      //   });
      // }
      quote.animation = gsap.to(quote.split.chars, {
        scrollTrigger: {
          trigger: quote,
          start: "top 90%",
        },
        x: "0",
        y: "0",
        rotateX: "0",
        opacity: 1,
        duration: 1,
        ease: Back.easeOut,
        stagger: .02
      });
    });
  }
  ScrollTrigger.addEventListener("refresh", title_animation);
  
    
    $(window).on('load', function() {
         title_animation();
    });
 
})(window.jQuery);