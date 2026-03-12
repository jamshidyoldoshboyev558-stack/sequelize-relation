const express = require('express');
require('dotenv').config();
const User = require('./routes/userRouter');
const Student = require('./routes/studentRouter');
const Post = require('./routes/postRouter');
const Course = require('./routes/courseRouter');
const Profile = require('./routes/profileRouter');

const app = express();
app.use(express.json);

app.use('/user', User);
app.use('/student', Student);
app.use('/post', Post);
app.use('./course', Course);
app.use('./profile', Profile);

const sequelize = require('./sequelize');
sequelize.sync()
  .then(() => console.log('Database connected'))
  .catch((err) => console.log(err.message))

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`)
});