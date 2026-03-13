const port = 3001;
const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));

// Store the name here
let storedName = "";

// GET / — show the form
app.get('/', (req, res) => {
    res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Greeting App</title>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Poppins', sans-serif;
            background-color: #0d1117;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .card {
            background-color: #161b2e;
            border-radius: 20px;
            padding: 50px 40px;
            width: 450px;
            text-align: center;
            box-shadow: 0 8px 32px rgba(0,0,0,0.5);
        }
        h1 {
            color: #a78bfa;
            font-size: 2.4rem;
            font-weight: 700;
            margin-bottom: 14px;
        }
        p {
            color: #c0c8d8;
            font-size: 0.95rem;
            margin-bottom: 30px;
        }
        input[type="text"] {
            width: 100%;
            padding: 14px 18px;
            border: 1.5px solid #2e3650;
            border-radius: 10px;
            background-color: #1e2540;
            color: #ffffff;
            font-size: 1rem;
            font-family: 'Poppins', sans-serif;
            outline: none;
            margin-bottom: 20px;
        }
        input[type="text"]::placeholder { color: #5a6a8a; }
        button {
            width: 100%;
            padding: 15px;
            background: #6d5ce7;
            color: white;
            font-size: 1rem;
            font-weight: 700;
            font-family: 'Poppins', sans-serif;
            border: none;
            border-radius: 10px;
            cursor: pointer;
        }
        button:hover { background: #5a4bd1; }
    </style>
</head>
<body>
    <div class="card">
        <h1>Welcome</h1>
        <p>Please enter your name to receive a greeting.</p>
        <form action="/greet" method="POST">
            <input type="text" name="name" placeholder="Enter your name" required />
            <button type="submit">Get Greeting</button>
        </form>
    </div>
</body>
</html>
    `);
});

// POST /greet — receives the name, stores it, redirects to GET /greet
app.post('/greet', (req, res) => {
    storedName = req.body.name;   // store the name
    res.redirect('/greet');       // redirect to the GET route
});

// GET /greet — displays the stored name
app.get('/greet', (req, res) => {
    res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Greeting</title>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Poppins', sans-serif;
            background-color: #0d1117;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .card {
            background-color: #161b2e;
            border-radius: 20px;
            padding: 60px 50px;
            width: 450px;
            text-align: center;
            box-shadow: 0 8px 32px rgba(0,0,0,0.5);
        }
        h1 {
            color: #a78bfa;
            font-size: 2.2rem;
            font-weight: 700;
            margin-bottom: 30px;
        }
        a {
            color: #8892a4;
            text-decoration: none;
            font-size: 0.95rem;
        }
        a:hover { color: #a78bfa; }
    </style>
</head>
<body>
    <div class="card">
        <h1>Hello, ${storedName}!</h1>
        <a href="/">Go Back</a>
    </div>
</body>
</html>
    `);
});

app.listen(port, () => {
    console.log(`Server started at port: ${port}`);
    console.log(`Visit http://localhost:${port}`);
});