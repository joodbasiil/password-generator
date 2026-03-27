function randomChar(source) {
  return source[Math.floor(Math.random() * source.length)];
}

function shuffle(text) {
  let arr = text.split('');
  for (let i = 0; i < arr.length; i++) {
    let randIndex = Math.floor(Math.random() * arr.length);
    let temp = arr[i];
    arr[i] = arr[randIndex];
    arr[randIndex] = temp;
  }
  return arr.join('');
}

function generatePassword() {
  const length = parseInt(document.getElementById('length').value);
  const choice = document.getElementById('type').value;
  const result = document.getElementById('result');

  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  const symbols = "!@#$%^&*_+;,'<>|";
  const numbers = "0123456789";

  let password = "";
  let data = "";
  let fixed = 0;

  if (!length || length < 1) {
    result.textContent = "Enter valid length";
    return;
  }

  if (choice === "1") {
    data = numbers;
    fixed = 0;
  }
  else if (choice === "2") {
    if (length < 2) {
      result.textContent = "Minimum length 2";
      return;
    }

    password += randomChar(letters);
    password += randomChar(symbols);
    data = letters + symbols;
    fixed = 2;
  }
  else if (choice === "3") {
    if (length < 3) {
      result.textContent = "Minimum length 3";
      return;
    }

    password += randomChar(letters);
    password += randomChar(numbers);
    password += randomChar(symbols);
    data = letters + numbers + symbols;
    fixed = 3;
  }

  for (let i = 0; i < length - fixed; i++) {
    password += randomChar(data);
  }

  password = shuffle(password);

  result.textContent = password;
}

function copyPassword() {
  const password = document.getElementById('result').textContent;
  navigator.clipboard.writeText(password);
}