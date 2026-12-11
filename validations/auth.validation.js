// Imports
const Joi = require('joi');

// Schema
const registerSchema = Joi.object({
    name : Joi.string().min(3).required(),
    email: Joi.string().email().trim().lowercase().required(),
    password: Joi.string().min(8).required(),
})

const loginSchema = Joi.object({
    email: Joi.string().email().trim().lowercase().required(),
    password: Joi.string().min(8).required(),
})

const verifySchema = Joi.object({
    email: Joi.string().email().trim().lowercase().required()
})


// Exports
module.exports = {
    registerSchema,loginSchema,verifySchema
}