const delayedPromise = (value, delay) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(value);
    }, delay);
  });
};

const promises = [
  delayedPromise("Перший", 1200),
  delayedPromise("Другий", 2500),
  delayedPromise("Третій", 800),
  delayedPromise("Четвертий", 1900),
  delayedPromise("П'ятий", 3100)
];

Promise.all(promises)
  .then((results) => {
    console.log(results);
  })
  .catch((error) => {
    console.log(error.message);
  });



const randomDelay = (value) => {
  const delay = Math.floor(Math.random() * 4001) + 1000;
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(value);
    }, delay);
  });
};

const racePromises = [
  randomDelay("Гравець 1"),
  randomDelay("Гравець 2"),
  randomDelay("Гравець 3"),
  randomDelay("Гравець 4"),
  randomDelay("Гравець 5")
];

Promise.race(racePromises)
  .then((winner) => {
    console.log(winner);
  })
  .catch((error) => {
    console.log(error.message);
  });