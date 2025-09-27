import Product from '../models/product.js'

export const CreateProduct = async (req, res) => {
    try {
        const product = new Product(req.body);
        await product.save ();
        res.status (201).json(product);
    } catch (err) {
        res.status(400).json({error:err.mesagge});
    }
};

export const getProducts = async (req,res) => {
    try {
            const products = await Product.find();// se usa para mostarar todos los productos y el findone para solo uno//
            res.json(products);
    } catch (err) {
            res.status(500).json({error: err.message})
    }
};

export const getProductById = async(req,res) => {
    try{
        const product = await
        Product.findbyId(req.params.id);
        if(!product) return res.status(404).json({error:'producto no encontrado'});
        res.json(product);
    }catch (err){
            res.status(500).json({erorr:err.message});
    }
};

export const updateProduct = async (req,res) => {
    try {
        const product = await Product.findbyIdAndUpdate(req.params.id,req.body,{new:true});
        if(!product) return res.status(404).json({error:'producto no encontrado'});
        res.json(product)
    }catch (error) {
        res.status(400).json({error:err.message});
    }
};

export const getProductPriceByBarcode = async (req,res) => {
    try {
        const {barcode} = req.params;
        const product = await Product.findOne
        ({barcode}, 'name price image');
        if(!product){
            return res.status(400).json ({error:'Producto no encontrado'});
        }
        res.json(product);
    } catch (err) {
        res.status(500).json({error:'Error en el servidor'});
    }
};

export const delateProduct = async (req,res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if(!product){
            return res.status(404).json({error:'Producto no encontrado'});
        }
        res.json({message:'Producto eliminado'});
    } catch (err) {
        res.status(500).json({error:err.mesagge});
    }
};
