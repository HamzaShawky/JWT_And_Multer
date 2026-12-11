// Imports
const jsend = require('jsend');
const JWT = require('jsonwebtoken');
const bcryptjs = require('bcryptjs');
const profileValidation = require('../validations/profile.validate');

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
async function getProfile(request, response) {
    try {

        let payload = request.payload;

        let user = users.find(user => user.id == payload.id);
        if(!user){
            return response.status(404).jsend.error("user not found")
        }

        let {password, ...withoutPassword} = user;
        response.status(200).jsend.success(withoutPassword);

    } catch (error) {
        console.log(error)
        response.status(500).jsend.error("Iternal Server error");
    }
}

async function updateProfile(request, response) {
    try {

        const {error,value} = profileValidation.updateProfile.validate(request.body);
        if(error){
            return response.status(400).jsend.error("bad request")
        }

        let payload = request.payload;

        let user = users.find(user => user.id == payload.id);
        if(!user){
            return response.status(404).jsend.error("user not found")
        }

        user.name = value.name;
        if(value.email){
            let findUser = users.find(user => user.email === value.email);
            if(findUser){
                return response.status(409).jsend.error("conflict")
            }
            user.email = value.email
        }


        let {password, ...withoutPassword} = user
        return response.status(200).jsend.success(withoutPassword);



    } catch (error) {
        console.log(error)
        response.status(500).jsend.error("Iternal Server error");
    }
}

async function uploadImage(request, response) {
    try {

        if(!request.file){
            return response.status(400).jsend.error("bad request");
        }

        let payload = request.payload
        console.log(payload)
        let user = users.find(user => user.id === payload.id);
        if(!user){
            return response.status(404).jsend.error("not found");
        }

        user.profileImage = request.file.path;

        let {password, ...withoutPassword} = user;
        response.status(200).jsend.success({data : withoutPassword
            ,path: request.file.path
        });

    } catch (error) {
        console.log(error)
        response.status(500).jsend.error("Iternal Server error");
    }
}

// Exports
module.exports = {
    getProfile, updateProfile, uploadImage
}