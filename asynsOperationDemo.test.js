const { asyncOperationDemo } = require("./asynsOperationDemo");

describe("asyncOperationDemo", () => {
  test("should call callback in correct order", (done) => {
    const calls = [];

    asyncOperationDemo((operation) => {
      calls.push(operation);

      if (calls.length === 3) {
        try {
          expect(calls).toEqual(["nextTick", "setImmediate", "setTimeout"]);
          done();
        } catch (error) {
          done(error);
        }
      }
    });
  });

  test("should throw if callback is not a function", () => {
    expect(() => asyncOperationDemo(null)).toThrow(TypeError);
  });
});
