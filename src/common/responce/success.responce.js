export const successResponce = ({ res, status, message, data } = {}) => {
  res.status(status).json({
    message,
    data,
  });
};
