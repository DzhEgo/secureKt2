const express = require('express');
const app = express();
const DOMPurify = require('dompurify');
const helmet = require('helmet');
app.use(helmet.contentSecurityPolicy({
    directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
    }
}));

app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

const comments = [];

app.get('/', (req, res) => {
    res.render('index', { comments });
});

app.post('/comment', (req, res) => {
    const cleanText = DOMPurify.sanitize(req.body.text);
    comments.push(cleanText);
    res.redirect('/');
});

app.listen(3000, () => console.log('Сервер запущен на http://localhost:3000'));