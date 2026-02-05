import express from 'express';

const app = express();

app.get('/', (req,res) => {
    res.send("Server is ready");
});

//get a jokes from list of jokes

app.get('/jokes', (req,res) => {   // Is me ek array hai jisme object hai or har object ke bass ek id,title, content hai
    const jokes = [
        {
            id: 1,
            title: 'A Jokes',
            content: "this is a joke"
        },
        {
            id: 2,
            title: 'Another joke',
            content: 'This is another joke'
        }
    ];

    res.send(jokes);

} 
)

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`areve at http://localhost:${port}`)
})