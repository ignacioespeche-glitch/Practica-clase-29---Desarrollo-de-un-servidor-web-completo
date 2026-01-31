import { ordersModel } from "./models/orders.model.js";

export default class OrdersDAO {
  getAll = async () => {
    return await ordersModel.find();
  };

  create = async (order) => {
    return await ordersModel.create(order);
  };
}
