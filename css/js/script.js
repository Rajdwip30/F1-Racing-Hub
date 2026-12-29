console.log("JS FILE LOADED");

/* ---------------- MODAL ---------------- */
function openModal(name, team, dob, age, races, fastest, titles, flag) {
  document.getElementById("modalName").innerText = name;
  document.getElementById("modalTeam").innerText = team;
  document.getElementById("modalDob").innerText = dob;
  document.getElementById("modalAge").innerText = age;
  document.getElementById("modalRaces").innerText = races;
  document.getElementById("modalFastest").innerText = fastest;
  document.getElementById("modalTitles").innerText = titles;
  document.getElementById("modalFlag").src = "images/flags/" + flag;
  document.getElementById("driverModal").style.display = "block";
}

function closeModal() {
  document.getElementById("driverModal").style.display = "none";
}

/* ---------------- F1 CAR SCROLL ---------------- */
const car = document.getElementById("f1Car");
let lastScrollY = window.scrollY;
let carX = 0;

window.addEventListener("scroll", () => {
  const currentScrollY = window.scrollY;
  const delta = currentScrollY - lastScrollY;
  const maxX = window.innerWidth - car.offsetWidth - 20;

  if (delta > 0) carX -= Math.abs(delta) * 0.6;
  else carX += Math.abs(delta) * 0.6;

  carX = Math.max(0, Math.min(carX, maxX));
  car.style.transform = `translateX(${carX}px)`;
  lastScrollY = currentScrollY;
});

/* ---------------- ML PREDICTION ---------------- */
async function predictRace() {

  // 🔹 Get selected driver from dropdown / card
 const driverSelect = document.getElementById("driverSelect");

const driverId = Number(driverSelect.value);

const points = Number()
driverSelect.options[]
driverSelect.selectedIndex
}
;

  // 🔹 Disable button while predicting
  const btn = document.getElementById("predictBtn");
  btn.disabled = true;
  btn.innerText = "Predicting...";

  try {
    const response = await fetch("http://127.0.0.1:5000/predict"), {
      method: "POST",
      headers: {
        "Content-Type":"application/json"
      },
     body: JSON.stringify({
driverId: driverId,
raceId: raceId,
points: points
});

    const data = await response.json();

    const resultDiv = document.getElementById("mlResult");




  } catch (error) {
    document.getElementById("result").innerHTML =
      "<p style='color:red;'>Backend not responding</p>";
  }

  // 🔹 Re-enable button
  btn.disabled = false;
  btn.innerText = "Predict Race Outcome";
}

function predictRace() {
  fetch("http://127.0.0.1:5000/predict", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      raceId: 1050
    })
  })
  .then(res => res.json())
  .then(data => {
      let html = "<h3>🏁 Top 10 Predicted Drivers</h3><ol>";

      data.top_10.forEach(d => {
          const names = {
    1: "Max Verstappen",
    2: "Lando Norris",
    3: "Charles Leclerc",
    4: "Oscar Piastri",
    5: "Lewis Hamilton",
    6: "George Russell",
    7: "Carlos Sainz",
    8: "Fernando Alonso",
    9: "Yuki Tsunoda",
    10: "Pierre Gasly",
    11: "Nico Hulkenberg",
    12: "Alex Albon",
    13: "Esteban Ocon",
    14: "Lance Stroll",
    15: "Kevin Magnussen"
};
      });

      html += "</ol>";

      document.getElementById("result").innerHTML = html;
  })
  .catch(err => {
      console.error(err);
      document.getElementById("result").innerText = "Prediction failed";
  });
}


  btn.disabled = false;






