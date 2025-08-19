import { Router } from "express"
import { ProductsController } from "../controllers/products-controller"

const productsRoutes = Router()
const productsController = new ProductsController()

productsRoutes.get("/", productsController.index) // list all products
productsRoutes.post("/", productsController.create) // create a new product
productsRoutes.put("/:id", productsController.update) // update a product
productsRoutes.delete("/:id", productsController.remove) // delete a product

export { productsRoutes }