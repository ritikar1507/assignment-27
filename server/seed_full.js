const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/assignment27')
  .then(async () => {
    console.log('Seeding full data...');
    
    // Schemas
    const Item = mongoose.model('Item', new mongoose.Schema({ name: String }, { timestamps: true }));
    const Author = mongoose.model('Author', new mongoose.Schema({ name: String, books: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Book' }] }));
    const Book = mongoose.model('Book', new mongoose.Schema({ title: String, author: { type: mongoose.Schema.Types.ObjectId, ref: 'Author' } }));
    const Student = mongoose.model('Student', new mongoose.Schema({ name: String, courses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Course' }] }));
    const Course = mongoose.model('Course', new mongoose.Schema({ title: String, students: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Student' }] }));

    // Clear old data
    await Item.deleteMany({});
    await Author.deleteMany({});
    await Book.deleteMany({});
    await Student.deleteMany({});
    await Course.deleteMany({});

    // Items
    await Item.insertMany([{ name: 'MacBook Pro' }, { name: 'Dell XPS 15' }, { name: 'iPad Air' }]);

    // One-to-Many
    const a1 = await Author.create({ name: 'George R.R. Martin' });
    const b1 = await Book.create({ title: 'A Game of Thrones', author: a1._id });
    const b2 = await Book.create({ title: 'A Clash of Kings', author: a1._id });
    a1.books.push(b1._id, b2._id);
    await a1.save();

    const a2 = await Author.create({ name: 'J.K. Rowling' });
    const b3 = await Book.create({ title: "Philosopher's Stone", author: a2._id });
    const b4 = await Book.create({ title: 'Chamber of Secrets', author: a2._id });
    a2.books.push(b3._id, b4._id);
    await a2.save();

    // Many-to-Many
    const s1 = await Student.create({ name: 'Alice' });
    const s2 = await Student.create({ name: 'Bob' });
    const s3 = await Student.create({ name: 'Carol' });
    const c1 = await Course.create({ title: 'Web Development' });
    const c2 = await Course.create({ title: 'Database Systems' });
    const c3 = await Course.create({ title: 'Machine Learning' });

    s1.courses.push(c1._id, c2._id); s2.courses.push(c1._id, c3._id); s3.courses.push(c2._id, c3._id);
    c1.students.push(s1._id, s2._id); c2.students.push(s1._id, s3._id); c3.students.push(s2._id, s3._id);
    await Promise.all([s1.save(), s2.save(), s3.save(), c1.save(), c2.save(), c3.save()]);

    console.log('Successfully seeded Authors, Books, Students, and Courses!');
    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
