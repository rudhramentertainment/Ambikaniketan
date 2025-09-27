// middleware/auth.js
import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";
import Session from "../models/Session.js";

const adminAuth = async (req, res, next) => {
  try {
    const token = req.cookies?.admin_token || req.headers.authorization?.split(" ")[1];
    const sessionId = req.cookies?.session_id || req.headers['x-session-id'];

    if (!token) return res.status(401).json({ message: 'Not authenticated' });

    const payload = jwt.verify(token, process.env.JWT_SECRET);
    if (!payload?.id) return res.status(401).json({ message: 'Invalid token' });

    // fetch admin
    const admin = await Admin.findById(payload.id).select('-passwordHash');
    if (!admin) return res.status(401).json({ message: 'Admin not found' });

    // verify session
    if (!sessionId) return res.status(401).json({ message: 'Session not found' });

    const session = await Session.findOne({ sessionId, adminId: admin._id });
    if (!session || !session.isActive) {
      return res.status(401).json({ message: 'Session invalid or logged out' });
    }

    // update lastSeenAt
    session.lastSeenAt = new Date();
    await session.save();

    req.admin = admin;
    req.session = session;
    next();
  } catch (err) {
    console.error("adminAuth error", err);
    return res.status(401).json({ message: 'Authentication failed' });
  }
};

export default adminAuth;