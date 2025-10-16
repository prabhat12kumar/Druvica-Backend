const mongoose = require('mongoose');

require('dotenv').config();
const app = require('./app');

mongoose.connect(process.env.MONGO_URI,{
  
}).then(() => {
  console.log('Mongodb Connected');
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, ()=> console.log(`Server is running on port ${PORT}`));
}).catch(err => {
  console.log('MongoDb connection error:',err.message);
})




