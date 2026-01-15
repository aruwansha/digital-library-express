import express from 'express'
import dotenv from "dotenv";
// environment
dotenv.config();

import authRouter from './routes/auth.route'
import usersRouter from './routes/user.route'
import bookRouter from './routes/book.route'
import borrowingRouter from './routes/borrowing.route'


const app = express();

const PORT = 3000;

app.use(express.json())
app.use('/api/v1/auth', authRouter)
app.use('/api/v1/users', usersRouter)
app.use('/api/v1/books', bookRouter)
app.use('/api/v1/borrowings', borrowingRouter)


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
