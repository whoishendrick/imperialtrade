$(document).ready(function () {

  // Side Nav
  $(".sidenav").sidenav({
    edge: "right",
  });

  // Back to top
  $(window).scroll(function () {
    if ($(this).scrollTop() > 800) {
      $("#back-to-top").addClass("show-back-to-top");
    } else {
      $("#back-to-top").removeClass("show-back-to-top");
    }
  });
  $("#back-to-top").on("click", function () {
    $("html, body").animate(
      {
        scrollTop: 0,
      },
      800
    );
    return false;
  });


  /* ---------------------------------------
        PRELOADER
    ----------------------------------------- */
  $(window).on("load", function () {
    if ($("#preloader")[0]) {
      $("#preloader")
        .delay(500)
        .fadeTo(500, 0, function () {
          $(this).remove();
        });
    }
  });

 /* ---------------------------------------
        IMAGE GRID
    ----------------------------------------- */ 
    // Optional: add a click event to each photo that displays a larger version of the image
  let photos = document.querySelectorAll('.photo');
  photos.forEach(photo => {
    photo.addEventListener('click', () => {
      const imgSrc = photo.querySelector('img').getAttribute('src');
      const overlay = document.createElement('div');
      overlay.classList.add('overlay');
      overlay.innerHTML = `<img src="${imgSrc}">`;
      document.body.appendChild(overlay);
      overlay.addEventListener('click', () => {
        overlay.remove();
      });
    });
  });


  /*------------------
        Background set
    --------------------*/
  $(".set-bg").each(function () {
    var bg = $(this).data("setbg");
    $(this).css("background-image", "url(" + bg + ")");
  });

  /*------------------
        Testimonials
    --------------------*/
  $("#testimonial-slider").owlCarousel({
    items: 1,
    navigation: false,
    pagination: true,
    autoplay: false,
    navText: [
      '<i class="material-icons">skip_previous</i>',
      '<i class="material-icons">skip_next</i>',
    ],
    margin: 10,
    nav: true,
    dots: false,
    loop: true,
  });

});

/*------------------
      Copyright Year
  --------------------*/
  var date = new Date();
  var year = date.getFullYear();
  document.getElementById("year").innerHTML = year;
