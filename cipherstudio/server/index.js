const express = require('express')
const bodyParser = require('body-parser')
const cors = require('cors')
const app = express()
const port = process.env.PORT || 4000

app.use(cors())
app.use(bodyParser.json())

const store = {}

app.post('/api/projects', (req, res) => {
  const { id, project } = req.body
  if(!id || !project) return res.status(400).json({ ok:false, error: 'missing id or project' })
  store[id] = project
  return res.json({ ok: true, id })
})

app.get('/api/projects/:id', (req, res) => {
  const id = req.params.id
  const project = store[id]
  if(!project) return res.status(404).json({ ok:false })
  return res.json({ ok:true, project })
})

app.listen(port, ()=> console.log('CipherStudio server listening on', port))
