import Painting from '../models/painting.js'

const PaintingController = {
    async index(req, res) {
        try {
            await PaintingController.tryIndex(req, res)
        }catch(error) {
            res.status(500)
            res.json({
                success: false,
                message: 'Error! The query is failed!',
                error: error.message
            })
        }
    },
    async tryIndex(req, res) {
        const paintings = await Painting.findAll()
        res.status(200)
        res.json({
            success: true,
            data: paintings
        })
    },
    async show(req, res) {
        try {
            await PaintingController.tryShow(req, res)
        }catch(error) {
            res.status(500)
            res.json({
                success: false,
                message: 'Error! The query is failed!',
                error: error.message
            })
        }
    },
    async tryShow(req, res) {
        const painting = await Painting.findByPk(req.params.id)
        res.status(200)
        res.json({
            success: true,
            data: painting
        })
    },
    async store(req, res) {
        try {
            await PaintingController.tryStore(req, res)
        }catch(error) {
            res.status(500)
            res.json({
                success: false,
                message: 'Error! The query is failed!',
                error: error.message
            })
        }
    },
    async tryStore(req, res) {
        const painting = await Painting.create(req.body)
        res.status(201)
        res.json({
            success: true,
            data: painting
        })
    },
    async update(req, res) {
        try {
            await PaintingController.tryUpdate(req, res)
        }catch(error) {
            let actualMessage = '';
            if(error.message == 'Fail! Record not found!') {
                actualMessage = error.message
                res.status(404)
            }else {
                res.status(500)
                actualMessage = 'Fail! The query is failed!'
            }
            
            res.json({
                success: false,
                message: actualMessage
            })
        }
    },
    async tryUpdate(req, res) {
        const recordNumber = await Painting.update(req.body, {
            where: { id: req.params.id }
        })
        if(recordNumber == 0) {
            throw new Error('Fail! Record not found!')
        }
        const painting = await Painting.findByPk(req.params.id)
        res.status(200)
        res.json({
            success: true,
            data: painting
        })
    },
    async destroy(req, res) {
        try {
            await PaintingController.tryDestroy(req, res)
        }catch(error) {
            res.status(500)
            res.json({
                success: false,
                message: 'Error! The query is failed!',
                error: error.message
            })
        }
    },
    async tryDestroy(req, res) {
        const painting = await Painting.destroy({
            where: { id: req.params.id }
        })
        res.status(200)
        res.json({
            success: true,
            data: painting
        })
    }
}

export default PaintingController
