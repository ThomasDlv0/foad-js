export const initHero = () => {
    const hero = document.getElementById("hero");
    const imgs = [
        "./assets/img/background.jpg",
        "./assets/img/background1.jpg",
        "./assets/img/background2.jpg"
    ];

    if (!hero) return;


    const fade = document.createElement("div");
    fade.style.position = "absolute";
    fade.style.inset = "0";
    fade.style.backgroundSize = "cover";
    fade.style.backgroundPosition = "center";
    fade.style.opacity = "0";
    fade.style.transition = "opacity 900ms ease";
    hero.prepend(fade);


    hero.style.backgroundImage = `url('${imgs[0]}')`;
    let current = 0;

    function change() {
        const next = (current + 1) % imgs.length;
        fade.style.backgroundImage = `url('${imgs[next]}')`;
        fade.style.opacity = "1";

        setTimeout(function () {
            hero.style.backgroundImage = `url('${imgs[next]}')`;
            fade.style.opacity = "0";
            current = next;
        }, 900);
    }

    setInterval(change, 15000);
}
