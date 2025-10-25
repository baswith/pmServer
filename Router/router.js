const express=require('express')
const router=express.Router()
const projectController=require('../Controllers/projectController')


router.post('/add-project',projectController.addProjectController)

router.get('/view',projectController.viewAllProjectController)

router.put('/edit/:pid',projectController.editProjectController)

router.delete('/delete/:pid',projectController.deleteProjectController)







module.exports=router