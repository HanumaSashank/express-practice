const lat = undefined;
const lon = undefined;

function success(position) {
  lat = position.coords.latitude;
  lon = position.coords.longitude;
  console.log("Latitude is :", lat);
  console.log("Longitude is :", lon);
}

function error(err) {
  console.warn(`ERROR(${err.code}): ${err.message}`);
}

export async function getmylocweatherdetails(req, res) {
  await navigator.geolocation.getCurrentPosition(success, error);
  const APIkey = "432357ccd7578b3694a7fa47e230dc43";

  const data = await fetch(
    `https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&appid=${APIkey}`
  );
  res.json(await data.json());
}
