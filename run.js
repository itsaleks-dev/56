const { asyncOperationDemo } = require("./asynsOperationDemo");

asyncOperationDemo((operation) => {
  console.log(`Завершено виконання: ${operation}`);
});
