const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')
const cors = require('cors')

dotenv.config()

const app = express()

app.use(express.json())
app.use(cors())

async function iniciarServidor() {

    try {

        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 5000
        })

        mongoose.connection.on('connected', () => {
            console.log('Mongoose conectado')
        })

        console.log('Mongo conectado correctamente')

        const usuarioSchema = new mongoose.Schema({
            nombre: String,
            email: String
        })

        const Usuario = mongoose.model('Usuario', usuarioSchema)

        // CREATE
        app.post('/usuarios', async (req, res) => {

            const nuevoUsuario = new Usuario(req.body)

            await nuevoUsuario.save()

            res.json(nuevoUsuario)
        })

        // READ
        app.get('/usuarios', async (req, res) => {

            const usuarios = await Usuario.find()

            res.json(usuarios)
        })

        // UPDATE
        app.put('/usuarios/:id', async (req, res) => {

            const actualizado = await Usuario.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true }
            )

            res.json(actualizado)
        })

        // DELETE
        app.delete('/usuarios/:id', async (req, res) => {

            await Usuario.findByIdAndDelete(req.params.id)

            res.json({
                mensaje: 'Usuario eliminado'
            })
        })

        app.listen(process.env.PORT, () => {
            console.log('Servidor corriendo en puerto 3000')
        })

    } catch(error) {

        console.log('ERROR DE MONGO:')
        console.log(error)

    }

}

iniciarServidor()