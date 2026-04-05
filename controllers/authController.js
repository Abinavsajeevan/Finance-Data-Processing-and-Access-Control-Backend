const bcrypt = require('bcrypt');
const User = require('../models/User');

//register members 
const register = async(req, res) => {
    try{
        const {name, email, password, role} = req.body;
        //if any fild is empty
        if(!name || !email || !password || !role) return res.status(400).json({message:'all fields are mandatory'});
        //if user already exist
        const existUser = await User.findOne({email});
        if(existUser) return res.status(400).json({message:'email already exist'})
    
        //if not password hashing
        const hashedPassword = await bcrypt.hash(password, 10);
    
        const user = await User.create({
            name,
            email, 
            password: hashedPassword,
            role
        });
        res.status(201).json(user)

    }catch(e) {
        console.log('error occured', e)
        res.status(402).json({error:e})
    }
}

//login members
const login = async(req, res) => {
    try {

        const {email, password} = req.body;
    
        if(!email || !password) return  res.status(400).json({message: 'All field are mandatory'});
    
        //if no user
        const user = await User.findOne({email});
        if(!user) return   res.status(400).json({message: 'User not found'});
    
        //if user and password checking
        const isUser = await bcrypt.compare(password, user.password);
        if(isUser) return  res.status(400).json({message: "Password mismatch"});
    
        const token = jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET
        );
    
        //storing token in cookies for verification
        console.log('storing it in to cookie');
        res.cookie('token', token, { httpOnly: true, maxAge: 24 * 60 * 60 * 1000, sameSite: 'lax'});
        
        res.status(200).json({ token })
    }catch(err) {
        console.log(err)
    }
}

module.exports = {
    register,
    login
}