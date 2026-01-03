import express from 'express'
import usersRouter from './routes/users'

const app = express();

const PORT = 3000;

app.use(express.json())
app.use('/api/v1/users', usersRouter)


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
