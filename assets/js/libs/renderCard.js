export const renderCard = (car) => {
    const card = document.createElement("article");
    card.className = "car-card";


    const media = document.createElement("div");
    media.className = "car-media";

    const prev = document.createElement("button");
    prev.textContent = "◀";

    const next = document.createElement("button");
    next.textContent = "▶";

    const img = document.createElement("img");
    img.src = car.images[0];
    img.alt = car.name;

    let index = 0;

    prev.addEventListener("click", () => {
        index = (index - 1 + car.images.length) % car.images.length;
        img.src = car.images[index];
    });


    next.addEventListener("click", () => {
        index = (index + 1) % car.images.length;
        img.src = car.images[index];
    });

    media.append(prev, img, next);


    const info = document.createElement("div");
    info.className = "car-info";

    info.innerHTML = `
    <h3>${car.name}</h3>
    <p>${car.details}</p>
  `;

    const cta = document.createElement("div");
    cta.className = "car-cta";

    const price = document.createElement("div");
    price.className = "price";
    price.textContent = `${car.price} € - ${car.agency}`;

    const btn = document.createElement("button");
    btn.className = "btn-primary";
    btn.textContent = "Réserver et Payer";

    cta.append(price, btn);
    card.append(media, info, cta);

    return card;
}
