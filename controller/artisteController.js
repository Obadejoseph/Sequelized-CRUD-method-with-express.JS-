// import the model
const Artiste = require('../models/artiste');
const artisteModel = require('../models/artiste');


// POST: Create an artiste
exports.createArtiste = async (req,res)=>{
try {
    const {name,country,gender,genre,is_married,record_label} = req.body;

// create a new instance of the model and save to the database automatically
    const newArtiste = await artisteModel.create({
        name,
        country,
        gender,
        genre,
        is_married,
        record_label

    });

    // send a success response

    res.status(200).json({
        message:'created successfuly',
        data: newArtiste
    });
} catch (error) {
    res.status(500).json({
       message: error.message
    })
}
};

// read : get all Artiste

exports.getAllArtiste = async (req,res)=>{
try {
    
    const Artiste = await artisteModel.findAll();
    res.status(200).json({
        message: `found all user`, 
        data: Artiste
    })
} catch (error) {
    res.status(500).json({
        error:error.message
    });
    
}
};

// to get one artiste
exports.getOneArtiste = async (req,res) => {
   try {
    const {id} = req.params;
    const Artiste = await artisteModel.findByPk(id);
    if (!Artiste) {
        res.status(404).json({
            message: `Artiste with ID: ${id} not found`
        })
    }
    // send a success response
    res.status(200).json({
        message:'Artiste found',
        data: Artiste
    })
    // const {name,gender, is_married,country,genre,record_label} = req.body;
   } catch (error) {
    res.status(500).json({
        message:error.message
    })
   } 
};

// to UPDATE everyone without a last name to "Doe"
exports.updateOneArtiste = async (req,res)=> {
    try {
        const {id} = req.params;
        const {name,country,gender,genre,is_married,record_label} = req.body;

    const updateArtiste =    await Artiste.update(
  { name:name,
    country:country,
     genre:genre,
    gender:gender,
genre:genre,
is_married:is_married,
record_label:record_label},
  {
    where: {
      id: id,
    },
  },
);
if (updateArtiste) {
    const updateUser = await Artiste.findOne({where: {id}});

return res.status(200).json({
    message:'Updated successfully',
    data: updateArtiste

})
}return res.status(404).json
({message:"User updated",
data:updateOneArtiste
});
    } catch(error){
        res.status(500).json({
            message:error.message
        })
        
    }
};
// Delete everyone named 
exports.deleteOneArtiste = async (req,res) =>{
    
try {
     const {id} = req.params;
        
    const deleteArtiste = await Artiste.destroy(
       
{
      where: {
        id: id,
      },
    });
    if (deleteArtiste) {
   
    return res.status(200).json({
        message: 'Artiste deleted Successfully',
        data: deleteArtiste
    })

}return res.status(400).json({
    message: 'user not deleted',
    data: deletArtiste
}); 
}catch(error) {
    res.status(500).json({
        message:error.message
    })
}

};
