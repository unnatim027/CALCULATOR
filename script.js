const result = document.getElementById('result');
const buttons = document.querySelectorAll('button');
let expression = '';

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const value = btn.textContent;

    if (value === 'C') {
      expression = '';
      result.value = '';
    } else if (value === 'DEL') {
      expression = expression.slice(0, -1);
      result.value = expression;
    } else if (value === '=') {
      try {
        const replaced = expression
          .replace(/÷/g, '/')
          .replace(/x²/g, '**2')
          .replace(/√/g, 'Math.sqrt')
          .replace(/π/g, 'Math.PI')
          .replace(/sin/g, 'Math.sin')
          .replace(/cos/g, 'Math.cos')
          .replace(/tan/g, 'Math.tan');

        result.value = eval(replaced);
      } catch {
        result.value = 'Error';
      }
    } else {
      expression += value;
      result.value = expression;
    }
  });
});
