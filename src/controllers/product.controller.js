let productservice=require('../services/product.service')

let getfinalproducts=async (req,res)=>{
    let finalproducts=await productservice.getallproducts();
    res.status(200).json(finalproducts)
} 


const storeallproducts=async(req,res)=>{
    await productservice.createallproducts(req.body)
    res.status(201).json({msg:"product stored successfully"})
}
  const deletepro=async(req,res)=>{

  await productservice.deletetheproduct(req.params.id)
  res.json({"msg":"product is deleted succesfully"})
}

const updatepro=async(req,res)=>{

  await productservice.updatetheproducts(req.params.id,req.body)
  res.json({"msg":"product is updated succesfully"})
}

module.exports={getfinalproducts,storeallproducts,deletepro,updatepro}      

