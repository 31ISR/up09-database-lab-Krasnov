const express = require('express')
const db = require('../db')

const router = express.Router()

router.get('/', (req, res) => {
    res.json({ message: 'Succesful request'})
})

router.post('/', (req, res) => {

    const traderId = req.body?.trader_id
    const title = req.body?.title.trim()
    const done = req.body?.done

    if (!Number.isInteger(traderId) || traderId <= 0) {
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

    if (typeof done !== 'boolean') {
        return res
            .status(400)
            .json({ error: 'Поле done должно быть boolean (true или false)' })
    }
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