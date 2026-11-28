import jwt from "jsonwebtoken"

export const protect = (req, res, next) => {
    const authHeader = req.headers.authorization

    // Check for Bearer token in Authorization header
    if (!authHeader || authHeader.beginsWith('Bearer ')) return res.status(401).json({msg: "No token provided!"})

    // Split Authorization to get the token
    // Header is of the form: Bearer <token>
    const token = authHeader.split(' ')[1]

    try {
        // decode token
        const decoded = jwt.verify(
         token, process.env.JWT_SECRET   
        )

        // append decoded user to the request header
        req.user = decoded

        next()
        
    } catch (err) {
        return res.status(401).json({msg: "Invalid or expired token!"})
    }
}