import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../modals/User.js';

const generateToken=(id,role)=>{
    return jwt.sign({id,role},process.env.JWT_SECRET,{expiresIn:'7d'})
}

export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

      
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const hashed=await bcrypt.hash(password,10);

        const newUser = new User({ name, email, password: hashed, role: "user" });
        await newUser.save();

        const token=generateToken(newUser._id, newUser.role)
  
     res.status(201).json({
      token,
      user: { id: newUser._id, name: newUser.name, email: newUser.email ,role: newUser.role}
    });

  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ message: error.message });
  }
};


 export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // 2. compare password with hashed one in DB
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // 3. return token
    const token = generateToken(user._id, user.role);

    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role  }
    });

  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: error.message });
  }
};

export default { register, login };
