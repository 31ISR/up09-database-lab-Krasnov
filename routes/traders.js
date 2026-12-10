const express = require('express')
const db = require('../db')

const router = express.Router()

const selectAll = db.prepare(
    'SELECT id, title, created_at FROM Traders ORDER BY id',
)
const selectById = db.prepare(
    'SELECT id, title, created_at FROM Traders WHERE id = ?',
)
const insertTraders = db.prepare('INSERT INTO Traders (title) VALUES (?)')
const updateTraders = db.prepare('UPDATE Traders SET title = ? WHERE id = ?')
const deleteTraders = db.prepare('DELETE FROM Traders WHERE id = ?')

router.get('/', (req, res) => {
    res.json(selectAll.all)
})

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

    const { lastInsertRowid } = updateTraders.run(title)

    res.status(201).json(selectById.get(lastInsertRowid))
})

router.get('/:id', (req, res) => {
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: 'Параметр id должен быть положительным целым числом',
        })
    }

    const row = selectById.get(id)

    if (!row) {
        return res
            .status(404)
            .json({ error: `Сущность Traders с id=${id} не найдена` })
    }

    res.json(row)
})

router.patch('/:id', (req, res) => {
    const id = Number(req.params.id)
    const rawTitle = req.body?.title

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: 'Параметр id должен быть положительным целым числом',
        })
    }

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

    const { lastInsertRowid } = updateTraders.run(title, id)

    res.status(200).json(selectById.get(id))
})

router.delete('/:id', (req, res) => {
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: 'Параметр id должен быть положительным целым числом',
        })
    }

    deleteTraders.run(id)

    res.status(204)
})

module.exports = router