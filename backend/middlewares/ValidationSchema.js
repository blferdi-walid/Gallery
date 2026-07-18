
const { body } = require('express-validator');

const validateCourse = ()=>{
  return [
            body('title').notEmpty().withMessage("title is required").isLength({min: 2}).withMessage(" minimum length is 2")
            ,
            body('price').notEmpty().withMessage("price is required").isLength({min: 1}).withMessage(" minimum length is 1")
          ]
} 


module.exports = {validateCourse}