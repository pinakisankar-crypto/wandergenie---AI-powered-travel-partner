import jwt from "jsonwebtoken";

const protect = (req, res, next) => {
    const authHeader = req.headers.authorization;
    try {
        if (!authHeader) {
            return res
                .status(401)
                .send({ status: "error", message: "Unauthorized: No token provided" });
        }
        const token = authHeader.split(" ")[1];

        if (!token) {
            return res
                .status(401)
                .send({ status: "Unauthorized", message: "No token provided" });
        }

        const verifyToken = jwt.verify(token, process.env.JWT_SECRET);

        if (!verifyToken) {
            return res.status(401).send({
                status: "Unauthorized",
                message: "token expired or invalid token",
            });
        }

        req.user = verifyToken;
        next();
    } catch (error) {
        res.status(401).send({ status: "error", message: "Unauthorized" });
    }
};

export default protect;