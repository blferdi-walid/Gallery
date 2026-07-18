
const {  validationResult } = require('express-validator');

const Course = require('../models/course.model')

//get all coures from COursesDB
const getAllCourses = async (req,res) => {
  const courses = await Course.find()
  res.json(courses)
}


const getSingleCourse = async (req,res)=>{
  try{

    const course = await Course.findById(req.params.courseId)
    if(!course){
      return res.status(404).json({msg:'course not found'})
    }
    res.json(course)
  }catch(err){
      return res.status(400).json({msg:'invalid Object ID'})
  }
}


const AddNewCourse = async (req, res) => {
  const errors = validationResult(req)

  if(!errors.isEmpty()){
      return res.status(400).json(errors.array())
  }  
  const newCourse = new Course(req.body)
  await newCourse.save()
  res.status(201).json(newCourse);
}

const UpdateCourse = async (req,res)=>{
    try {
        const course = await Course.findByIdAndUpdate(
            req.params.courseId,
            req.body,
            { new: true, runValidators: true }
        )
        if (!course) {
            return res.status(404).json({ msg: 'Course not found' })
        }
        res.json(course)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}


const DeleteCourse = async (req,res) => {
  try {
        const course = await Course.findByIdAndDelete(req.params.courseId)
        if (!course) {
            return res.status(404).json({ msg: 'Course not found' })
        }
        res.json({ msg: `Successfully deleted course ${req.params.courseId}`, deleted: course })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

module.exports ={
  getAllCourses,
  getSingleCourse,
  AddNewCourse,
  UpdateCourse,
  DeleteCourse
}