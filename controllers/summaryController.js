const Transaction = require('../models/Transaction');

const getSummary = async (req, res) => {
    try{
        const transaction = await Transaction.find({ userId: req.user.id });
      
        let income = 0;
        let expense = 0;
      
        transaction.forEach(e => {
          if (e.type === 'income') income += e.amount;
          else expense += e.amount;
        });
      
        res.status(200).json({
          totalIncome: income,
          totalExpense: expense,
          balance: income - expense
        });

    }catch(e) {
        console.log('error occured', e)
        res.status(400).json({error:e})
    }
};

module.exports = getSummary;