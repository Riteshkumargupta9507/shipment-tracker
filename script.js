let shipments = JSON.parse(localStorage.getItem("shipments")) || [];

const form = document.getElementById("shipmentForm");
const table = document.getElementById("shipmentTable");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const shipment = {
    jobNo: jobNo.value,
    customer: customer.value,
    mode: mode.value,
    milestones: {
      booking: booking.value,
      stuffing: stuffing.value,
      gateIn: gateIn.value,
      sailing: sailing.value,
      arrival: arrival.value,
      delivery: delivery.value
    }
  };

  shipments.push(shipment);
  localStorage.setItem("shipments", JSON.stringify(shipments));

  form.reset();
  renderTable();
});

function getLastMilestone(milestones) {
  const order = ["delivery", "arrival", "sailing", "gateIn", "stuffing", "booking"];

  for (let key of order) {
    if (milestones[key]) {
      return { name: key, date: milestones[key] };
    }
  }
  return { name: "Not Started", date: null };
}

function calculateDelay(date) {
  if (!date) return 0;

  const today = new Date();
  const lastDate = new Date(date);
  const diff = Math.floor((today - lastDate) / (1000 * 60 * 60 * 24));

  return diff > 0 ? diff : 0;
}

function renderTable() {
  table.innerHTML = "";

  shipments.forEach(s => {
    const last = getLastMilestone(s.milestones);
    const delay = last.name === "delivery" ? 0 : calculateDelay(last.date);

    let status = "On Track";
let rowClass = "";

if (last.name === "delivery") {
  status = "Completed";
  rowClass = "completed";
} else if (delay > 7) {
  status = "Delayed";
  rowClass = "delayed";
}

table.innerHTML += `
  <tr class="${rowClass}">
    <td>${s.jobNo}</td>
    <td>${s.customer}</td>
    <td>${s.mode}</td>
    <td>${last.name}</td>
    <td>${delay}</td>
    <td>${status}</td>
  </tr>
`;

  });
}

renderTable();

