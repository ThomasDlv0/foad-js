import { cars } from "./cars.js";
import { renderCard } from "./renderCard.js";

export const initListing = () => {
    const list = document.getElementById("list");
    const count = document.getElementById("count");
    const sort = document.getElementById("sort");

    let page = 0;
    const perPage = 4;

    function sortCars() {
        const copy = cars.slice();
        if (sort.value === "desc") copy.sort((a, b) => b.price - a.price);
        else copy.sort((a, b) => a.price - b.price);
        return copy;
    }

    function loadNext() {
        const ordered = sortCars();
        const start = page * perPage;
        const slice = ordered.slice(start, start + perPage);
        slice.forEach(car => list.appendChild(renderCard(car)));
        page++;
        count.textContent = list.children.length;
        if (list.children.length >= ordered.length) window.removeEventListener("scroll", onScroll);
    }

    function onScroll() {
        if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
            loadNext();
        }
    }

    loadNext();
    window.addEventListener("scroll", onScroll);

    sort.addEventListener("change", () => {
        page = 0;
        list.innerHTML = "";
        loadNext();
    });
}
