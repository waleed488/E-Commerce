import express from "express";
import multer from "multer";




import { createProduct, deleteProduct, getAllProducts, getProductById } from "../Controller/ProductController.js";


const storage=multer.diskStorage({
    destination:function(req,file,cb){
        cb(null,"uploads/")
    },
    filename:function(req,file,cb){
        cb(null,Date.now()+file.originalname)
    }
})

const upload=multer({storage:storage})

const Productroute = express.Router();

  Productroute.post('/productadd',
     upload.fields([
    { name: "image0", maxCount: 1 },
    { name: "image1", maxCount: 1 },
    { name: "image2", maxCount: 1 },
    { name: "image3", maxCount: 1 },
  ]),
    createProduct)
  Productroute.get('/',getAllProducts)
  Productroute.get('/:id',getProductById)
  Productroute.delete('/:id',deleteProduct)

  export default Productroute;
  