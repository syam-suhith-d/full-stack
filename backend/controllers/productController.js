var updateproduct = async (req, res) => {
    try {
        const { title, description, price } = req.body;

        const updatedData = {
            title,
            description,
            price
        };

        // ✅ image update
        if (req.file) {
            updatedData.image = req.file.path; // or req.file.filename
        }

        const updatesingleproduct = await products.findByIdAndUpdate(
            req.params.id,
            updatedData,
            { new: true }
        );

        if (!updatesingleproduct) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json({
            message: updatesingleproduct,
            a: "updated details successfully"
        });

    } catch (error) {
        res.status(500).json({ message: "Update failed", error });
    }
};

const { uploadToCloudinary } = require("../helpers/cloudinaryHelper")
var products = require("../models/products")
const { all } = require("../routes/auth")

var createproduct = async(req,res)=>{
try{
        var {title,description,price}= req.body

    if(!title || !description || !price){
        return res.status(200).json({message : "please fill all the fields"})
    }
    
    if(!req.file){
        return res.status(200).json({message : "upload the file !!"})
    }

    var {url,publicid }= uploadToCloudinary(req.file.path)

    var newproduct = await products.create({
        title,description,price,image:{
            url : req.file.path,
            publicid : req.file.filename
        }
    })
    return res.status(200).json({message : "product created succesfully", a:newproduct})

}
catch(error){
    console.log(error,"error");
}

}


var getallproducts = async(req,res)=>{
    var allproducts = await products.find()
    res.status(200).json({message : allproducts})
}

var getsingleproduct = async (req, res) => {
    try {
        const singleproduct = await products.findById(req.params.id);

        if (!singleproduct) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json({ message: singleproduct });
    } catch (error) {
        res.status(500).json({ message: "Invalid product ID" });
    }
};

var updateproduct = async (req, res) => {
    try {
        const { title, description, price } = req.body;

        const updatedData = {
            title,
            description,
            price
        };

        // ✅ image update
        if (req.file) {
            updatedData.image = req.file.path; // or req.file.filename
        }

        const updatesingleproduct = await products.findByIdAndUpdate(
            req.params.id,
            updatedData,
            { new: true }
        );

        if (!updatesingleproduct) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json({
            message: updatesingleproduct,
            a: "updated details successfully"
        });

    } catch (error) {
        res.status(500).json({ message: "Update failed", error });
    }
};


var deleteproduct = async(req,res)=>{
    try{
        const{title,description,price,image} = req.body

        var deleting = await products.findByIdAndDelete(req.params.id,{
            title,description,price
        })
        res.status(200).json({message : deleting,a: "product deleted succesfully"})
    }
    catch(error){
        console.log(error,"error");
    }
}



module.exports = {createproduct,getallproducts,getsingleproduct,updateproduct,deleteproduct}