fetch('/api/schedules')
  .then(res => res.json())
  .then(data => {
    const tbody = document.getElementById('schedule-body');
    data.forEach(row => {
      tbody.innerHTML += `
                <tr>
                    <td>${row.bus_number}</td>
                    <td>${row.origin}</td>
                    <td>${row.destination}</td>
                    <td>${new Date(row.departure_time).toLocaleString()}</td>
                    <td>${new Date(row.arrival_time).toLocaleString()}</td>
                    <td>Rp ${Number(row.price).toLocaleString('id-ID')}</td>
                    <td>${row.seats_available}</td>
                </tr>
            `;
    });
  });
