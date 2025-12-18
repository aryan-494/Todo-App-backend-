// import the Todo model

const Todo = require('../models/Todo');


exports.createTodo = async (req, res) => {  

    try{
        //  Extract title and description from the request body
        const {title, description} = req.body;
        // Create a new Todo object and insert in into the database 
        const response = await Todo.create ({title, description});
        // Send a JSON response with the created Todo object
        res.status(200).json({
            success: true,
            message: 'Todo created successfully',
            data: response,
        });


    }

    catch (err){
        console.log(err);
        console.log(err);
        res.status(500).json({
            success: false,
            data:"Internal server error",
            message: err.message,
        })
    }


}