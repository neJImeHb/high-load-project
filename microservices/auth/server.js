import express from 'express'
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT;

if (!PORT) {
    throw new Error(`
    PORT is not defined in the .env file. 
    If you don't created the .env - do it by the .env.example file.
    `)
}

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
