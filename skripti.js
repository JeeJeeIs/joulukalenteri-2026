const tree = document.getElementById("tree");
const paivat = [
  {
    day: 1,
    challenge: "moi",
  },
  {
    day: 2,
    challenge: "moi",
  },
];

for (const x of paivat) {
  const newBox = document.createElement("h1");
  newBox.innerHTML = x.day + " abc " + x.challenge;

  tree.appendChild(newBox);
  console.log(x.day);
}
