const express = require('express');
const auth = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/dashboard', auth, (req,res)=>{

    if(req.user.role !== 'employee'){
        return res.status(403).json({
            message:'Access denied'
        });
    }

    res.json({
        message:'Welcome Employee'
    });

});

module.exports = router;