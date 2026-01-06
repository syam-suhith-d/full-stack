var express = require("express")

var router = express.Router()

var uploads =   require("../middleware/upload")
const { createproduct, getallproducts, getsingleproduct, updateproduct, deleteproduct } = require("../controllers/productcontroller")
const { authmiddleware } = require("../middleware/authmiddleware")

router.post("/create",authmiddleware,uploads.single("image"),createproduct)

router.get("/allproducts",getallproducts)

router.get("/allproducts/:id",getsingleproduct)

router.put(
  "/update/:id",
  uploads.single("image"),   // 👈 IMPORTANT
  updateproduct
);


router.delete("/delete/:id",deleteproduct)

module.exports = router