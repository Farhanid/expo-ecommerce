import express from 'express';

const app = express();

app.get('/farhan/apis', (req, res) => {
   res.status(200).json({message: 'hard work pannaum success kedaikum'})
}
)

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
})