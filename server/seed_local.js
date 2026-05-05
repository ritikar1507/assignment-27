const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/assignment27')
  .then(async () => {
    console.log('Connected. Seeding database...');
    const Item = mongoose.model('Item', new mongoose.Schema({ name: String }));
    await Item.create({ name: 'Test Item to force database creation' });
    console.log('Seeded! The assignment27 database should now exist.');
    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
