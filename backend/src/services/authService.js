const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require('jsonwebtoken');


const registerUser = async ({name,email,password }) => {
   

        if(!email || !password)
        {
            throw new Error("Email and password required");
        }
       
        const existingUser = await User.findOne({email});
        if(existingUser)
        {
           throw new Error("User already exists");
        }

        const hashedpassword = await bcrypt.hash(password,10);

        const user = await User.create( {
            name,
            email,
            password:hashedpassword
        });


   return user;

};


const loginUser = async({email , password}) =>{

    const exists = await User.findOne({email});

     if (!exists) {
            throw new Error("Invalid Credentials");
        }


    const isMatch = await bcrypt.compare(password , exists.password);
         
       if(!isMatch)
       {
          throw new Error("Invalid credentials");
       }


        const token = jwt.sign(
            { userId: exists._id, role: exists.role },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        )

        return {
          token,
         user: {
             id: exists._id,
             email: exists.email,
            role: exists.role
    }
};
    
};

module.exports = { registerUser, loginUser };
