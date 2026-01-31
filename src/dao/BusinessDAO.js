import { businessModel } from "./models/business.model.js";

export default class BusinessDAO {
  getAll = async () => {
    return await businessModel.find();
  };

  getById = async (id) => {
    return await businessModel.findById(id);
  };

  create = async (business) => {
    return await businessModel.create(business);
  };
}
