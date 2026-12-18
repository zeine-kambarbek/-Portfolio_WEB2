function validateProfile(req, res, next) {
    const { name, email, professionalTitle, biography } = req.body;

    if (!name || !email || !professionalTitle || !biography) {
        return res.status(400).json({
            error: 'All fields are required: name, email, professionalTitle, biography'
        });
    }

    next();
}

module.exports = validateProfile;