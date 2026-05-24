const services = {

    Contact:{
        icon:"/Social Logos/JJ's Logo.png",
        title:"Contact Us",
        description:"Get in touch with us for a free consultation.",
        features:[
            "Cell: (970)779-2984",
            "E-Mail: jjsrenovatioss@gmail.com"
        ]
    },

    Remodeling:{
        icon:"",
        title:"Home Remodeling",
        description:"Complete home remodeling solutions tailored to your lifestyle.",
        features:[
            "Kitchen Renovations",
            "Bathroom Remodeling",
            "Open Floor Plans",
            "Lighting Upgrades"
        ]
    },

    Bathroom:{
        icon:"",
        title:"Bathroom Renovations",
        description:"Luxury bathroom remodeling designed to elevate comfort and functionality.",
        features:[
            "Walk-In Showers",
            "Custom Vanities",
            "Tile Installation",
            "Luxury Fixtures"
        ]
    },

    Kitchen:{
        icon:"",
        images:[
            "/images/Kitchen_IslandV1.png",
            "/images/Kitchen_IslandV2.png",
        ],

        title:"Kitchen Remodeling",
        description:"Custom kitchen designs that bring style and functionality.",
        features:[
            "Custom Cabinets",
            "Countertops",
            "Kitchen Islands",
            "Backsplashes"
        ]
    },

    Basement:{
        icon:"",
        title:"Basement Finishing",
        description:"Transform your basement into usable living space.",
        features:[
            "Entertainment Rooms",
            "Home Offices",
            "Custom Storage"
        ]
    },

    Drywall:{
        icon:"",
        title:"Drywall Services",
        description:"Expert drywall installation and repair.",
        features:[
            "Drywall Installation",
            "Patch Repairs",
            "Texture Matching"
        ]
    },

    Decks:{
        icon:"",
        title:"Custom Decks",
        description:"Custom decks built for durability.",
        features:[
            "Wood Decking",
            "Composite Decks",
            "Outdoor Lighting"
        ]
    },

    Flooring:{
        icon:"",
        title:"Tile & Flooring",
        description:"Professional tile and flooring installation.",
        features:[
            "Tile Installation",
            "Hardwood Flooring",
            "Vinyl Flooring"
        ]
    }

};

let currentImage = 0;
let currentImages = [];
function openPopup(service){

    currentService = serviceKeys.indexOf(service);

    const data = services[service];

    if(data.icon.startsWith("/")){

    document.getElementById("popupIcon").innerHTML =
    `<img src="${data.icon}" alt="" class="popup-img-icon">`;

}else{

    document.getElementById("popupIcon").innerHTML =
    `<div class="popup-emoji-icon">${data.icon}</div>`;

}

    document.getElementById("popupTitle").innerHTML = data.title;

    document.getElementById("popupDescription").innerHTML = data.description;

    const featureList = document.getElementById("featureList");

    featureList.innerHTML = "";

    data.features.forEach(feature => {

        featureList.innerHTML += `
            <li>
                <span class="check">✓</span>
                ${feature}
            </li>
        `;

    });
    currentImages = data.images;
    currentImage = 0;

    document.getElementById("popupImage").src=currentImages[currentImage];
    document.getElementById("popup").style.display = "flex";
}

function closePopup(){

    document.getElementById("popup").style.display = "none";

}
/* =========================
   NEXT IMAGE
========================= */

function nextImage(){

    currentImage++;

    if(currentImage >= currentImages.length){
        currentImage = 0;
    }

    document.getElementById("popupImage").src =
        currentImages[currentImage];
}

/* =========================
   PREVIOUS IMAGE
========================= */

function prevImage(){

    currentImage--;

    if(currentImage < 0){
        currentImage = currentImages.length - 1;
    }

    document.getElementById("popupImage").src =
        currentImages[currentImage];
}


let lastScroll = 0;

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    const currentScroll = window.pageYOffset;

    // SCROLLING DOWN
    if(currentScroll > lastScroll){

        header.classList.add("hide");

    }

    // SCROLLING UP
    else{

        header.classList.remove("hide");

    }

    lastScroll = currentScroll;

});

const dots = document.querySelectorAll(".dot");
const serviceKeys = [
    "Remodeling",
    "Bathroom",
    "Kitchen",
    "Basement",
    "Drywall",
    "Decks",
    "Flooring",
    "Contact"
];
let currentService = 0;
const totalServices = serviceKeys.length;

/* =========================
   UPDATE ACTIVE DOT
========================= */

function updateDots(){

    dots.forEach((dot, index) => {

        dot.classList.remove("active");

        if(index === currentService){
            dot.classList.add("active");
        }

    });

}

/* =========================
   NEXT SERVICE
========================= */

function nextService(){

    currentService++;

    if(currentService >= totalServices){
        currentService = 0;
    }

    const nextKey = serviceKeys[currentService];

    openPopup(nextKey);

    updateDots();

}

/* =========================
   PREVIOUS SERVICE
========================= */

function prevService(){

    currentService--;

    if(currentService < 0){
        currentService = totalServices - 1;
    }

    const prevKey = serviceKeys[currentService];

    openPopup(prevKey);

    updateDots();

}