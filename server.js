const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Serve static files from current directory
app.use(express.static(path.join(__dirname)));

// Removed the default route serving chat-dashboard.html to disable http://localhost:3000/

app.get('/chat-dashboard-5clients.htm', (req, res) => {
    res.sendFile(path.join(__dirname, 'chat-dashboard-5clients.html'));
});

app.listen(PORT, () => {
    console.log(`Dashboard server running at http://localhost:${PORT}`);
});
