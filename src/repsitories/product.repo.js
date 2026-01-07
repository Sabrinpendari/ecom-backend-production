
let products=require('../moduls/product.modul')
const fetchproducts=async ()=>{
   return await products.find()
}

const createproducts=async(payload)=>{
    return await products.create(payload)
}

const updateproducts=(id,payload)=>{
  return products.findByIdAndUpdate(id,payload)
}

const deleteproducts=(id)=>{
  return products.findByIdAndDelete(id)
}

module.exports={fetchproducts,createproducts,deleteproducts,updateproducts}