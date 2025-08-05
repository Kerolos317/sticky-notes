import jwt from "jsonwebtoken";

const auth = (req, res, next) => {
  try {
    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = header.split(" ")[1];
    const decoded = jwt.verify(token, "secret-key"); 

    req.userId = decoded.userId; 
    next(); 
  } catch (err) {
    res.status(401).json({ message: "Invalid or expired token", error: err.message });
  }
};

export default auth;
