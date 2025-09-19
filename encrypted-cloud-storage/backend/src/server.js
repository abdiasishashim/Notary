const express = require('express');
const bodyParser = require('body-parser');
const { sequelize, User } = require('./models');
const config = require('./config');

const authRoutes = require('./routes/auth');
const filesRoutes = require('./routes/files');
const authMiddleware = require('./middlewares/auth');

const app = express();
app.use(bodyParser.json());

app.use('/api/auth', authRoutes);
app.use('/api/files', authMiddleware, filesRoutes);

app.get('/', (req, res) => res.json({ ok: true }));

async function start() {
  await sequelize.sync();
  let admin = await User.findOne({ where: { username: 'admin' } });
  if (!admin) {
    admin = User.build({ username: 'admin', role: 'admin' });
    await admin.setPassword('adminpass');
    await admin.save();
    console.log('Created admin user: admin / adminpass');
  }
  app.listen(config.port, () => console.log('Server running on', config.port));
}

start();
