import express from 'express'
import axios from 'axios'

const app = express()

app.set('view engine', 'ejs')

app.get('/:count/news/for/:category', async (req, res) => {
  const count = parseInt(req.params.count)
  const category = req.params.category

  if (!count || count <= 0) {
    return res.send('Неверное количество новостей')
  }

  const rssUrl = `https://www.vedomosti.ru/rss/rubric/${category}`
  const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${rssUrl}`

  try {
    const response = await axios.get(apiUrl)
    const items = response.data.items.slice(0, count)

    res.render('news', {
      count,
      category,
      items
    })
  } catch (e) {
    res.send('Ошибка получения новостей')
  }
})

app.listen(3000)
