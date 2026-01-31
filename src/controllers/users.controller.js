import UsersDAO from "../dao/UsersDAO.js";

const usersDAO = new UsersDAO();

export const getUsers = async (req, res) => {
  try {
    const users = await usersDAO.getAll();
    res.send({ status: "success", payload: users });
  } catch (error) {
    res.status(500).send({ status: "error", error: error.message });
  }
};

export const createUser = async (req, res) => {
  try {
    const user = req.body;
    const result = await usersDAO.create(user);
    res.send({ status: "success", payload: result });
  } catch (error) {
    res.status(500).send({ status: "error", error: error.message });
  }
};
