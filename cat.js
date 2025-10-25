$(document).ready(function () {
  const audio = new Audio("click.mp3");
  audio.preload = "auto";

  function soundClick() {
    try {
      const s = audio.cloneNode(); // this allows overlapping sounds
      s.play();
    } catch (e) {
      // sybao
    }
  }
  //  calculator function
  function catCalculator(expression) {
    // Remove spaces
    let expr = expression.replace(/\s+/g, "");

    // Basic validation
    if (expr === "") {
      return "Error: Empty";
    }

    // Check for invalid characters
    for (let i = 0; i < expr.length; i++) {
      let char = expr[i];
      if (!"0123456789+-*/.()".includes(char)) {
        return "Error: Invalid input";
      }
    }

    try {
      //  calculation for  operations
      if (expr.includes("+")) {
        let parts = expr.split("+");
        return parseFloat(parts[0]) + parseFloat(parts[1]);
      } else if (expr.includes("-")) {
        let parts = expr.split("-");
        return parseFloat(parts[0]) - parseFloat(parts[1]);
      } else if (expr.includes("*")) {
        let parts = expr.split("*");
        return parseFloat(parts[0]) * parseFloat(parts[1]);
      } else if (expr.includes("/")) {
        let parts = expr.split("/");
        if (parseFloat(parts[1]) === 0) {
          return "Error: Division by zero";
        }
        return parseFloat(parts[0]) / parseFloat(parts[1]);
      } else {
        // If no operator, just return the number
        return parseFloat(expr);
      }
    } catch (error) {
      return "Error: Can't calculate";
    }
  }

  // Handle button clicks
  $(".buttons").on("click", ".btn", function () {
    const value = $(this).data("value");

    if (value === "=") {
      // Calculate result
      const expression = $("#display").val();
      const result = catCalculator(expression);
      $("#display").val(result);
    } else if (value === "C") {
      // Clear display
      $("#display").val("");
    } else {
      // Append value to display
      appendValue(value);
    }
  });

  // Handle keyboard input
  $(document).on("keydown", function (event) {
    const key = event.key;
    soundClick();
    if (/[0-9+\-*/.()]/.test(key)) {
      event.preventDefault();
      appendValue(key);
    } else if (key === "Enter" || key === "=") {
      event.preventDefault();
      const expression = $("#display").val();
      const result = catCalculator(expression);
      $("#display").val(result);
    } else if (key === "Escape" || key.toLowerCase() === "c") {
      $("#display").val("");
    } else if (key === "Backspace") {
      var i = 0;
      $("#display").val(function (i, currentValue) {
        return currentValue.slice(i, -1);
      });
    }
  });

  function appendValue(value) {
    const $display = $("#display");
    let currentValue = $display.val(); // Step 1: Find the part of the expression that is the current number
    const lastOperatorIndex = Math.max(
      currentValue.lastIndexOf("+"),
      currentValue.lastIndexOf("-"),
      currentValue.lastIndexOf("*"),
      currentValue.lastIndexOf("/")
    ); // Get the number currently being typed (part after the last operator)
    const currentNumber =
      lastOperatorIndex > -1
        ? currentValue.substring(lastOperatorIndex + 1)
        : currentValue; // ---------------------------------------------------- // Rule 1: Prevent multiple decimal points ('.') in the current number

    if (value === ".") {
      if (currentNumber.includes(".")) {
        return; // Block input if dot already exists
      }
    } // Rule 2: Prevent invalid leading zero (e.g., '01', '00', but allow '0.', '10')

    const isDigit = /[0-9]/.test(value);
    if (isDigit) {
      if (currentNumber === "0" && value !== "0") {
        // If the number is exactly '0', replace it with a new digit (e.g., '0' + '1' becomes '1')
        const beforeNumber =
          lastOperatorIndex > -1
            ? currentValue.substring(0, lastOperatorIndex + 1)
            : "";
        $display.val(beforeNumber + value);
        return;
      } else if (currentNumber === "0" && value === "0") {
        // Block a second '0' if the number is already '0' (e.g., '0' + '0' stays '0')
        return;
      }
    } // ---------------------------------------------------- // If all checks pass, append the value
    $display.val(currentValue + value);
  }
});
