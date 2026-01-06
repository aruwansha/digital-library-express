import express from 'express'
import dotenv from "dotenv";
// environment
dotenv.config();

import authRouter from './routes/auth.routes'
import usersRouter from './routes/user.routes'

const app = express();

const PORT = 3000;

app.use(express.json())
app.use('/api/v1/auth', authRouter)
app.use('/api/v1/users', usersRouter)


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
