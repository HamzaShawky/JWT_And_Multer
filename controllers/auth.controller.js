// Imports
const jsend = require('jsend');
const bcryptjs = require('bcryptjs');
const authValidation = require('../validations/auth.validation');
const transporter = require('../utils/email.service');
const JWT = require('jsonwebtoken');

// User 
const users = [
    {
        id: 1,
        name: "Sara Ahmed",
        email: "sara@example.com",
        password: bcryptjs.hashSync("sara1234N", 10),
        isVerified: false,
        profileImage: null
    },

]



// Controllers
async function register(request, response) {
    try {
        const { error, value } = authValidation.registerSchema.validate(request.body);
        if (error) {
            return response.status(400).jsend.error("bad request");
        }

        let user = users.find(user => user.email === value.email);
        if (user) {
            return response.status(409).jsend.error("conflict");
        }
        const hashedPassword = await bcryptjs.hash(value.password, 10);

        let newUser =
        {
            id: users.length + 1,
            ...value,
            password: hashedPassword,
            isVerified: false,
            profileImage: null
        };

        users.push(newUser);

        try {

            await transporter.sendMail({
                to: newUser.email,
                from: process.env.SMTP_USER,
                subject: "verification emai",
                text: "Hello User"
            })

        } catch (error) {
            console.log(error.message);
        }


        const { password, ...userwithoutPassword } = newUser;
        response.status(201).jsend.success(userwithoutPassword);


    } catch (error) {
        return response.status(500).jsend.error("Internal Server error");
    }
}

async function login(request, response) {
    try {
        const { error, value } = authValidation.loginSchema.validate(request.body);
        if (error) {
            return response.status(400).jsend.error("bad request");
        }

        let user = users.find(user => user.email === value.email);
        if (!user) {
            return response.status(401).jsend.error("email or password is incorrect");
        }
        const isMatch = await bcryptjs.compare(value.password, user.password);
        if (!isMatch) {
            return response.status(401).jsend.error("email or password is incorrect");
        }

        const token = JWT.sign({ id: user.id }, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES_IN,
        })

        const { password, ...userwithoutPassword } = user;
        response.status(200).jsend.success({
            data: userwithoutPassword,
            token: token
        });


    } catch (error) {
        console.log(error)
        response.status(500).jsend.error("Internal Server error");
    }
}

async function verificationEmail(request, response) {
    try {
        const { error, value } = authValidation.verifySchema.validate(request.body);
        if (error) {
            return response.status(400).jsend.error("bad request");
        }

        let user = users.find(user => user.email === value.email);
        if (!user) {
            return response.status(404).jsend.error("not found");
        }

        if(user.isVerified){
            return response.status(400).jsend.error("email is already verified");
        }

        await transporter.sendMail({
                to: user.email,
                from: process.env.SMTP_USER,
                subject: "verification emai",
                text: "verify your email here"
            });
        
        
        return response.status(200).jsend.success("we send a verification email");

    } catch (error) {
        console.log(error)
        response.status(500).jsend.error("Iternal Server error");
    }
}

// Exports
module.exports = {
    register, login, verificationEmail
}