const isDoctorMiddleware = (req, res, next) => {
  if (req.user.role !== 'doctor') {
    return res.status(403).json({ success: false, message: 'Only doctors allowed' });
  }
  next();
};

const isPatientMiddleware = (req, res, next) => {
  if (req.user.role !== 'patient') {
    return res.status(403).json({ success: false, message: 'Only patients allowed' });
  }
  next();
};

module.exports = { isDoctorMiddleware, isPatientMiddleware };
