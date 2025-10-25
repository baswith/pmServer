const projectDetails = require('../Model/ProjectModel')

exports.addProjectController = async (req, res) => {
    console.log("Inside addProjectController");

    const { projectID, projectName, projectManager, teamMembers, startDate, endDate, status, budget } = req.body


    try {
        const existingProject = await projectDetails.findOne({ projectID })
        if (existingProject) {
            res.status(403).json("Project Already Added")
        }
        else {
            const result = new projectDetails({ projectID, projectName, projectManager, teamMembers, startDate, endDate, status, budget })
            console.log(result);
            if (result) {
                result.save()
                res.status(200).json(result)
            }

        }

    } catch (err) {
        res.status(401).json(err)
    }
}

exports.viewAllProjectController = async (req, res) => {


    

    try {
        const result = await projectDetails.find()
        console.log(result);
        if (result) {
            res.status(200).json(result)
        }



    } catch (err) {
        res.status(401).json(err)

    }
}

exports.editProjectController = async (req, res) => {
    console.log("Inside editProjectController");

    const {pid}=req.params

    const { projectID, projectName, projectManager, teamMembers, startDate, endDate, status, budget } = req.body

    try {
        const existingProject = await projectDetails.findOne({ projectID:pid })
        if (existingProject) {
            const result = await projectDetails.findOneAndUpdate({ projectID:pid }, { projectID, projectName, projectManager, teamMembers, startDate, endDate, status, budget }, { new: true })
            console.log(result);
            if(result){
                res.status(200).json(result)
            }
            
        }
        else{
            res.status(404).json("Project Not Found")
        }

    } catch (err) {
        res.status(401).json(err)
    }




}

exports.deleteProjectController = async(req,res)=>{
    const {pid}=req.params

    try{
        const existingProject=await projectDetails.findOne({projectID:pid})
        if(existingProject){
            const result=await projectDetails.findOneAndDelete({projectID:pid},{new:true})
            console.log(result);
            if(result){
                res.status(200).json(result)
            }
            

        }
        else{
            res.status(404).json("Project Not Found")
        }

    }catch(err){
        res.status(401).json(err)
    }

}

