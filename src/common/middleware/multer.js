import multer from "multer";

export const uploadImage = () => {
  //multer.diskStorage() ->>> لة هرفع على Local storage
  //multer.memoryStorage() ->>> لو هرفع على cloud , aws
  //cb ->>> call back
  const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, "uploads");
    },
    filename: function (req, file, cb) {
      const uniquName = Date.now() + Math.round(Math.random() * 1e9);
      cb(null, file.fieldname + "-" + uniquName + file.originalname);
    },
  });
  const upload = multer({ storage });
  return upload;
};
