const mongoose = require('mongoose')

const userschema = new mongoose.Schema({

  id:{
    type:Number,
    required:true,
     unique: true
  },

  name: {
    type: String,
    required: true
  },
 
  email: {
    type: String,
    required: true
  },
  
})

module.exports = mongoose.model('User', userschema)
