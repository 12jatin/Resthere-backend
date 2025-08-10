import jwt from "jsonwebtoken"

const isAuth = async (req, res, next) => {
  try {
    let { token } = req.cookies;

    if (!token) {
      return res.status(400).json({ message: "User doesn't have a token" }); // ⬅️ Add return
    }

    let verifyToken = jwt.verify(token, process.env.JWT_SECRET);

    if (!verifyToken) {
      return res.status(400).json({ message: "Invalid token" }); // ⬅️ Add return
    }

    req.userId = verifyToken.userId;
    next(); // Proceed to the next middleware or route

  } catch (error) {
    return res.status(500).json({ message: `isAuth error: ${error.message}` }); // ⬅️ Add return
  }
};

export default isAuth;
