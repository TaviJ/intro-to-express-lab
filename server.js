const express = require('express');
const app = express();
const port = 3000;

// 1. Be Polite, Greet User
app.get('/greeting/:username', (req, res) => {
  const {username} = req.params;
    res.send(`Hello there, ${ username }!`);
});

// 2. Rolling the Dice
app.get('/roll/:number', (req, res) => {
  const { number } = req.params;

  const num= Number(number);
  if (isNaN(num)) {
    return res.send('You must specify a number.');
  }
  const result = Math.floor(Math.random() * num + 1);
  res.send(`You rolled a ${result} `);
});


//3.  I Want That One
  const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];
app.get('/collectibles/:index', (req, res) => {
  const { index } = req.params;
  const item = collectibles[index];
  if (!item) {
    return res.send('This item is not yet in stock. Check back soon!');
  }

  res.send(`You want the ${item.name}, which costs $${item.price}`);
});


// 4. Filter Shoes by Query Parameter

  const shoes = [
      { name: "Birkenstocks", price: 50, type: "sandal" },
      { name: "Air Jordans", price: 500, type: "sneaker" },
      { name: "Air Mahomeses", price: 501, type: "sneaker" },
      { name: "Utility Boots", price: 20, type: "boot" },
      { name: "Velcro Sandals", price: 15, type: "sandal" },
      { name: "Jet Boots", price: 1000, type: "boot" },
      { name: "Fifty-Inch Heels", price: 175, type: "heel" }
  ];
app.get('/shoes', (req, res) => {
  let filtered = shoes;
  const { ['min-price']: minPrice, ['max-price']: maxPrice, ['type']: type } = req.query;

  if (minPrice) 
    filtered = filtered.filter(shoe => shoe.price >= Number(minPrice));
  if (maxPrice) 
      filtered = filtered.filter(shoe => shoe.price <= Number(maxPrice));
   if (type) 
    filtered = filtered.filter(shoe => shoe.type === type);

  res.send(filtered);
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});



