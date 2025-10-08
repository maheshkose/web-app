import { User } from "../Models/User.js";

export const generateToken = (user, message, statusCode, res) => {
  const token = user.generatejsonwebtoken();
  const cookieName = user.role === "admin" ? "adminToken" : "clientToken";

  const { password, ...safeUser } = user.toObject();

  res.status(statusCode).cookie(cookieName, token, {
    expires: new Date(
      Date.now() + process.env.COOKIE_EXPRIRE * 24 * 60 * 60 * 1000
    ),
    httpOnly: true,
    //localhost
    secure:false,
    sameSite:"lax"
    //production 
    // secure:true,
    // sameSite:"none"
  }).json({
    success:true,
    message,
    safeUser,
    token

  });
};
