const express = require('express')
const db = require('../db')

const router = express.Router()

router.get('/', (req, res) => {
    res.json({ message: 'Succesful request'})
})

router.post('/', (req, res) => {

    const title = req.body?.title.trim()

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

})

module.exports = router