const express = require('express');
const { createArtiste, getOneArtiste, getAllArtiste, updateOneArtiste, deleteOneArtiste } = require('../controller/artisteController');
// const {createArtiste} = require('../controller/artistController.js');




const router = express.Router();

router.post('/artiste', createArtiste);
router.get('/artiste/:id', getOneArtiste);
router.get('/artiste', getAllArtiste);
router.put('/artiste/:id',updateOneArtiste);
router.delete('/artiste/:id', deleteOneArtiste);

module.exports = router;