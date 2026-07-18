const express = require('express')
const courseControler = require('../controllers/courses.controller')

const { validateCourse } = require('../middlewares/ValidationSchema')
const router = express.Router()

//crud operation

router.route('/')
        // get all courses
          .get( courseControler.getAllCourses)
          // creat new courses
          .post(validateCourse (),courseControler.AddNewCourse);

router.route('/:courseId')
        // get single course
        .get(courseControler.getSingleCourse)
        //update course information
        .patch( courseControler.UpdateCourse)
        // delete course
        .delete(courseControler.DeleteCourse)


module.exports = router