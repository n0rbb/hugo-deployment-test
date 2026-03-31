
document.addEventListener('DOMContentLoaded', function() {
  function daysBetween(startDate, endDate) {
    const start = new Date(Date.UTC(startDate.getFullYear(), startDate.getMonth(), startDate.getDate()));
    const end = new Date(Date.UTC(endDate.getFullYear(), endDate.getMonth(), endDate.getDate()));
    const diffDays = (end - start) / 86400000;
    return diffDays;
  }

  const startDate = new Date("2024-12-29");
  const today = new Date();
  const days = Math.floor(daysBetween(startDate, today));

  const element = document.getElementById("dayCount");
  if (element) {
    element.textContent = days;
  }
});
