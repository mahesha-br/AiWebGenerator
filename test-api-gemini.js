import fetch from 'node-fetch';

async function testApi() {
    try {
        const res = await fetch('http://localhost:3000/api/ai-model', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                messages: [{ role: 'user', content: 'hello' }],
                projectId: '123'
            })
        });
        console.log(res.status, res.statusText);
        const text = await res.text();
        console.log(text);
    } catch (err) {
        console.error(err);
    }
}

testApi();
