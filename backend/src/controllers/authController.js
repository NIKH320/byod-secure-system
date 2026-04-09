const {registerUser} = require('../services/authService');
const { loginUser } =  require('../services/authService');

const signup = async(req , res)=> {
    
  

  try{
    const user = await registerUser(req.body);
        res.status(201).json({ message: "User registered successfully", user });
  }
  catch(error){
        res.status(400).json({message : error.message });
  }
};




const login = async(req , res)=> {
    
   try {
    const data = await loginUser(req.body);
    res.json(data);
  } catch (error) {
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};

module.exports = {signup , login};
