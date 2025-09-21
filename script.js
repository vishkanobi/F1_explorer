// Load drivers
fetch("drivers.json")
  .then(res => res.json())
  .then(drivers => {
    const container = document.getElementById("drivers-list");
    drivers.forEach(driver => {
      container.innerHTML += `
        <div class="col-md-3 mb-4">
          <div class="card h-100 shadow-sm">
            <img src="${driver.image}" class="card-img-top" alt="${driver.name}">
            <div class="card-body">
              <h5 class="card-title">${driver.name}</h5>
              <p class="card-text">
                <strong>Team:</strong> ${driver.team}<br>
                <strong>Nationality:</strong> ${driver.nationality}
              </p>
            </div>
          </div>
        </div>
      `;
    });
  });

// Load races
fetch("races.json")
  .then(res => res.json())
  .then(races => {
    const container = document.getElementById("races-list");
    races.forEach(race => {
      container.innerHTML += `
        <div class="col-md-4 mb-4">
          <div class="card h-100 shadow-sm">
            <img src="${race.image}" class="card-img-top" alt="${race.name}">
            <div class="card-body">
              <h5 class="card-title">${race.name}</h5>
              <p class="card-text">
                <strong>Location:</strong> ${race.location}<br>
                <strong>Date:</strong> ${race.date}<br>
                <strong>Circuit:</strong> ${race.circuit}
              </p>
            </div>
          </div>
        </div>
      `;
    });
  });
