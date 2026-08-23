const userModel = require("../models/user.model");
const foodpartnerModel = require("../models/foodpartner.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

async function registerUser(req, res) {

    const { fullName, email, password } = req.body;

    const isUserAlreadyExists = await userModel.findOne({
        email
    })

    if (isUserAlreadyExists) {
        return res.status(400).json({
            message: "User already exists"
        })
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        fullName,
        email,
        password: hashedPassword
    })

    const token = jwt.sign({
        id: user._id,
    }, process.env.JWT_SECRET)

    res.cookie("token", token)

    res.status(201).json({
        message: "User registered successfully",
        user: {
            _id: user._id,
            email: user.email,
            fullName: user.fullName
        }
    })

}

async function loginUser(req, res) {
    const { email, password } = req.body;
    const user = await userModel.findOne({email})
    if(!user){
        return res.status(400).json({
            message : "Invalid Email or Password"
        })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if(!isPasswordValid){
        return res.status(400).json({
            message : "Invalid Email or Password"
        })
    }  
    
    const token = jwt.sign({
        id: user._id,
    }, process.env.JWT_SECRET)

    res.cookie("token", token)

    res.status(200).json({
        message: "User LoggedIn successfully",
        user: {
            _id: user._id,
            email: user.email,
            fullName: user.fullName
        }
    })
}

function logoutUser(req, res){
    res.clearCookie("token");
    res.status(200).json({
        message :"Logged Out"
    });
}

async function registerFoodPartner(req, res) {
    const {name, contactName, websiteUrl, address, email, password} = req.body;

    const accountExists = await foodpartnerModel.findOne({email})
    if(accountExists){
        return res.status(400).json({
            message :"Food Partner Already Exits"
        })
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const foodpartner = await foodpartnerModel.create({
        name,
        email,
        password : hashedPassword,
        contactName,
        websiteUrl,
        address
    })

     const token = jwt.sign({
        id: foodpartner._id,
    }, process.env.JWT_SECRET)

    res.cookie("token", token)

    res.status(201).json({
        message: "Food Partner registered successfully",
        foodpartner: {
            _id: foodpartner._id,
            email: foodpartner.email,
            name: foodpartner.name,
            contactName: foodpartner.contactName,
            websiteUrl: foodpartner.websiteUrl,
            address: foodpartner.address
        }
    })



}

async function loginFoodPartner(req, res) {
    const { email, password } = req.body;
    const foodpartner = await foodpartnerModel.findOne({email})
    if(!foodpartner){
        return res.status(400).json({
            message : "Invalid Email or Password"
        })
    }

    const isPasswordValid = await bcrypt.compare(password, foodpartner.password);
    if(!isPasswordValid){
        return res.status(400).json({
            message : "Invalid Email or Password"
        })
    }  
    
    const token = jwt.sign({    
        id: foodpartner._id,
    }, process.env.JWT_SECRET)

    res.cookie("token", token)

    res.status(200).json({
        message: "Food Partner LoggedIn successfully",
        foodpartner: {
            _id: foodpartner._id,
            email: foodpartner.email,
            fullName: foodpartner.fullName
        }
    })
}

function logoutFoodPartner(req, res){
    res.clearCookie("token");
    res.status(200).json({
        message :"Food Partner Logged Out"
    });
}

module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    registerFoodPartner,
    loginFoodPartner,
    logoutFoodPartner
}