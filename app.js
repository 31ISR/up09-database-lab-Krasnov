const express = require("express")
const app = express()
const tradersRouter = require("./routes/traders")
const locationsRouter = require("./routes/locations")
const stocklistsRouter = require("./routes/stocklists")

app.use(express.json())

app.use((req, res, next) => {
    const startedAt = new Date()

    res.on("finish", () => {
        console.log(
            `${startedAt.toISOString()} - ${req.method} ${req.originalUrl}`,
        )
    })

    next()
})


app.get("/api", (req, res) => {
    res.json({ message: "Service is healthy" })
})

app.use('/api/traders', tradersRouter)
app.use('/api/locations', locationsRouter)
app.use('/api/stocklists', stocklistsRouter)

app.use((req, res) => {
    res.status(404).json({ error: `Маршрут ${req.originalUrl} не найден` })
})

app.use((err, req, res, next) => {
    console.error(err)
    res.status(500).json({ error: "Внутренняя ошибка сервера" })
})

module.exports = app
