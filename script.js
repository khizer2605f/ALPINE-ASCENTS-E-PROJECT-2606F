
// MOBILE MENU
var menuToggle = document.getElementById("menuToggle");
var menuClose = document.getElementById("menuClose");
var sideMenu = document.getElementById("sideMenu");
var menuOverlay = document.getElementById("menuOverlay");

function openMenu() {
    sideMenu.classList.add("open");
    menuOverlay.classList.add("show");
    document.body.style.overflow = "hidden";
}

function closeMenu() {
    sideMenu.classList.remove("open");
    menuOverlay.classList.remove("show");
    document.body.style.overflow = "";
}

if (menuToggle) {
    menuToggle.addEventListener("click", openMenu);
}

if (menuClose) {
    menuClose.addEventListener("click", closeMenu);
}

if (menuOverlay) {
    menuOverlay.addEventListener("click", closeMenu);
}

document.querySelectorAll(".side-menu a").forEach(function(link) {
    link.addEventListener("click", closeMenu);
});


// VISITOR COUNTER
var visitorCount = localStorage.getItem("alpineAscentsVisits");

if (visitorCount === null) {
    visitorCount = 1;
} else {
    visitorCount = Number(visitorCount) + 1;
}

localStorage.setItem("alpineAscentsVisits", visitorCount);

var visitorElement = document.getElementById("visitorCount");

if (visitorElement) {
    visitorElement.innerText = visitorCount;
}


// LIVE DATE AND TIME
function updateDateTime() {
    var dateElement = document.getElementById("liveDateTime");

    if (dateElement) {
        var now = new Date();

        dateElement.innerText = now.toLocaleDateString("en-PK", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }) + " | " + now.toLocaleTimeString("en-PK");
    }
}

updateDateTime();
setInterval(updateDateTime, 1000);


// TICKER DUPLICATION FOR CONTINUOUS ANIMATION
var tickerContent = document.querySelector(".ticker-content");

if (tickerContent) {
    tickerContent.innerHTML = tickerContent.innerHTML + tickerContent.innerHTML;
}


// SCROLL REVEAL ANIMATION
var revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    var revealObserver = new IntersectionObserver(function(entries, observer) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(function(element) {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach(function(element) {
        element.classList.add("visible");
    });

}


// BACK TO TOP BUTTON
var backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function() {

    if (backToTop) {

        if (window.scrollY > 400) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }

    }

});

if (backToTop) {
    backToTop.addEventListener("click", function() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


// ACTIVE NAVIGATION
var allNavLinks = document.querySelectorAll(".desktop-menu a, .side-menu a");

allNavLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        allNavLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        var sameLinks = document.querySelectorAll(
            '.desktop-menu a[href="' + link.getAttribute("href") + '"], ' +
            '.side-menu a[href="' + link.getAttribute("href") + '"]'
        );

        sameLinks.forEach(function(item) {
            item.classList.add("active");
        });

    });

});


// GEOLOCATION
var locateButton = document.getElementById("locateMe");
var mapStatus = document.getElementById("mapStatus");
var liveLocation = document.getElementById("liveLocation");
var tickerLocation = document.getElementById("tickerLocation");
var locationMap = document.getElementById("locationMap");

if (locateButton) {

    locateButton.addEventListener("click", function() {

        if (!navigator.geolocation) {

            mapStatus.innerText = "Your browser does not support location services.";
            return;

        }

        mapStatus.innerText = "Finding your location...";
        locateButton.disabled = true;
        locateButton.innerHTML = '<i class="bi bi-hourglass-split"></i> Finding Location';

        navigator.geolocation.getCurrentPosition(

            function(position) {

                var latitude = position.coords.latitude;
                var longitude = position.coords.longitude;

                var mapUrl = "https://www.google.com/maps?q=" +
                    latitude + "," + longitude + "&output=embed";

                if (locationMap) {
                    locationMap.src = mapUrl;
                }

                if (mapStatus) {
                    mapStatus.innerText = "Your location has been found.";
                }

                if (liveLocation) {
                    liveLocation.innerText =
                        "Latitude: " + latitude.toFixed(4) +
                        " | Longitude: " + longitude.toFixed(4);
                }

                if (tickerLocation) {
                    tickerLocation.innerText =
                        "Your location: " + latitude.toFixed(3) +
                        ", " + longitude.toFixed(3);
                }

                locateButton.disabled = false;
                locateButton.innerHTML = '<i class="bi bi-check-circle"></i> Location Found';

            },

            function(error) {

                if (mapStatus) {
                    mapStatus.innerText =
                        "Location could not be accessed. Please allow location permission.";
                }

                if (liveLocation) {
                    liveLocation.innerText = "Location permission not available.";
                }

                locateButton.disabled = false;
                locateButton.innerHTML = '<i class="bi bi-geo-alt"></i> Try Again';

            },

            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }

        );

    });

}


// CLOSE MENU WITH ESCAPE KEY
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeMenu();
    }

});
