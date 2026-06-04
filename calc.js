let string = "";
let buttons = document.querySelectorAll(".button");
let inputField = document.querySelector("input");

Array.from(buttons).forEach((button) => {
  button.addEventListener("click", (e) => {
    let val = e.target.innerHTML;

    if (val === "=") {
      try {
        // Replace UI symbols with actual JS Math syntax before evaluating
        let evalString = string
          .replace(/\^/g, "**")
          .replace(/sin/g, "Math.sin")
          .replace(/cos/g, "Math.cos")
          .replace(/tan/g, "Math.tan")
          .replace(/log/g, "Math.log10")
          .replace(/ln/g, "Math.log")
          .replace(/√/g, "Math.sqrt")
          .replace(/π/g, "Math.PI")
          .replace(/e/g, "Math.E");

        string = eval(evalString).toString();
        inputField.value = string;
      } catch (error) {
        inputField.value = "Error"; // Catches syntax errors (e.g. invalid equations)
        string = "";
      }
    } else if (val === "C") {
      string = "";
      inputField.value = string;
    } else if (val === "DEL") {
      string = string.substring(0, string.length - 1);
      inputField.value = string;
    } else {
      // Automatically open parentheses for functions
      if (["sin", "cos", "tan", "log", "ln", "√"].includes(val)) {
        string += val + "(";
      } else {
        string += val;
      }
      inputField.value = string;
    }
  });
});
