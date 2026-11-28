import jwt from "jsonwebtoken"


// this middleware protects the route and makes it accessible to only authenticated users
export const protect = (req, res, next) => {
    const authHeader = req.headers.authorization

    // Check for Bearer token in Authorization header
    if (!authHeader || !authHeader.startsWith('Bearer ')) return res.status(401).json({msg: "No token provided!"})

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

// this middleware restricts access to a route to a user with certain roles
export const restrictTo = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({msg: "Access denied!"})
        }

        next()
    }
}  