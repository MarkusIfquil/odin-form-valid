import "./style.css";

const inputEmail = document.querySelector("#email");
const inputCountry = document.querySelector("#country");
const inputPostalCode = document.querySelector("#postal-code");
const inputPassword = document.querySelector("#password");
const inputPasswordConfirm = document.querySelector("#password-confirm");
const inputSubmit = document.querySelector("#submit");

const inputs = [
  inputEmail,
  inputCountry,
  inputPostalCode,
  inputPassword,
  inputPasswordConfirm,
];

function empty(element) {
  element.value ? element.setCustomValidity("") : element.setCustomValidity("field is empty or incorrect");
}

function validate() {
  inputs.forEach((i) => empty(i));

  let r = new RegExp(
    /^[a-zA-Z0-9.!#$%&’*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/
  );
  if (!r.test(inputEmail.value)) {
    inputEmail.setCustomValidity("the email format is incorrect");
  }

  const constraints = {
    ch: [
      "^(CH-)?\\d{4}$",
      "Swiss postal codes must have exactly 4 digits: e.g. CH-1950 or 1950",
    ],
    fr: [
      "^(F-)?\\d{5}$",
      "French postal codes must have exactly 5 digits: e.g. F-75012 or 75012",
    ],
    de: [
      "^(D-)?\\d{5}$",
      "German postal codes must have exactly 5 digits: e.g. D-12345 or 12345",
    ],
    nl: [
      "^(NL-)?\\d{4}\\s*([A-RT-Z][A-Z]|S[BCE-RT-Z])$",
      "Dutch postal codes must have exactly 4 digits, followed by 2 letters except SA, SD and SS",
    ],
  };

  const country = inputCountry.value;

  const constraint = new RegExp(constraints[country][0], "");
  console.log(constraint);

  if (constraint.test(inputPostalCode.value)) {
    inputPostalCode.setCustomValidity("");
  } else {
    inputPostalCode.setCustomValidity(constraints[country][1]);
  }

  let passwordRegex = new RegExp(
    /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/
  );
  console.log(inputPassword.value);

  if (!passwordRegex.test(inputPassword.value)) {
    inputPassword.setCustomValidity(
      "Password must be eight characters, one letter, one number, and one special character"
    );
  }

  if (inputPassword.value != inputPasswordConfirm.value) {
    inputPasswordConfirm.setCustomValidity("The two passwords dont match");
  }
}

document.addEventListener("input", validate);
document.addEventListener("submit", (e) => e.preventDefault());
