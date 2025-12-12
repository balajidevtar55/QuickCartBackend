// backend/controllers/product.controller.js

import Product from "../models/product.models.js";
import QRCode from "qrcode";


// Create product
export const createProduct = async (req, res) => {
  try {
    const { 
        name,
        description,
        category,
        sku,
        stock,
        brand,
        location,
        supplier,
        warranty,
        discount
      } = req.body;
    
      if (!name) {
        return res.status(400).json({ error: 'Product name is required to generate QR code' });
      }
    
  
        const qrText = `
          Name: ${name}
          Description: ${description}
          Category: ${category}
          SKU: ${sku}
          Stock: ${stock}
          Brand: ${brand}
          Location: ${location}
          Supplier: ${supplier}
          Warranty: ${warranty}
          Discount: ${discount}
        `;
    
        const qrCodeDataUrl = await QRCode.toDataURL(qrText);
          
        const productData = { ...req.body,price:discount, qrCode: qrCodeDataUrl };
      
    const newProduct = await Product.create(productData);
    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product: newProduct,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get all products
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json({ success: true, products });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get single product
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product)
      return res.status(404).json({ success: false, message: "Product not found" });

    res.json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Update product
export const updateProduct = async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated)
      return res.status(404).json({ success: false, message: "Product not found" });

    res.json({ success: true, message: "Product updated", product: updated });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Delete product
export const deleteProduct = async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);

    if (!deleted)
      return res.status(404).json({ success: false, message: "Product not found" });

    res.json({ success: true, message: "Product deleted" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const generateQUERCodeForProduct = async (req, res) => {
    const {  name,price,description } = req.body;
   
       if (!name && !price && !description) {
           return res.status(400).json({ error: 'Text is required to generate QR code' });
       }
   
       try {
           // Generate QR code as Data URL (base64 PNG)
           const data = `Name: ${name}, Price: ${price}, Description: ${description}`;
           const qrCodeDataUrl = await QRCode.toDataURL(data); 
           res.json({ qrCode: qrCodeDataUrl });
       } catch (error) {
           res.status(500).json({ error: 'Failed to generate QR code' });
       }

}