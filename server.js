const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// API Endpoint to format status
app.post('/api/draft', (req, res) => {
    const { progress, blockers, nextSteps } = req.body;

    if (!progress || !blockers || !nextSteps) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    const slackFormat = `*Daily Status Update*\n\n*Done:* \n${progress}\n\n*Next Steps:* \n${nextSteps}\n\n*Blockers:* \n${blockers}`;
    const emailFormat = `Daily Status Update\n\nDone:\n${progress}\n\nNext Steps:\n${nextSteps}\n\nBlockers:\n${blockers}`;

    res.json({
        slack: slackFormat,
        email: emailFormat
    });
});

// Serve the frontend
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
