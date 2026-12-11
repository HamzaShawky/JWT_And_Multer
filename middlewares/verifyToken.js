// Imports
const JWT = require('jsonwebtoken');


async function verifyToken(request, response, next) {

    try {

        const auth = request.headers?.authorization;
        if(!auth){
            return response.status(401).jsend.error("Unauthorized");
        }

        const [type, token] = auth.split(" ");
        if(type !== "Bearer" || !token){
            return response.status(401).jsend.error("Unauthorized");
        }

        const payload = JWT.verify(token, process.env.JWT_SECRET);

        request.payload = payload;

        next();

    } catch (error) {
        console.log(error)
        response.status(500).jsend.error("Iternal Server error");
    }
}

// Exports
module.exports = {
    verifyToken
} ; 