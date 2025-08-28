
/* search_box가 dispaly: none;일 때 페이드인아웃 js */
/* $('.ico_search').click(function(){
    $('.visual').toggleClass('on')
    $('.search_box').fadeToggle();
}) */



/* search_box가 top: -500px;일 때 animation js */
let k = 0
$('.ico_search').click(function(){
    $('.visual').toggleClass('on')

    if(k == 0){
        $('.search_box').fadeIn(300, function(){
            $('.search_box').animate({top:'50%'}, 700);
        })
        k = 1;
    }
    else {
        k = 0
        $('.search_box').fadeOut(300, function(){
            $('.search_box').css({top:''})
        })
    }
    console.log("k =", k);
})

/* 위와 같은 효과 */
/* let k = 0
$('.ico_search').click(function(){
    $('.visual').toggleClass('on')

    k^=1;

    if(k == 1){
        $('.search_box').fadeIn(300, function(){
            $('.search_box').animate({top:'50%'}, 700);
        })
        
    }
    else {
        
        $('.search_box').fadeOut(300, function(){
            $('.search_box').css({top:''})
        })
    }
    
}) */




$('.mo_icons').html($('.icons').html());

$('.mo_nav').html($('.pc_nav').html());



//mo nav
$('.hamburger').click(function(){
    $('.mo_wrap').show()
})