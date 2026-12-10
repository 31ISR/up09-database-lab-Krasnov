const express = require('express')
const db = require('../db')

const router = express.Router()

router.get('/', (req, res) => {
    res.json({ message: 'Succesful request'})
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

})
router.post('/', (req, res) => {
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id <= 0) {
        return res
            .status(400)
            .json({ error: 'Параметр id должен быть положительным целым числом' })
    }

})
router.post('/', (req, res) => {
    if (typeof req.body?.done !== 'boolean') {
        return res
            .status(400)
            .json({ error: 'Поле done должно быть boolean (true или false)' })
    }

})
router.post('/', (req, res) => {
    const rating = req.body?.rating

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