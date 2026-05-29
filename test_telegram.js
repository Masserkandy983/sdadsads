const token = '8283812654:AAFmqINCpaI10uxgMtA4HidNzuqGzghvdvg';
const chat_id = '-5190877073';
const text = 'Test message from Antigravity to check token and chat ID.';

fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        chat_id: chat_id,
        text: text
    })
})
.then(res => res.json())
.then(data => console.log(JSON.stringify(data, null, 2)))
.catch(err => console.error(err));
