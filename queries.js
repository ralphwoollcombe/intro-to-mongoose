//installing packages into file
const dotenv = require('dotenv');
dotenv.config();
const mongoose = require('mongoose');
const Todo = require('./models/todo.js');

const connect = async () => {
  // Connect to MongoDB using the MONGODB_URI specified in our .env file.
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');

  // Call the runQueries function, which will eventually hold functions to work
  // with data in our db.
  await runQueries();

  // Disconnect our app from MongoDB after our queries run.
  await mongoose.disconnect();
  console.log('Disconnected from MongoDB');

  // Close our app, bringing us back to the command line.
  process.exit();
};

const runQueries = async () => {
  console.log('Queries running.');
  await createTodo();
  // The functions calls to run queries in our db will go here as we write them.
  // await readDocuments();
  // await readDocument();
  // await readDocument2();
    // await updateTodo();
    // await deleteTodo();
    // await sortDocs();
    // await limitDocs();
    // await skipDocs();
    // await selectDocs();
    // await selectLimitSkipDocs();
    // await containsLearn();

};

connect()
/*------------------------------ Query Functions -----------------------------*/

 const createTodo = async () => {
    const todoData = {
        text: 'Learn React',
        isComplete: false,
    }
    const todo = await Todo.create(todoData);
    console.log('new todo:', todo);
 }

//reading a document/documents
const readDocuments = async () => {
//find() - retrieve all docs from the collection
    const todos = await Todo.find({});
    //returns an array of document objects
    console.log('retrieve all', todos);
}; 

//read one document using the ID
const readDocument = async () => {
    //findById() = it will accept an ObjectId and it will retrieve the doc that matched that identifier.
    //this will convert the string into a mongoDB ObjectID
    const todo = await Todo.findById('695e78714fdd2f721db27adf');
    //findById returns a document object
    console.log('retrieve one doc', todo);
};

//read one document using another identifier
const readDocument2 = async () => {
    const todo = await Todo.findOne({ text : 'Learn CSS' });
    //findOne also returns a document object
    console.log('retrieve css', todo);
};

// const id = '6573745144784f6dc034e1df';
// const todo = await Todo.findById(id);
// todo.isComplete = true;
// await todo.save();

// const id = '6573745144784f6dc034e1df';
// const updatedTodo = await Todo.findByIdAndUpdate(
//   id,
//   { isComplete: true },
//   { new: true }
// );

// const updateTodo = async () => {
//   const id = '695e74fb8c295efa9e219186';
//   const updatedTodo = await Todo.findByIdAndUpdate(
//     id,
//     { isComplete: true },
//     { new: true }
//   );
//   console.log("Updated todo:", updatedTodo);
// };

// const id = '6573745144784f6dc034e1df';
// const todo = await Todo.findById(id);
// await todo.deleteOne();

// const id = '6573745144784f6dc034e1df';
// const removedTodo= await Todo.findByIdAndDelete(id);

// queries.js

// const deleteTodo = async () => {
//   const id = '695e74fb8c295efa9e219186';
//   const removedTodo = await Todo.findByIdAndDelete(id);
//   console.log('Removed todo:', removedTodo)
// }

// const sortDocs = async () => {
//   const todos = await Todo.find({ }).sort({ text: 'asc' });
//     console.log('sort my docs', todos);
// };

// const limitDocs = async () => {
//   const todos = await Todo.find({ }).limit(1)
//     console.log('Limit my docs', todos);
// };

// const skipDocs = async () => {
//   const todos = await Todo.find({ }).skip(2)
//     console.log('skip docs', todos);
// };

// const selectDocs = async () => {
//   const todos = await Todo.find({ }).select('text')
//     console.log('select text', todos);
// };

// const selectLimitSkipDocs = async () => {
//   const todos = await Todo.find({ }).skip(1).limit(1).select('text')
//     console.log('combined methods', todos);
// };

// const containsLearn = async () => {
// const todos = await Todo.find({ text: /learn/i });
//     console.log('contains Learn', todos);
// };
