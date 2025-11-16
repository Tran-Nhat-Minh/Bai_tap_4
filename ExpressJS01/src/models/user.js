const mongoose = require('mongoose');

const memoryStore = [];

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: String,
});

const MongooseUser = mongoose.model('user', userSchema);

const MemoryUser = {
  async findOne({ email }) {
    return memoryStore.find(u => u.email === email) || null;
  },
  async create(doc) {
    const newDoc = { ...doc };
    memoryStore.push(newDoc);
    return newDoc;
  },
  find() {
    return {
      select(sel) {
        if (sel === "-password") {
          return memoryStore.map(({ password, ...rest }) => rest);
        }
        return memoryStore;
      }
    }
  }
};

const isDbConnected = () => mongoose.connection && mongoose.connection.readyState === 1;

module.exports = {
  findOne: (...args) => (isDbConnected() ? MongooseUser.findOne(...args) : MemoryUser.findOne(...args)),
  create: (...args) => (isDbConnected() ? MongooseUser.create(...args) : MemoryUser.create(...args)),
  find: (...args) => (isDbConnected() ? MongooseUser.find(...args) : MemoryUser.find(...args)),
};