import request from 'supertest'
import app from '../app/app.js'

describe('/api/paintings', () => {
    const restype= 'application/json; charset=utf-8'
    var token = null

    it('post /paintings ', async () => {
      await request(app)
        .post('/api/paintings')
        .set('Accept', 'application/json')
        .send({
            name: 'Something'
        })
        .expect('Content-Type', restype)
        .expect(201)

    })
    it('get /paintings', async () => {
      await request(app)
        .get('/api/paintings')
        .set('Accept', 'application/json')
        .expect('Content-Type', restype)
        .expect(200)
    })
    it('put /paintings/:id', async () => {
      await request(app)
        .put('/api/paintings/1')
        .set('Accept', 'application/json')
        .send({
            name: 'Another'
        })
        .expect('Content-Type', restype)
        .expect(200)
    })
    it('delete /paintings/:id', async () => {
      await request(app)
        .delete('/api/paintings/1')
        .set('Accept', 'application/json')
        .expect(200)
    })
})
