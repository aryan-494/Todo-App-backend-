// import the Todo model

const Todo = require('../models/Todo');


exports.createTodo = async (req, res) => {  

    try{
        const{id}=id.params;
        await Todo.findByIdAndDelete(id);

        res.json({
            success:true,
            message:"Todo deleted successfully",
        })

      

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