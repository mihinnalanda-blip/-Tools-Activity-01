const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));

let storedName = '';

const styles = `
  <style>
    body {
      font-family: Arial, sans-serif;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      margin: 0;
      background-color: #f0f0f0;
    }

    form, .welcome-box {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      text-align: center;
    }

    input {
      padding: 8px;
      margin-right: 8px;
      border: 1px solid #ccc;
      border-radius: 4px;
    }

    button {
      padding: 8px 16px;
      background-color: #4CAF50;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
  </style>
`;

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Enter Name</title>
        ${styles}
      </head>
      <body>
        <form action="/submit" method="POST">
          <h2>Enter Your Name</h2>
          <input type="text" name="name" placeholder="Enter your name" required/>
          <button type="submit">Submit</button>
        </form>
      </body>
    </html>
  `);
});

app.post('/submit', (req, res) => {
  storedName = req.body.name;
  res.redirect('/welcome');
});

app.get('/welcome', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Welcome</title>
        ${styles}
      </head>
      <body>
        <div class="welcome-box">
          <h1>Welcome, ${storedName}!</h1>
          <a href="/"><button>Go Back</button></a>
        </div>
      </body>
    </html>
  `);
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));