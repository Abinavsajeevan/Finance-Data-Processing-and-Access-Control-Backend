const Transaction = require("../models/Transaction")
const User = require("../models/User")

//creating transaction
const transactionCreate = async(req, res) => {
    try{
        const transaction = await Transaction.create({
            ...req.body,
            userId: req.user.id
        })
    
         res.status(201).json(transaction)
    }catch(e) {
        console.log('error occured', e)
        res.status(400).json({error:e})
    }
}

//showing transaction
const getTransaction = async(req, res) => {
    let transactions, user = null;
    try{
        //showing based on the role
        if(req.user.role === 'admin') {
            transactions = await Transaction.find();
            user = await User.find()
        }else if(req.user.role === 'analyst') {
            transactions = await Transaction.find()
        }else {
            transactions = await Transaction.find({userId: req.user.id}).sort({date:1})
        }
    
         res.status(200).json({transactions, user});
    }catch(e) {
        console.log('error occured', e)
         res.status(400).json({error:e})
    }
}

//updating transaction
const updateTransaction = async(req, res) => {
    try{
        await Transaction.findOneAndUpdate(
            {userId: req.params.id},
            { $set: req.body }
        )
    
         res.status(200).json({message:'updated successfully'})
    }catch(e) {
        console.log('error occured in updation', e)
         res.status(400).json({error:e})
    }
}

//deleting transaction
const deleteTransaction = async(req, res) => {
    try{
        await Transaction.findByIdAndDelete(req.params.id);
         res.status(200).json({ message: "Deleted" });
    }catch(e) {
        console.log('error occured', e)
         res.status(400).json({error:e})
    }
}

module.exports = {
    transactionCreate,
    getTransaction,
    updateTransaction,
    deleteTransaction
}