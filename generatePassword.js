import bcrypt from "bcryptjs";

const generatePassword = async () => {
  const hashedPassword = await bcrypt.hash("123456", 10);

  console.log(hashedPassword);
};

generatePassword();
