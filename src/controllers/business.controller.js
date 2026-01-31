import BusinessDAO from "../dao/BusinessDAO.js";

const businessDAO = new BusinessDAO();

export const getBusinesses = async (req, res) => {
  try {
    const businesses = await businessDAO.getAll();
    res.send({ status: "success", payload: businesses });
  } catch (error) {
    res.status(500).send({ status: "error", error: error.message });
  }
};

export const createBusiness = async (req, res) => {
  try {
    const business = req.body;
    const result = await businessDAO.create(business);
    res.send({ status: "success", payload: result });
  } catch (error) {
    res.status(500).send({ status: "error", error: error.message });
  }
};
