require('dotenv').config();
const express = require('express');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 3000


//allow server to read form data
app.use(express.urlencoded({extended: true}));
app.use(express.static('.')); // serve static files from the current directory

app.post('/contact', (req, res) => {
    const { name, email, message} = req.body;


const line = `name: ${name}, email: ${email}, message: ${message}\n`;
fs.appendFileSync('messages.txt', line);
res.send('Thank you for your message!we will get back to you soon.');
});

app.get('/messages', (req, res) => {
    if(!fs.existsSync('messages.txt')) {
        return res.send('No messages yet.');
    }
    const allmessages = fs.readFileSync('messages.txt', 'utf-8');
    res.send(`<pre>${allmessages}</pre>`);
});
app.listen(PORT, () => {
  console.log(`New server running on http://localhost:${PORT}`);
});
 