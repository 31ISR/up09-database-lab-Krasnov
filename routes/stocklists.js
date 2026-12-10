const express = require('express')
const db = require('../db')

const router = express.Router()

router.get('/', (req, res) => {
    res.json({ message: 'Succesful request'})
})

router.post('/', (req, res) => {

    const traderId = req.body?.trader_id
    const title = req.body?.title.trim()
    const rating = req.body?.rating

    if (traderId <= 0) {
        return res
            .status(400)
            .json({ error: 'Параметр trader_id должен быть положительным целым числом' })
    }

    if (typeof req.body?.title !== 'string') {
        return res
            .status(400)
            .json({ error: 'Поле title обязательно и должно быть строкой' })
    } else if (title.length === 0) {
        return res
            .status(400)
            .json({ error: 'Поле title не может быть пустым' })
    } else if (title.length > 200) {
        return res
            .status(400)
            .json({ error: 'Поле title не должно быть длиннее 200 символов' })
    }

    if (
        typeof rating !== 'number' ||
        !Number.isInteger(rating) ||
        rating < 1 ||
        rating > 5
    ) {
        return res
            .status(400)
            .json({ error: 'Поле rating должно быть целым числом от 1 до 5' })
    }

})

module.exports = router