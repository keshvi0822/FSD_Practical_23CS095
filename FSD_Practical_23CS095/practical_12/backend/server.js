const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.post('/calculate', (req, res) => {
  const { num1, num2, operation } = req.body;

  // Validate inputs
  if (
    typeof num1 !== 'number' ||
    typeof num2 !== 'number' ||
    !['add', 'subtract', 'multiply', 'divide'].includes(operation)
  ) {
    return res.status(400).json({ error: 'Invalid input. Please enter numbers and a valid operation.' });
  }

  let result;
  switch (operation) {
    case 'add':
      result = num1 + num2;
      break;
    case 'subtract':
      result = num1 - num2;
      break;
    case 'multiply':
      result = num1 * num2;
      break;
    case 'divide':
      if (num2 === 0) {
        return res.status(400).json({ error: 'Cannot divide by zero.' });
      }
      result = num1 / num2;
      break;
  }

  res.json({ result });
});

app.listen(PORT, () => {
  console.log(`Calculator backend running on port ${PORT}`);
});
