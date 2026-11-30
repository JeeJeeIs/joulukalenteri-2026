// Esimerkki: teeskennellään, että tänään on 20. päivä.
// Oikea päivä: const today = new Date().getDate();
const today = 20;
const tree = document.getElementById("tree");

let avattuja = 0;

const paivat = [
  {
    day: 1,
    challenge: "kuuntele lempijoululaulujasi.",
  },
  {
    day: 2,
    challenge: "Käy iltakävelyllä ja etsi kolme eriväristä jouluvaloa.",
  },
  { day: 3, challenge: "Käy pulkkailemassa kaverin tai perheen kanssa." },
  { day: 4, challenge: "leivo joulutorttuja" },
  { day: 5, challenge: "Koristele pipari." },
  { day: 6, challenge: "käy laskettelemassa." },
  { day: 7, challenge: "Käy hiihtämässä" },
  {
    day: 8,
    challenge: "Leikkaa paperista lumihiutale ja ripusta se ikkunaan.",
  },
  { day: 9, challenge: "Käy joulumarkkinoilla" },
  {
    day: 10,
    challenge: "lue joulusatu tai pyydä jotakuta lukemaan se sinulle.",
  },
  { day: 11, challenge: "Rakenna lumiukko." },
  { day: 12, challenge: "Pidä kaakaohetki." },
  { day: 13, challenge: "kuuntele kokopäivänä pelkästään joululaulua." },
  {
    day: 14,
    challenge: "Käy luistelemassa luistelukentällä kaverin tai perheen kanssa.",
  },
  { day: 15, challenge: "Tee joulukortti ihmiselle, jonka haluat yllättää." },
  {
    day: 16,
    challenge:
      "Lähde ulos etsimään eläinten jälkiä. Tunnistatko, kuka paikalla kävi?",
  },
  {
    day: 17,
    challenge: "Katso jouluinen elokuva tai piirretty yhdessä jonkun kanssa.",
  },
  { day: 18, challenge: "Askartele kuusenkoriste paperista." },
  { day: 19, challenge: "Tee lumienkeli ." },
  { day: 20, challenge: "Rakenna lumilinna." },
  {
    day: 21,
    challenge:
      "Leiki tonttupiiloa. Piilota pehmolelu ja anna muille vihjeitä sen löytämiseen.",
  },
  { day: 22, challenge: "juo glögiä." },
  { day: 23, challenge: "rakenna piparitalo." },
  {
    day: 24,
    challenge:
      "Toivota jollekulle hyvää joulua ja kerro yksi asia, josta pidät hänessä.",
  },
];

const modal = document.getElementById("modal");
const modalPaiva = document.getElementById("modal-paiva");
const modalHaaste = document.getElementById("modal-haaste");

document.getElementById("modal-sulje").addEventListener("click", () => {
  modal.close();
});

// Sulje modal myös klikkaamalla sen ulkopuolelle (tummennettu tausta)
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.close();
  }
});

let rivi = null;
let rivinKoko = 0;

for (const x of paivat) {
  // Päivät 1–21 muodostavat kuusen (rivit 1, 2, 3, 4, 5, 6), päivät 22–24 rungon
  const runko = x.day > 21;
  const uusiRivi =
    rivi === null ||
    (!runko && rivi.children.length === rivinKoko) ||
    x.day === 22;

  if (uusiRivi) {
    rivi = document.createElement("div");
    rivi.classList.add("rivi");
    if (runko) {
      rivi.classList.add("runko");
    }
    tree.appendChild(rivi);
    rivinKoko++;
  }

  const newBox = document.createElement("div");
  const text1 = document.createElement("h1");

  text1.innerHTML = x.day;

  newBox.appendChild(text1);
  newBox.classList.add("luukku");
  if (x.day === 1) {
    newBox.classList.add("tahti");
  }
  if (x.day === today) {
    newBox.classList.add("tanaan");
  }
  rivi.appendChild(newBox);

  newBox.addEventListener("click", () => {
    if (x.day > today) {
      return;
    }

    // Laske luukku avatuksi vain ensimmäisellä kerralla
    if (!newBox.classList.contains("opened")) {
      newBox.classList.add("opened");
      avattuja++;
      document.getElementById("counter").textContent =
        `${avattuja} / 24 LUUKKUA AVATTU`;
    }

    modalPaiva.textContent = x.day + ". joulukuuta";
    modalHaaste.textContent = x.challenge;
    modal.showModal();
  });
}
