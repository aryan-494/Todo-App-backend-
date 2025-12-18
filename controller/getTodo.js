// import the Todo model

const Todo = require('../models/Todo');


exports.getTodo = async (req, res) => {  

    try{ 
        // Fetch all Todo items from the database
        const todos = await Todo.find({});

        // response 
        res.status(200).json({
            success: true,
            message: 'Todos fetched successfully',
            data: todos,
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

exports.getTodoById= async(req,res)=>{ 
    try{ 
        // Extract the id from the request parameters
        const id= req.params.id;
        // Fetch the Todo item with the specified id from the database
        const todo= await Todo.findById({_id:id})
        // data For given is not found 
        if(!todo){
            return res.status(404).json({
                success:false,
                message: 'Todo not found for the given id',
            });
        }
        // data for given id is found 
        res.status(200).json({
            success:true,
            message: `Todo fetched successfully for the given${id} `,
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
