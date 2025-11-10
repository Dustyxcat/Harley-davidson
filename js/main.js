$(document).ready(function(){

    var windowWidth = window.innerWidth;
    // =>브라우저 가로의 크기

    var swiper = new Swiper(".mySwiper", {
        slidesPerView: 3.17,
        spaceBetween: 20,
        centerSlides: true,
        freeMode: true,
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
    });

    // $(window).scroll(function(){
        
    //     var pageY = $(window).scrollTop();

    //     if(pageY > 0){
    //             $('.con_wrap_1').css({
    //                 bottom: 100
    //             })
    //     }else if(pageY < 0){
    //             $('.con_wrap_1').css({
    //                 bottom: -50
    //             })
    //     } //header end

    //     if(pageY > 500){
    //         $('.con_2_1').css({
    //             left: 0
    //         });
    //         $('.con_2_2').css({
    //             bottom: 0
    //         });
    //         $('.con_2_3').css({
    //             top: 0
    //         });
    //         $('.title_2 h3').css({
    //             left: 500
    //         });
    //     }else if(pageY < 500){
    //         $('.con_2_1').css({
    //             left: -200
    //         });
    //         $('.con_2_2').css({
    //             bottom: 440
    //         });
    //         $('.con_2_3').css({
    //             top: 100
    //         })
    //         $('.title_2 h3').css({
    //             left: 0
    //         });
    //     } //sec_2 end

    //     if(pageY > 1670){
    //             $('.swiper').addClass('swiper-slide_active')
    //     }else if(pageY < 1670){
    //             $('.swiper').removeClass('swiper-slide_active')
    //     } //sec_3 end

    //     if(pageY > 2400){
    //             $('.con_wrap_4 h2').css({
    //                 left: 0
    //             });
    //     }else if(pageY < 2400){
    //             $('.con_wrap_4 h2').css({
    //                 left: 500
    //             });
    //     } //sec_4 end

    //     if(pageY > 3700){
    //             $('.title_wrap_5').css({
    //                 left: '50%'
    //             });
    //     }else if( pageY < 3700){
    //             $('.title_wrap_5').css({
    //                 left: 0
    //             });
    //     } //sec_5 end

    //     if(pageY > 5100){
    //             $('.title_wrap_6').css({
    //                 top: '60%'
    //             });
    //     }else if(pageY < 5100){
    //             $('.title_wrap_6').css({
    //                 top: '40%'
    //             });
    //     } //sec_6 end

    //     if(pageY > 6240){
    //             $('.sec_7 .title').css({
    //                 left: 150
    //             });
    //             $('.con_wrap_7').css({
    //                 right: 150
    //             });
    //     }else if(pageY < 6240){
    //             $('.sec_7 .title').css({
    //                 left: -100
    //             });
    //             $('.con_wrap_7').css({
    //                 right: -100
    //             });
    //     } //sec_7 end

    // }) //scroll event end

    // $(window).resize(function(){
    //     // =>브라우저 크기가 변환 될때 실행하는 이벤트
    //     console.log("dd")
        
    //     if(windowWidth <= 500){
    //         console.log("조건만족함")
            
           

    //     }; //if pc end
        
    // }); //window resize end
        
}); //end
