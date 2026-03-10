let currentToken = 0;
let tokenCounter = 0;
let patients = [];

const queueForm = document.getElementById("queueForm");
const patientNameInput = document.getElementById("patientName");
const queueDisplay = document.getElementById("queueDisplay");
const lastToken = document.getElementById("lastToken");
const patientList = document.getElementById("patientList");
const nextPatientBtn = document.getElementById("nextPatientBtn");
const clearQueueBtn = document.getElementById("clearQueueBtn");
const emergencyBtn = document.getElementById("emergencyBtn");
const emergencyMsg = document.getElementById("emergencyMsg");
const healthTip = document.getElementById("healthTip");
const newTipBtn = document.getElementById("newTipBtn");

const tips = [
  "Drink at least 8 glasses of water daily.",
  "Take a short walk after meals to improve digestion.",
  "Sleep for 7 to 8 hours every night.",
  "Wash your hands regularly to prevent infections.",
  "Eat fruits and vegetables every day for better immunity.",
  "Exercise for at least 30 minutes a day.",
  "Reduce sugar intake for better long-term health."
];

function updateDisplay() {
  queueDisplay.textContent = currentToken;
  lastToken.textContent = tokenCounter;

  patientList.innerHTML = "";

  if (patients.length === 0) {
    const li = document.createElement("li");
    li.textContent = "No patients in queue.";
    patientList.appendChild(li);
    return;
  }

  patients.forEach(function(patient) {
    const li = document.createElement("li");
    li.textContent =
      "Token " +
      patient.token +
      " - " +
      patient.name +
      " - " +
      (patient.served ? "Served" : "Waiting");
    patientList.appendChild(li);
  });
}

queueForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const patientName = patientNameInput.value.trim();

  if (patientName === "") {
    alert("Please enter a patient name.");
    return;
  }

  tokenCounter++;

  patients.push({
    token: tokenCounter,
    name: patientName,
    served: false
  });

  alert(patientName + ", your token number is " + tokenCounter + ".");
  patientNameInput.value = "";
  updateDisplay();
});

nextPatientBtn.addEventListener("click", function() {
  const nextWaitingPatient = patients.find(function(patient) {
    return !patient.served;
  });

  if (!nextWaitingPatient) {
    alert("No more patients in queue.");
    return;
  }

  currentToken = nextWaitingPatient.token;
  nextWaitingPatient.served = true;
  updateDisplay();
});

clearQueueBtn.addEventListener("click", function() {
  currentToken = 0;
  tokenCounter = 0;
  patients = [];
  updateDisplay();
});

emergencyBtn.addEventListener("click", function() {
  emergencyMsg.textContent =
    "🚨 Emergency flagged! Staff notified and patient priority updated.";
});

function showTip() {
  const randomIndex = Math.floor(Math.random() * tips.length);
  healthTip.textContent = tips[randomIndex];
}

newTipBtn.addEventListener("click", showTip);

updateDisplay();
showTip();