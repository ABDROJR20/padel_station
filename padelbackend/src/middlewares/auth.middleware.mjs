import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
  try {
    // const token = req.headers.authorization?.split(" ")[1];
    const token = req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
      return res.status(401).json({ message: "Please authenticate." });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    next();
  } catch (error) {
    return res.status(401).json({ message: "Please authenticate." });
  }
};

export default authMiddleware;
