import express from 'express'
import authRouter from './routes/auth'
import usersRouter from './routes/user'

const app = express();

const PORT = 3000;

app.use(express.json())
app.use('/api/v1/auth', authRouter)
app.use('/api/v1/users', usersRouter)


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
