const express = require("express")
const app = express()
const projectRouter = require("./routes/projects")
const taskRouter = require("./routes/tasks")
const router = express.Router()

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

app.use("/api/projects", projectRouter)
app.use("/api/tasks", taskRouter)

router.post('/', (req, res) => {
    const rawTitle = req.body?.title

    if (typeof rawTitle !== 'string') {
        return res
            .status(400)
            .json({ error: 'Поле title обязательно и должно быть строкой' })
    }

    const title = rawTitle.trim()

    if (title.length === 0) {
        return res
            .status(400)
            .json({ error: 'Поле title не может быть пустым' })
    }

    if (title.length > 200) {
        return res
            .status(400)
            .json({ error: 'Поле title не должно быть длиннее 200 символов' })
    }

})

app.use((req, res) => {
    res.status(404).json({ error: `Маршрут ${req.originalUrl} не найден` })
})

app.use((err, req, res, next) => {
    console.error(err)
    res.status(500).json({ error: "Внутренняя ошибка сервера" })
})

module.exports = app
