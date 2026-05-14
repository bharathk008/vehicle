const vehicles = {
  "TN07CQ4582": {
    owner: {
      name: "R. Karthikeyan",
      mobile: "+91 94432 18452",
      address: "Anna Nagar West, Chennai"
    },

    insurance: {
      provider: "ICICI Lombard",
      policy: "ICL4582TN",
      expiry: "12 Feb 2027"
    },

    vehicle: {
      brand: "Hyundai",
      model: "Creta SX",
      year: "2022",
      fuel: "Petrol",
      color: "White"
    }
  },

  "TN10BK9211": {
    owner: {
      name: "S. Priyadharshini",
      mobile: "+91 97888 56211",
      address: "Velachery, Chennai"
    },

    insurance: {
      provider: "HDFC ERGO",
      policy: "HDF9211TN",
      expiry: "03 Nov 2026"
    },

    vehicle: {
      brand: "Honda",
      model: "City VX",
      year: "2021",
      fuel: "Petrol",
      color: "Brown"
    }
  }
};

let unlocked = false;

function searchVehicle() {

  const input = document
    .getElementById("vehicleInput")
    .value
    .toUpperCase()
    .trim();

  const result = document.getElementById("result");
  const loading = document.getElementById("loadingBox");

  result.innerHTML = "";

  loading.classList.remove("hidden");

  setTimeout(() => {

    loading.classList.add("hidden");

    if (!vehicles[input]) {

      result.innerHTML = `
        <div class="vehicle-card">
          <h2>No Vehicle Record Found</h2>
        </div>
      `;

      return;
    }

    const data = vehicles[input];

    result.innerHTML = `
      <div class="vehicle-card">

        <div class="lock-badge">
          Restricted Vehicle Intelligence
        </div>

        <h2 style="font-size:32px;color:#67e8f9;">
          ${input}
        </h2>

        <p style="color:#94a3b8;">
          Vehicle Record Retrieved
        </p>

        <div id="dataBox" class="card-grid blur-data">

          <div class="info-box">
            <h3 style="color:#fde047;">Owner Details</h3>

            <p><b>Name:</b> ${data.owner.name}</p>
            <p><b>Mobile:</b> ${data.owner.mobile}</p>
            <p><b>Address:</b> ${data.owner.address}</p>
          </div>

          <div class="info-box">
            <h3 style="color:#f9a8d4;">Insurance Details</h3>

            <p><b>Provider:</b> ${data.insurance.provider}</p>
            <p><b>Policy:</b> ${data.insurance.policy}</p>
            <p><b>Expiry:</b> ${data.insurance.expiry}</p>
          </div>

          <div class="info-box">
            <h3 style="color:#67e8f9;">Vehicle Details</h3>

            <p><b>Brand:</b> ${data.vehicle.brand}</p>
            <p><b>Model:</b> ${data.vehicle.model}</p>
            <p><b>Year:</b> ${data.vehicle.year}</p>
            <p><b>Fuel:</b> ${data.vehicle.fuel}</p>
            <p><b>Color:</b> ${data.vehicle.color}</p>
          </div>

        </div>

        <center>
          <button class="unlock-btn" onclick="toggleUnlock(this)">
            🔓 Unlock To View Vehicle Details
          </button>
        </center>

      </div>
    `;

  }, 1800);
}

function toggleUnlock(button) {

  const dataBox = document.getElementById("dataBox");

  unlocked = !unlocked;

  if (unlocked) {

    dataBox.classList.remove("blur-data");

    button.innerText = "Lock Vehicle Details";

  } else {

    dataBox.classList.add("blur-data");

    button.innerText = "🔓 Unlock To View Vehicle Details";
  }
}