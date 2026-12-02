$(window).ready(function(){
  alert('It is working!!!')
});



$('#btn').click(function(){
    console.log($('#h1').text());
    $('#h1').text('Ky eshte grupi');
    $('#h1').append('1930B');
})

$('#btn2').on('click'  , function(){
    console.log('Second button is clicked');
})

$('#myDiv').click(function(){
    $(this).addClass('clicked');
})
.find('span')
.attr('title','Hover over me');




$("#btn3").click(function(){
    //$(".hidden").show();
    //$(".hidden").show(300);
    $(".hidden").hide();
});

$("btn4").click(function(){
    $(".hidden").hide();
});


$('#square').click(function(){

    $('#square').animate({
        'width': '200px',
        'height':'200px'
    });
});


$('.testing').click(function(){

    $('.testing').animate({
        'left': '+=50px',
        'opacity': 0.25 ,
        'fontsize': '30px'
    },
     300,
    function(){
        console.log("Animation is complete");
    }

    );
});