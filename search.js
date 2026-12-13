
// Return hospitals whose name, area or ward contains the search text
function filterHospitals(text) {
  const query = text.trim().toLowerCase();

  return hospitals.filter(function (h) {
    return (
      h.name.toLowerCase().includes(query) ||
      h.area.toLowerCase().includes(query) ||
      h.ward.toLowerCase().includes(query)
    );
  });
}

// Read the search box, filter, and redraw the table
function refreshView() {
  const text = document.getElementById("search-box").value;
  renderBeds(filterHospitals(text));
}

// Start the app once the page is loaded
document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("search-box").addEventListener("input", refreshView);
  refreshView();
});
