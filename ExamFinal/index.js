const express = require('express')
const fs = require('fs')
const path = require('path')

const app = express()
app.use(express.json())
app.use(express.static(path.join(__dirname, 'public')))

const FILE = 'users.json'

const getUsers = () => {
    try {
        return JSON.parse(fs.readFileSync(FILE))
    } catch {
        return []
    }
}

const saveUsers = (users) => {
    fs.writeFileSync(FILE, JSON.stringify(users, null, 2))
}


app.get('/user/list', (req, res) => {
    res.send(getUsers())
})


app.post('/user/add', (req, res) => {
    const users = getUsers()
    const { id, name, occupation, password } = req.body

    if (!(id && name && occupation && password))
        return res.status(400).send({ success: false, msg: 'Missing details' })

    if (users.find(u => u.id === id))
        return res.status(409).send({ success: false, msg: 'User already exists' })

    users.push(req.body)
    saveUsers(users)

    res.send({ success: true, msg: 'User added' })
})


app.patch('/user/update/:id', (req, res) => {
    const users = getUsers()
    const index = users.findIndex(u => u.id === req.params.id)

    if (index === -1)
        return res.status(404).send({ success: false, msg: 'User not found' })

    users[index] = { ...users[index], ...req.body }
    saveUsers(users)

    res.send({ success: true, msg: 'User updated' })
})


app.delete('/user/delete/:id', (req, res) => {
    const users = getUsers()
    const newUsers = users.filter(u => u.id !== req.params.id)

    if (users.length === newUsers.length)
        return res.status(404).send({ success: false, msg: 'User not found' })

    saveUsers(newUsers)
    res.send({ success: true, msg: 'User deleted' })
})

app.listen(5000, () => {
    console.log('Server running at http://localhost:5000')
})