setInterval(myTimer, 1000);


function myTimer() {
  const d = new Date();
  document.querySelector('[data-testid="test-user-time"]').innerHTML = d.toLocaleTimeString();
}