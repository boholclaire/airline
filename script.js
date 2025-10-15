// ELEMENT REFERENCES
let bookingForm = document.getElementById("bookingForm");
let flightSection = document.getElementById("flightSection");
let passengerSection = document.getElementById("passengerSection");
let summarySection = document.getElementById("summarySection");
let flightList = document.getElementById("flightList");
let bookNowBtn = document.getElementById("bookNowBtn");
let flightTypeSelect = document.getElementById("flightType");
let returnDateField = document.getElementById("returnDate");

// VARIABLES
let from, to, flightType, departDate, returnDate, passengers;
let selectedFlight = null;

// DEFAULT FLIGHT DATA
let roundTripFlights = [
  { flightNo: "5J 560", dest: "Manila - Cebu", depart: "08:00 AM", return: "01:00 PM", price: 4500, seat: 25, fare: "Promo Fare", hours: "1h 10m" },
  { flightNo: "PR 808", dest: "Manila - Davao", depart: "10:30 AM", return: "05:30 PM", price: 5500, seat: 30, fare: "Regular", hours: "1h 30m" },
  { flightNo: "5J 772", dest: "Manila - Iloilo", depart: "02:00 PM", return: "06:00 PM", price: 4200, seat: 15, fare: "Promo Fare", hours: "1h" }
];

let oneWayFlights = [
  { flightNo: "5J 120", dest: "Manila - Bacolod", depart: "07:00 AM", price: 3000, seat: 10, fare: "Regular", hours: "1h 5m" },
  { flightNo: "PR 322", dest: "Manila - Bohol", depart: "09:00 AM", price: 3500, seat: 20, fare: "Promo Fare", hours: "1h 20m" },
  { flightNo: "5J 888", dest: "Manila - Palawan", depart: "03:00 PM", price: 3700, seat: 18, fare: "Regular", hours: "1h 15m" }
];

// --- FLIGHT TYPE CHANGE HANDLER ---
flightTypeSelect.addEventListener("change", function () {
  let returnLabel = document.querySelector("label[for='returnDate']");
  if (flightTypeSelect.value === "oneway") {
    returnDateField.style.display = "none";
    returnLabel.style.display = "none";
  } else {
    returnDateField.style.display = "block";
    returnLabel.style.display = "block";
  }
});

// --- BOOKING FORM SUBMIT ---
bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();

  from = document.getElementById("from").value;
  to = document.getElementById("to").value;
  flightType = flightTypeSelect.value;
  departDate = document.getElementById("departDate").value;
  returnDate = document.getElementById("returnDate").value;
  passengers = parseInt(document.getElementById("passengers").value);

  console.log("Booking Details:", { from, to, flightType, departDate, returnDate, passengers });

  document.getElementById("bookingSection").style.display = "none";
  flightSection.style.display = "block";

  displayFlights();
});

// --- DISPLAY FLIGHTS ---
function displayFlights() {
  flightList.innerHTML = "";
  let flights = flightType === "round" ? roundTripFlights : oneWayFlights;

  flights.forEach((f, index) => {
    let card = document.createElement("div");
    card.classList.add("flight-card");
    card.innerHTML = `
      <p><strong>Flight No:</strong> ${f.flightNo}</p>
      <p><strong>Destination:</strong> ${f.dest}</p>
      <p><strong>Depart:</strong> ${f.depart}</p>
      ${flightType === "round" ? `<p><strong>Return:</strong> ${f.return}</p>` : ""}
      <p><strong>Price:</strong> ₱${f.price}</p>
      <p><strong>Seats:</strong> ${f.seat}</p>
      <p><strong>Hours:</strong> ${f.hours}</p>
      <p><strong>Fare Type:</strong> ${f.fare}</p>
      <button onclick="selectFlight(${index})" class="search-btn">Select</button>
    `;
    flightList.appendChild(card);
  });
}

// --- SELECT FLIGHT ---
function selectFlight(index) {
  selectedFlight = flightType === "round" ? roundTripFlights[index] : oneWayFlights[index];
  console.log("Selected Flight:", selectedFlight);

  flightSection.style.display = "none";
  passengerSection.style.display = "block";

  generatePassengerFields();
}

// --- GENERATE MULTIPLE PASSENGER INPUTS ---
function generatePassengerFields() {
  let container = document.getElementById("passengerContainer");
  container.innerHTML = ""; // Clear previous inputs

  for (let i = 1; i <= passengers; i++) {
    let passengerDiv = document.createElement("div");
    passengerDiv.classList.add("passenger-info");
    passengerDiv.innerHTML = `
      <h3>Passenger ${i}</h3>
      <label>Full Name:</label>
      <input type="text" id="fullname${i}" required><br>
      <label>Age:</label>
      <input type="number" id="age${i}" required><br>
      <label>Gender:</label>
      <select id="gender${i}" required>
        <option value="">Select</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select><br>
      <label>Email:</label>
      <input type="email" id="email${i}" required><br>
      <hr>
    `;
    container.appendChild(passengerDiv);
  }
}

// --- PASSENGER FORM SUBMIT ---
document.getElementById("passengerForm").addEventListener("submit", (e) => {
  e.preventDefault();

  let passengerData = [];

  for (let i = 1; i <= passengers; i++) {
    let fullname = document.getElementById(`fullname${i}`).value;
    let age = document.getElementById(`age${i}`).value;
    let gender = document.getElementById(`gender${i}`).value;
    let email = document.getElementById(`email${i}`).value;

    passengerData.push({ fullname, age, gender, email });
  }

  console.log("Passenger Info:", passengerData);

  passengerSection.style.display = "none";
  summarySection.style.display = "block";

  displaySummary(passengerData);
});

// --- DISPLAY SUMMARY ---
function displaySummary(passengerData) {
  let summaryHTML = `
    <p><strong>From:</strong> ${from}</p>
    <p><strong>To:</strong> ${to}</p>
    <p><strong>Flight Type:</strong> ${flightType}</p>
    <p><strong>Depart Date:</strong> ${departDate}</p>
    ${flightType === "round" ? `<p><strong>Return Date:</strong> ${returnDate}</p>` : ""}
    <hr>
    <h3>Passenger Details:</h3>
  `;

  passengerData.forEach((p, i) => {
    summaryHTML += `
      <p><strong>Passenger ${i + 1}:</strong> ${p.fullname} (${p.age}, ${p.gender}) - ${p.email}</p>
    `;
  });

  summaryHTML += `
    <hr>
    <p><strong>Flight No:</strong> ${selectedFlight.flightNo}</p>
    <p><strong>Destination:</strong> ${selectedFlight.dest}</p>
    <p><strong>Price per Ticket:</strong> ₱${selectedFlight.price}</p>
    <p><strong>Total Price:</strong> ₱${selectedFlight.price * passengers}</p>
    <p><strong>Terminal:</strong> Terminal 2</p>
  `;

  document.getElementById("summaryContent").innerHTML = summaryHTML;
}

// --- BOOK NOW BUTTON ---
bookNowBtn.addEventListener("click", () => {
  alert("✅ Booking Successful! Thank you for flying with Philippine Airlines!");
});
