import { navbar } from "./libs/navbar.js";
import { initHero } from "./libs/hero.js";
import { initListing } from "./libs/listing.js";

document.addEventListener("DOMContentLoaded", function () {
    navbar();
    initHero();
    initListing();
});
