//jQuery DOM Ready
$(function () {

	//Search input focus on empty search submit, remove if not using search
	var sbtn = $('#search-submit'),
        sinput = $('#search-input');

	sbtn.bind('click', function (e) {

		if (sinput.val() === '') {
			sinput.focus();
			e.preventDefault();
			return;
		}

	});

    // MMenu --------------------------------------------------------------------------------------------------------------------------- //
    $("#menu").mmenu({
        "extensions": ["fx-listitems-slide", "shadow-page", "pagedim-black", "position-front", "position-right"]
    }, {
            // configuration
            offCanvas: {
                pageSelector: "#page"
            },
            classNames: {
                //fixedElements: {
                //    fixed: "fix"
                //}
            }
        });
    $("body").prepend("<a href='#mainContent' class='sr-only'>Skip to main content</a>");


    // Menu - Desktop --------------------------------------------------------------------------------------------------------------------------- //
    var nonLinkedMenuItems = document.querySelectorAll('#mainNav li.has-sub.noLink');
    Array.prototype.forEach.call(nonLinkedMenuItems, function (el, i) {
        el.querySelector('a').addEventListener("click", function (event) {
            if (this.parentNode.className == "has-sub noLink") {
                this.parentNode.className = "has-sub noLink open";
                this.setAttribute('aria-expanded', "true");
            } else {
                this.parentNode.className = "has-sub noLink";
                this.setAttribute('aria-expanded', "false");
            }
            event.preventDefault();
            return false;
        });
    });


    var linkedMenuItems = document.querySelectorAll('#mainNav li.has-sub.hasLink');
    Array.prototype.forEach.call(linkedMenuItems, function (el, i) {
        var activatingA = el.querySelector('a');
        var btn = '<button><span><i class="icofont-rounded-down"></i><span class="sr-only">show submenu for “' + activatingA.text + '”</span></span></button>';
        activatingA.insertAdjacentHTML('afterend', btn);

        el.addEventListener("mouseover", function (event) {
            this.className = "has-sub hasLink open";
            this.querySelector('a').setAttribute('aria-expanded', "true");
            this.querySelector('button').setAttribute('aria-expanded', "true");
        });

        el.addEventListener("mouseout", function (event) {
            this.className = "has-sub hasLink";
            this.querySelector('a').setAttribute('aria-expanded', "false");
            this.querySelector('button').setAttribute('aria-expanded', "false");
        });

        el.querySelector('button').addEventListener("click", function (event) {
            if (this.parentNode.className == "has-sub hasLink") {
                this.parentNode.className = "has-sub hasLink open";
                this.parentNode.querySelector('a').setAttribute('aria-expanded', "true");
                this.parentNode.querySelector('button').setAttribute('aria-expanded', "true");
            } else {
                this.parentNode.className = "has-sub hasLink";
                this.parentNode.querySelector('a').setAttribute('aria-expanded', "false");
                this.parentNode.querySelector('button').setAttribute('aria-expanded', "false");
            }
            event.preventDefault();
        });
    });


    // Header --------------------------------------------------------------------------------------------------------------------------- //
    $(window).scroll(function () {
        if ($(this).scrollTop() > 20) {
            $('header').addClass("compact");
        } else {
            $('header').removeClass("compact");
        }
    });
    if ($(this).scrollTop() > 1) {
        $('header').addClass("compact");
    }


    

    
    //Date Picker
	if ($('.datepicker').length > 0) {
        $('.datepicker').datepicker();
	}

    //Search
    $("[name=searchToggler]").click(function () {
        $('.toHide').hide();
        $(".searchBox-" + $(this).val()).show();
    });

    $(".mobileSearchToggle").click(function (e) {        
        e.preventDefault();
        $(this).find("i").toggleClass("icofont-search-1 icofont-close-line-circled");
        $(".searchBar").toggleClass("active");
        $("#target").focus();
    });

    
    // Smooth anchor scroll --------------------------------------------------------------------------------------------------------------------------- //
    $('a.top[href^="#"]').click(function () {
        $('html, body').animate({ scrollTop: 0 }, 800);
        return false;
    });

    $(window).scroll(function () {
        if ($(this).scrollTop() > 200) {
            $('.top').css("opacity", "1");
        }
        else {
            $('.top').css("opacity", "0");
        }
    });


    // Scroll To Anchor --------------------------------------------------------------------------------------------------------------------------- //
    //var headerHeight = $("header").outerHeight();
    //$('a.scroll[href^="#"]').click(function () {
    //    if (location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') && location.hostname == this.hostname) {
    //        var target = $(this.hash);
    //        target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');
    //        if (target.length) {
    //            $('html,body').animate({
    //                scrollTop: target.offset().top //- (headerHeight + 100)
    //            }, 1000);
    //            return false;
    //        }
    //    }
    //});
	
	
	if($('.openContact').length > 0 && $('#contactIframe').length>0 && $('#modalContact').length>0) {
		$('body').on('click', '.openContact', function(e){
			e.preventDefault();
			var viewportHeight = $(window).height();
			$('#contactIframe').height(viewportHeight-100+'px');
            $('#contactIframe').attr('src', $(this).attr('data-link') + "?modal=true");
			//$('#modalContact').foundation('open');

			var popup = new Foundation.Reveal($('#modalContact'));
			popup.open();

		});
    }


    // Events --------------------------------------------------------------------------------------------------------------------------- //
    $("#hpSchedule .eventsList a").attr("target","_blank");

    // Share --------------------------------------------------------------------------------------------------------------------------- //
    $("#share").jsSocials({
        shares: ["email", "twitter", "facebook", "pinterest", "stumbleupon"]
    });


    // Match Heights --------------------------------------------------------------------------------------------------------------------------- //
    //$('#hpFeatured .featured').matchHeight();
	
	
	//$('body').on('click', 'div.footerpaging a[data-control="previouspage"], div.footerpaging a[data-control="nextpage"]', function(e){
	//	console.log('paging click');
	//	$("html, body").animate({ scrollTop: 0 }, "slow");
	//});


    //Smooth Scroll
    $('a[href*="#"]')
        // Remove links that don't actually link to anything
        .not('[href="#"]')
        .not('[href="#0"]')
        .not('[href="#menu"]')
        .click(function (event) {
            // On-page links
            if (
                location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '')
                &&
                location.hostname == this.hostname
            ) {
                // Figure out element to scroll to
                var target = $(this.hash);
                target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');
                // Does a scroll target exist?
                if (target.length) {
                    // Only prevent default if animation is actually gonna happen
                    event.preventDefault();
                    $('html, body').animate({
                        scrollTop: target.offset().top - 200
                    }, 1000, function () {
                        // Callback after animation
                        // Must change focus!
                        var $target = $(target);
                        $target.focus();
                        if ($target.is(":focus")) { // Checking if the target was focused
                            return false;
                        } else {
                            $target.attr('tabindex', '-1'); // Adding tabindex for elements not focusable
                            $target.focus(); // Set focus again
                        };
                    });
                }
            }
        });


    // Animate on Scroll --------------------------------------------------------------------------------------------------------------------------- //
    AOS.init({
        //disable: 'phone'
    });
    window.addEventListener('load', function () {
        AOS.refresh();
    });

    // ADA Accordions --------------------------------------------------------------------------------------------------------------------------- //
    $('.js-accordion').accordion({});

    $('.pageContent').on('click', '.filterToggle', function (e) {
        e.preventDefault();
        $(this).find("i").toggleClass("icofont-caret-down icofont-caret-up");
        $(this).next(".control").toggleClass("active");
    });


    // Initialize foundation stuff --------------------------------------------------------------------------------------------------------------------------- //
    $(document).foundation();


    // Quick Links --------------------------------------------------------------------------------------------------------------------------- //
    $select = $("#quickLinks")  //where "xxx" is the id of your select (you'll need to add an id)
    $select.change(function () {
        //get value of select and navigate to that page
        window.location = $select.val();
    });

    $('#quickLinks').prettyDropdown({
        height: 58,
        selectedMarker: ""
    });


    //$( document ).tooltip({
    //  track: true
    //});

    //Header adjustment
    var headerHeight = 0;

    function headerHeightAdjust() {
        setTimeout(function () {
            headerHeight = $('.main-header').outerHeight();
            $("#heroWrap").css('margin-top', headerHeight);
            $(".subpage").css('margin-top', headerHeight);
        }, 150);

    }
    headerHeightAdjust();

    $(window).resize(function (e) {
        headerHeightAdjust();
    });

    var $win = $(window);

    $win.scroll(function () {
        if ($win.scrollTop() == 0) {
            headerHeightAdjust();
        }
    });


    // Scroll to anchor on load
    function scrollOnPageLoad() {
        // to top right away
        if (window.location.hash) scroll(0, 0);
        // void some browsers issue
        setTimeout(scroll(0, 0), 1);
        var hashLink = window.location.hash;
        if ($(hashLink).length) {
            $(function () {
                // *only* if we have anchor on the url
                // smooth scroll to the anchor id
                $('html, body').animate({
                    scrollTop: $(window.location.hash).offset().top - 275
                }, 1000);
            });
        }
    }
    setTimeout(function () {
        scrollOnPageLoad();
    }, 300);




    //Header Ticker
    var tickerCount = $(".siteAlertList li").length;

    if (tickerCount > 1) {
        $('.siteAlertList').ticker({
            random: false,
            finishOnHover: false,
            pauseOnHover: true,
            fade: true,
            cursorSpeed: 1,
            cursorOne: '',
            cursorTwo: '',
            fadeInSpeed: 0,
            fadeOutSpeed: 300
        });
        $('.siteAlertList').css("min-height", "43px");
    } else if (tickerCount < 1){
        $('.siteAlertList').css("min-height","0");
    } else {
        $('.siteAlertList').addClass('single');
        $('.siteAlertList').css("min-height", "43px");
    }
});



$(window).on("load", function () {
    //Masonry
    $('.masonryGallery').masonry({
        itemSelector: '.grid-item',
        columnWidth: 0,
        percentPosition: true
    });

    //Add placeholder
    setTimeout(function () {
        $("#ctct_form_0 #email_address_0").attr("placeholder", "Email Address");
    }, 2000);


    //    //Homepage animation
    //    $(document).ready(function () {
    //        ScrollReveal().reveal('#slideshow .desc', { delay: 0, duration: 500, easing: 'ease-in', distance: '25px' });
    //        ScrollReveal().reveal('#hpFeatured .cell > a', { delay: 0, duration: 500, distance: '50px', viewFactor: .95, interval: 200 });

    //        $(window).scroll(function () {
    //            if ($(document).scrollTop() > 1) {
    //                $("#hpFeatured .cell").addClass("scrolled");
    //            }
    //        });
    //    });
});