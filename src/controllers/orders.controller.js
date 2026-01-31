import OrdersDAO from "../dao/OrdersDAO.js";
import UsersDAO from "../dao/UsersDAO.js";
import BusinessDAO from "../dao/BusinessDAO.js";

const ordersDAO = new OrdersDAO();
const usersDAO = new UsersDAO();
const businessDAO = new BusinessDAO();

export const getOrders = async (req, res) => {
  try {
    const orders = await ordersDAO.getAll();
    res.send({ status: "success", payload: orders });
  } catch (error) {
    res.status(500).send({ status: "error", error: error.message });
  }
};

export const createOrder = async (req, res) => {
  try {
    const { userId, businessId, products } = req.body;

    const user = await usersDAO.getById(userId);
    const business = await businessDAO.getById(businessId);

    if (!user || !business) {
      return res.status(404).send({ status: "error", error: "User or Business not found" });
    }

    let totalPrice = 0;
    const selectedProducts = products.map(index => {
      const product = business.products[index];
      totalPrice += product.price;
      return product;
    });

    const newOrder = {
      number: Date.now(),
      business: business.name,
      user: user.name,
      products: selectedProducts,
      totalPrice
    };

    const result = await ordersDAO.create(newOrder);

    user.orders.push(result._id);
    await usersDAO.update(user._id, user);

    res.send({ status: "success", payload: result });

  } catch (error) {
    res.status(500).send({ status: "error", error: error.message });
  }
};
