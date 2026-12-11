// Imports
const Joi = require('joi');

// Schema
const updateProfile = Joi.object({
    name : Joi.string().min(3).required(),
    email: Joi.string().email().trim().lowercase(),
})





// Exports
module.exports = {
    updateProfile
}