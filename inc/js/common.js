    
    function openNav() {

        document.getElementById("myNav").classList.add('open');
        document.querySelector(".header").classList.add('open');
        document.querySelector("body").classList.add('none_scroll');

        $('.hbgOpen').addClass('active');
        $('.hbgClose').addClass('active');

    };

    function closeNav() {

        document.getElementById("myNav").classList.remove('open');
        document.querySelector(".header").classList.remove('open');
        document.querySelector("body").classList.remove('none_scroll');
    
        $('.hbgOpen').css('opacity','1');
        $('.hbgOpen').removeClass('active');
        $('.hbgClose').removeClass('active');
    }       



    // $(document).ready(function () {


    //     var previousScroll;
    //     var windowScroll = window.pageYOffset || document.documentElement.scrollTop;

    //     $(".header").removeClass("down")

    //     $(window).scroll(function () {
    //         var currentScroll = $(this).scrollTop();
    //         previousScroll = currentScroll;

    //         if (currentScroll > previousScroll) {
    //             $(".header").addClass("down")
    //         } else {
    //             $(".header").removeClass("down")
    //         }


    //         if (window.scrollY <= 0) {
    //             $(".header").addClass("top")
    //         } else {
    //             $(".header").removeClass("top")
    //         }

    //     });

    //     if (window.scrollY <= 0) {
    //         $(".header").addClass("top")
    //     } else {
    //         $(".header").removeClass("top")
    //     }



    // });

