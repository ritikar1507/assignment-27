const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/assignment27')
  .then(async () => {
    console.log('Seeding extra data...');
    
    const Item = mongoose.model('Item', new mongoose.Schema({ name: String }, { timestamps: true }));
    const Author = mongoose.model('Author', new mongoose.Schema({ name: String, books: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Book' }] }));
    const Book = mongoose.model('Book', new mongoose.Schema({ title: String, author: { type: mongoose.Schema.Types.ObjectId, ref: 'Author' } }));
    const Student = mongoose.model('Student', new mongoose.Schema({ name: String, courses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Course' }] }));
    const Course = mongoose.model('Course', new mongoose.Schema({ title: String, students: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Student' }] }));

    // Items
    await Item.insertMany([
        { name: 'Sony PlayStation 5' }, 
        { name: 'Xbox Series X' }, 
        { name: 'Nintendo Switch OLED' },
        { name: 'Steam Deck' }
    ]);

    // Extra Authors & Books (One-to-Many)
    const a3 = await Author.create({ name: 'J.R.R. Tolkien' });
    const b5 = await Book.create({ title: 'The Fellowship of the Ring', author: a3._id });
    const b6 = await Book.create({ title: 'The Two Towers', author: a3._id });
    const b7 = await Book.create({ title: 'The Return of the King', author: a3._id });
    a3.books.push(b5._id, b6._id, b7._id);
    await a3.save();

    const a4 = await Author.create({ name: 'Agatha Christie' });
    const b8 = await Book.create({ title: 'And Then There Were None', author: a4._id });
    const b9 = await Book.create({ title: 'Murder on the Orient Express', author: a4._id });
    a4.books.push(b8._id, b9._id);
    await a4.save();

    // Extra Students & Courses (Many-to-Many)
    const s4 = await Student.create({ name: 'David' });
    const s5 = await Student.create({ name: 'Eve' });
    const s6 = await Student.create({ name: 'Frank' });
    const c4 = await Course.create({ title: 'Artificial Intelligence' });
    const c5 = await Course.create({ title: 'Data Structures' });

    // Enrollments
    s4.courses.push(c4._id, c5._id); 
    s5.courses.push(c4._id); 
    s6.courses.push(c5._id);

    c4.students.push(s4._id, s5._id); 
    c5.students.push(s4._id, s6._id);
    
    // Existing students enrolling in new courses
    const s1 = await Student.findOne({ name: 'Alice' });
    if(s1) {
        s1.courses.push(c4._id);
        c4.students.push(s1._id);
        await s1.save();
    }

    await Promise.all([s4.save(), s5.save(), s6.save(), c4.save(), c5.save()]);

    console.log('Successfully inserted more Authors, Books, Students, and Courses!');
    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
