function updateClock() {

  const now = new Date();

  let hours = now.getHours();

  const minutes = now.getMinutes();

  const seconds = now.getSeconds();

  const ampm = hours >= 12 ? 'PM' : 'AM';

  hours = hours % 12;

  hours = hours ? hours : 12;

  document.getElementById('hours').textContent = formatTime(hours);

  document.getElementById('minutes').textContent = formatTime(minutes);

  document.getElementById('seconds').textContent = formatTime(seconds);

  document.getElementById('ampm').textContent = ampm;

}

function formatTime(time) {

  return time < 10 ? `0${time}` : time;

}

setInterval(updateClock, 1000);

updateClock(); // run once on load