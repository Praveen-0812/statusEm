document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generateBtn');
    const resetBtn = document.getElementById('resetBtn');
    const inputSection = document.querySelector('.input-section');
    const outputSection = document.getElementById('outputSection');
    const slackOutput = document.getElementById('slackOutput');
    const emailOutput = document.getElementById('emailOutput');

    const progressInput = document.getElementById('progress');
    const nextStepsInput = document.getElementById('nextSteps');
    const blockersInput = document.getElementById('blockers');

    generateBtn.addEventListener('click', async () => {
        const data = {
            progress: progressInput.value.trim(),
            nextSteps: nextStepsInput.value.trim(),
            blockers: blockersInput.value.trim()
        };

        if (!data.progress || !data.nextSteps || !data.blockers) {
            alert('Please fill in all fields.');
            return;
        }

        try {
            const response = await fetch('/api/draft', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            if (!response.ok) throw new Error('Failed to generate draft');

            const result = await response.json();

            slackOutput.textContent = result.slack;
            emailOutput.textContent = result.email;

            inputSection.classList.add('hidden');
            outputSection.classList.remove('hidden');
            window.scrollTo({ top: 0, behavior: 'smooth' });

        } catch (error) {
            console.error(error);
            alert('Something went wrong. Is the server running?');
        }
    });

    resetBtn.addEventListener('click', () => {
        inputSection.classList.remove('hidden');
        outputSection.classList.add('hidden');

        // Optional: clear inputs
        // progressInput.value = '';
        // nextStepsInput.value = '';
        // blockersInput.value = '';
    });

    // Copy to clipboard logic
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            const text = document.getElementById(targetId).textContent;

            navigator.clipboard.writeText(text).then(() => {
                const originalText = btn.textContent;
                btn.textContent = 'Copied!';
                setTimeout(() => {
                    btn.textContent = originalText;
                }, 2000);
            });
        });
    });
});
