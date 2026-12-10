const express = require('express')
const db = require('../db')
const selectParent = db.prepare("SELECT id FROM Traders WHERE id = ?")

const router = express.Router()

const selectAll = db.prepare(
    'SELECT id, title, created_at FROM Traders ORDER BY id',
)
const selectById = db.prepare(
    'SELECT id, title, created_at FROM Traders WHERE id = ?',
)
const insertLocations = db.prepare('INSERT INTO Locations (trader_id, title) VALUES (?)')
const updateLocations = db.prepare('UPDATE Locations SET trader_id = ?, title = ?, done = ? WHERE id = ?')
const deleteLocations = db.prepare('DELETE FROM Locations WHERE id = ?')

router.get('/', (req, res) => {
    res.json(selectAll.all)
})

router.post('/', (req, res) => {

    const traderId = Number(req.body?.trader_id)
    const rawTitle = req.body?.title
    const TradersId = Number(req.body?.trader_id) 

    if (!Number.isInteger(traderId) || traderId <= 0){
        return res
            .status(400)
            .json({ error: 'Параметр trader_id должен быть положительным целым числом' })
    }

    const parent = selectParent.get(TradersId)

    if (!parent) {
        return res.status(404).json({ error: `Торговца с id=${TradersId} не существует`})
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

    const { lastInsertRowid } = insertLocations.run(traderId, title)
    const row = selectById.get(lastInsertRowid)
    
    res.status(201).json({ ...row, done: Boolean(row.done) })
})

router.patch('/:id', (req, res) => {

    const traderId = Number(req.body?.trader_id)
    const rawTitle = req.body?.title
    const TradersId = Number(req.body?.trader_id)
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id <= 0) {
        return res
            .status(400)
            .json({ error: 'Параметр id должен быть положительным целым числом' })
    } 

    if (!Number.isInteger(traderId) || traderId <= 0){
        return res
            .status(400)
            .json({ error: 'Параметр trader_id должен быть положительным целым числом' })
    }

    const parent = selectParent.get(TradersId)

    if (!parent) {
        return res.status(404).json({ error: `Торговца с id=${TradersId} не существует`})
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

    if (typeof req.body?.done !== 'boolean') {
        return res
            .status(400)
            .json({ error: 'Поле done должно быть boolean (true или false)' })
    }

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
            .json({ error: `Сущность Locations с id=${id} не найдена` })
    }

    res.json(row)
})

router.delete('/:id', (req, res) => {
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: 'Параметр id должен быть положительным целым числом',
        })
    }

    deleteLocations.run(id)

    res.status(204)
})

module.exports = router