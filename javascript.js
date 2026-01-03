//menu
var tombolMenu = $(".tombol-menu");
var menu = $("nav .menu ul");

function klikMenu(){
    tombolMenu.click(function(e){
        e.preventDefault();
        menu.toggleClass("aktif");  
    });
    menu.click(function(){
        menu.toggle(); 
    });
}

$(document).ready(function () {

    $(".tombol-menu").click(function (e) {
        e.preventDefault();
        $("nav .menu ul").toggleClass("aktif");
    });

    $("nav .menu ul li a").click(function () {
        $("nav .menu ul").removeClass("aktif");
    });

    // ⬇️ INI KUNCI UTAMANYA
    $(window).on("resize", function () {
        if ($(window).width() > 991) {
            $("nav .menu ul").removeClass("aktif");
        }
    });

});

//efek scroll
$(document).ready(function(){
    var scrool_pos = 0;
    $(window).scroll(function(){
        scrool_pos = $(this).scrollTop();
        if(scrool_pos > 0){
            $("nav").addClass("putih");
            $("nav img.hitam").show();
            $("nav img.putih").hide();
        } else {
            $("nav").removeClass("putih");
            $("nav img.hitam").hide();
            $("nav img.putih").show();
        }
    })
});