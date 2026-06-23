import jwt from "jsonwebtoken";
import { env } from "../../config/env.service.js";
export const auth = (req, res, next) => {
  const { authorization } = req.headers;
  console.log(authorization);
  const [falgs, token] = authorization.split(" ");
  let signiture = "";
  switch (falgs) {
    case "Bearer":
      const decodedData = jwt.decode(token);
      switch (decodedData.aud[0]) {
        case 0:
          signiture = env.token_user_password;
          break;
        case 1:
          signiture = env.token_admin_password;
        default:
          break;
      }
      const decodedUser = jwt.verify(token, signiture);
      req.user = decodedUser;
      next();
      break;
    case "Basic":
      const basicToken = Buffer.from(token, "base64").toString();
      const [email, password] = basicToken.split(":");
      break;
    default:
      break;
  }
};
