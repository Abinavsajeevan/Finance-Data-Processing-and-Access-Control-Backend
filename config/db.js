const mongoose = require('mongoose');

const dbConnect = async() => {
    try {
    await mongoose.connect(process.env.MONGO_URI).then(() => console.log(`✅database connected Succesfully`)).catch((err) => console.error(err));
    } catch ( err ) {
        console.error(`❌fail to connect Database error: ${ err }`);
    }
}

module.exports = dbConnect;