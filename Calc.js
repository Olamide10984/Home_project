const display = document.getElementById("display");

function appendValue(value) {
  display.value += value;
}

function insertFunction(func) {
  if (func === '^2') {
    display.value += '**2';
  } else {
    display.value += func;
  }
}

function clearDisplay() {
  display.value = '';
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculateResult() {
  try {
    const expression = display.value
      .replace(/sin\(/g, 'Math.sin(')
      .replace(/cos\(/g, 'Math.cos(')
      .replace(/tan\(/g, 'Math.tan(')
      .replace(/log\(/g, 'Math.log10(')
      .replace(/ln\(/g, 'Math.log(')
      .replace(/sqrt\(/g, 'Math.sqrt(');
      
    display.value = eval(expression);
  } catch {
    display.value = "Error";
  }
}

function toggleTheme() {
  const body = document.body;
  const themeBtn = document.getElementById('theme-btn');

  body.classList.toggle('light');

  // Change icon
  if (body.classList.contains('light')) {
    themeBtn.textContent = '☀️';
    localStorage.setItem('theme', 'light');
  } else {
    themeBtn.textContent = '🌙';
    localStorage.setItem('theme', 'dark');
  }
}

// Load theme on startup
window.onload = () => {
  const savedTheme = localStorage.getItem('theme');
  const themeBtn = document.getElementById('theme-btn');
  
  if (savedTheme === 'light') {
    document.body.classList.add('light');
    themeBtn.textContent = '☀️';
  } else {
    themeBtn.textContent = '🌙';
  }
};
