// import the Todo model

const Todo = require('../models/Todo');


exports.updateTodo = async (req, res) => {  

    try{
        // fetching by id another way
        const{id}=req.params;
        const{title,description}=req.body;

        const todo=await Todo.findByIdAndUpdate(
            {_id:id},
            {title,description, updateAt:Date.now()},

        )
         res.status(200).json({
            success: true,
            message: 'Todos fetched successfully',
            data: todo,
        });

       

    }

    catch (err){

        
        console.log(err);
        res.status(500).json({
            success: false,
            data:"Internal server error",
            message: err.message,
        });
      
      
    }


}