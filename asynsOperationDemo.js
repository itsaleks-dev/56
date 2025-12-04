function asyncOperationDemo(callback) {
  if (typeof callback !== "function") {
    throw new TypeError("callback must be a function");
  }

  console.log("Перший виклик");

  process.nextTick(() => {
    console.log("Виконано nextTick");
    callback("nextTick");
  });

  console.log("Останній виклик");

  setImmediate(() => {
    console.log("Виконано setImmediate");
    callback("setImmediate");

    setTimeout(() => {
      console.log("Виконано setTimeout");
      callback("setTimeout");
    }, 0);
  });
}

module.exports = { asyncOperationDemo };
