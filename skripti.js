const today = new Date().getDate();
const tree = document.getElementById("tree");
const paivat = [
  {
    day: 1,
    challenge: "kuuntele lempijoululaulujasi.",
  },
  {
    day: 2,
    challenge: "Käy iltakävelyllä ja etsi kolme eriväristä jouluvaloa.",
  },
];
paivat.push(
  { day: 3, challenge: "Käy pulkkailemassa kaverin tai perheen kanssa." },
  { day: 4, challenge: "leivo joulutorttuja" },
  { day: 5, challenge: "Koristele pipari." },
  { day: 6, challenge: "käy laskettelemassa." },
  { day: 7, challenge: "Käy hiihtämässä" },
  { day: 8, challenge: "Leikkaa paperista lumihiutale ja ripusta se ikkunaan." },
  { day: 9, challenge: "Käy joulumarkkinoilla" },
  { day: 10, challenge: "lue joulusatu tai pyydä jotakuta lukemaan se sinulle." },
  { day: 11, challenge: "Rakenna lumiukko." },
  { day: 12, challenge: "Pidä kaakaohetki." },
  { day: 13, challenge: "kuuntele kokopäivänä pelkästään joululaulua." },
  { day: 14, challenge: "Käy luistelemassa luistelukentällä kaverin tai perheen kanssa." },
  { day: 15, challenge: "Tee joulukortti ihmiselle, jonka haluat yllättää." },
  { day: 16, challenge: "Lähde ulos etsimään eläinten jälkiä. Tunnistatko, kuka paikalla kävi?" },
  { day: 17, challenge: "Katso jouluinen elokuva tai piirretty yhdessä jonkun kanssa." },
  { day: 18, challenge: "Askartele kuusenkoriste paperista." },
  { day: 19, challenge: "Tee lumienkeli ." },
  { day: 20, challenge: "Rakenna lumilinna." },
  { day: 21, challenge: "Leiki tonttupiiloa. Piilota pehmolelu ja anna muille vihjeitä sen löytämiseen." },
  { day: 22, challenge: "juo glögiä." },
  { day: 23, challenge: "rakenna piparitalo." },
  { day: 24, challenge: "Toivota jollekulle hyvää joulua ja kerro yksi asia, josta pidät hänessä." }
);
for (const x of paivat) {
  const newBox = document.createElement("h1");
  newBox.innerHTML = x.day + " " + x.challenge;

  tree.appendChild(newBox);
  console.log(x.day);

  newBox.addEventListener("click", () => {
  if (x.day > today) {
    return;
  }

  newBox.classList.add("opened");
  alert(x.challenge);
});
}
