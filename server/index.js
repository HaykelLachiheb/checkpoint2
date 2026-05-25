const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

// Basic route
app.get('/', (req, res) => {
  res.send('E-commerce backend running');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
