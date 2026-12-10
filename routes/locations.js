const express = require('express')
const db = require('../db')

const router = express.Router()

router.get('/', (req, res) => {
    res.json({ message: 'Succesful request'})
})

router.post('/', (req, res) => {

    const traderId = req.body?.trader_id
    const done = req.body?.done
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

router.patch('/:id', (req, res) => {

    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id <= 0) {
        return res
            .status(400)
            .json({ error: 'Параметр id должен быть положительным целым числом' })
    }

    if (typeof req.body?.done !== 'boolean') {
        return res
            .status(400)
            .json({ error: 'Поле done должно быть boolean (true или false)' })
    }

})

module.exports = router