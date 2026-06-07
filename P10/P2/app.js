var express =  require ('express')
const path = require('path')
const app = express()
app.use(express.static(path.join(__dirname + 'public')))
console.log(__dirname)


app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

app.get('/home', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index2.html'))
})


app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000')
})