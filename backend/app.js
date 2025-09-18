import express from 'express'
import './config/mongo.js'
import cors from 'cors'
import File from './models/file.model.js'
const app = express()

app.use(express.json())
app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));


app.post('/create', async (req, res) => {
    const { title, description } = req.body
    const file = await File.create({ title, description })
    return res.json({ success: true, file })
})

app.post('/delete', async (req, res) => {
    const { _id } = req.body
    const file = await File.findByIdAndDelete(_id)
    return res.json({ success: true, file })
})


app.post('/edit', async (req, res) => {
    const { _id, title, description } = req.body
    const file = await File.findByIdAndUpdate(_id, { title, description }, { new: true })
    console.log(file);
    return res.json({ success: true, file })
})


app.get('/', async (req, res) => {
    const file = await File.find()
    return res.json({ success: true, file })
})



app.listen(3000, () => {
    console.log(`Example app listening on port 3000`)
})
