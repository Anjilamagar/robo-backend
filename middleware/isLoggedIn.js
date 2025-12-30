import jwt from 'jsonwebtoken'

export const isLoggedIn = async (req, res, next) => {
    try {
        // console.log("hello")
        console.log("hello token ",req.headers.authorization);
        console.log(req)
// return res.send(req.headers.authorization)
        const token = req.headers.authorization?.split(" ")[1]
        return res.send(token)
        if (!token) {
            return res.status(401).json({
                message: "login required"
            })
        }
        const decoded = await jwt.verify(token, 'secretpassword')
        req.user = decoded

        next()

        // return res.send(decoded)

    } catch (error) {
        res.status(402).json({
            message: "Error ccured in middleware of isloggedIn.",
            error: error.message
        })

    }
}