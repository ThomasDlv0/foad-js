export const navbar = ()=> {
    const menuItems = ["Louer une voiture", "Louer un utilitaire", "Réserver un chauffeur", "Découvrez nos agences", "Mon Compte", "Contact"];

    const menuUl = document.getElementById('menu');
    menuItems.forEach(label => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = '#';
        a.textContent = label;
        li.appendChild(a);
        menuUl.appendChild(li);
    });

    const burger = document.getElementById('burger');
    const drawer = document.getElementById('drawer');
    const closeBurger = document.getElementById('close-burger');
    burger.addEventListener('click', () => {
        drawer.classList.toggle('open');
        drawer.setAttribute('aria-hidden', String(!drawer.classList.contains('open')));
    });

    closeBurger.addEventListener("click", () => {
        drawer.classList.remove('open');
    })
}

