  // 1. Function factory for multiplier
  function makeMultiplier(factor) {
    return function (num) {
      return num * factor;
    };
  }

  function Multiplier() {
    const num = parseFloat(document.getElementById("numInput").value);
    const factor = parseFloat(document.getElementById("factorInput").value);
    const multiply = makeMultiplier(factor);
    const result = multiply(num);
    document.getElementById("multiplierResult").textContent = `Result: ${result}`;
  }

  // 2. Function factory for greeter
  function makeGreeter(greeting) {
    return function (name) {
      return `${greeting}, ${name}!`;
    };
  }

  function Greeter() {
    const greeting = document.getElementById("greetingInput").value;
    const name = document.getElementById("nameInput").value;
    const greet = makeGreeter(greeting);
    const result = greet(name);
    document.getElementById("greeterResult").textContent = result;
  }

  // 3. Console test (just like example)
  const double = makeMultiplier(2);
  console.log(double(5)); // 10

  const sayHi = makeGreeter("Hi");