async function filmekBetoltese() {

    // Adatok lekérdezése az API-ból
    const response = await fetch("api/film.php");

    // JSON átalakítása JavaScript tömbbé
    const filmek = await response.json();

    // A kártyákat tartalmazó section kiválasztása
    const container = document.getElementById("filmek");

    // Kártyák létrehozása
    filmek.forEach(film => {

        const kartya = document.createElement("article");
		
		const cim = document.createElement("h3");
		cim.textContent = film.cim;

		const leiras = document.createElement("p");
		leiras.textContent = film.leiras;

		kartya.appendChild(cim);
		kartya.appendChild(leiras);

        /*kartya.innerHTML = `
            <h3>${film.cim}</h3>
            <section class="content">
                <p>${film.leiras}</p>
            </section>
        `;*/

        container.appendChild(kartya);

    });
}

// A függvény meghívása
filmekBetoltese();