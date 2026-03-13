const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));

// form page
app.get("/", (req, res) => {
res.send(`
<h1>Welcome</h1>
<p>Please enter your name</p>

<form action="/submit" method="POST">
<input type="text" name="username" placeholder="Enter your name" required>
<br><br>
<button type="submit">Get Greeting</button>
</form>
`);
});

// POST request
app.post("/submit", (req, res) => {
const name = req.body.username;

// redirect using GET
res.redirect("/hello?name=" + name);
});

// GET request page
app.get("/hello", (req, res) => {
const name = req.query.name;

res.send(`<h1>Hello, ${name}!</h1>
<br>
<a href="/">Go Back</a>`);
});

app.listen(3000, () => {
console.log("Server running at http://localhost:3000");
});