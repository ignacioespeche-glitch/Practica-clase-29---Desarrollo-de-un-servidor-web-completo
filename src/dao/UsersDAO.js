import { usersModel } from "./models/users.model.js";

export default class UsersDAO {
  getAll = async () => {
    return await usersModel.find();
  };

  getById = async (id) => {
    return await usersModel.findById(id);
  };

  create = async (user) => {
    return await usersModel.create(user);
  };

  update = async (id, user) => {
    return await usersModel.updateOne({ _id: id }, user);
  };
}
