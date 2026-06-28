import jwt from "jsonwebtoken";
import { env } from "../../config/env.service.js";
export const genereateToken = (userId, host, role) => {
  let signiture = "";
  let refreshSigniture = "";

  switch (role) {
    case 0:
      signiture = env.token_user_password;
      refreshSigniture = env.refresh_token_user_password;
      break;
    case 1:
      signiture = env.token_admin_password;
      refreshSigniture = env.refresh_token_admin_password;
    default:
      break;
  }
  const accessToken = jwt.sign({ id: userId }, signiture, {
    notBefore: "10s",
    expiresIn: "30m",
    audience: [role],
    issuer: host,
  });
  const refreshToken = jwt.sign({ id: userId }, refreshSigniture, {
    notBefore: "30s",
    expiresIn: "1y",
    audience: [role],
    issuer: host,
  });
  return { accessToken, refreshToken };
};

export const generateNewAccessToken = (refreshToken, host) => {
  let signiture = "";
  const decodedToken = jwt.decode(refreshToken);
  console.log(decodedToken);
  switch (decodedToken.aud[0]) {
    case 0:
      signiture = env.token_user_password;
      break;
    case 1:
      signiture = env.token_admin_password;
    default:
      break;
  }
  const decodedUser = jwt.sign({ id: decodedToken.id }, signiture, {
    notBefore: "30s",
    expiresIn: "30m",
    audience: [decodedToken.aud[0]],
    issuer: host,
  });
  return decodedUser;
};
