// הקובץ מיועד להכיל את פעולות ההרשמה, ההתחברות ושליפת פרטי המשתמש.
// בהמשך יתווספו אליו אימות נתונים, הצפנת סיסמאות והפקת אסימוני גישה.

import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const signToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

export const register = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    // role לא נלקח מהבקשה, כדי שלא כל אחת תוכל להירשם כמאמנת
    const user = await User.create({ fullName, email, password });

    const token = signToken(user);

    res.status(201).json({
      status: 'success',
      token,
      data: {
        user: {
          id: user._id,
          fullName: user.fullName,
          email: user.email,
          role: user.role,
        },
      },
    });
  } catch (err) {
     console.error('REGISTER ERROR:', err);   
    if (err.code === 11000) {
      return res.status(409).json({ status: 'fail', message: 'האימייל כבר רשום במערכת' });
    }
    if (err.name === 'ValidationError') {
      const message = Object.values(err.errors).map((e) => e.message).join(', ');
      return res.status(400).json({ status: 'fail', message });
    }
    res.status(500).json({ status: 'error', message: 'שגיאת שרת' });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ status: 'fail', message: 'נא להזין אימייל וסיסמה' });
    }

    const user = await User.findOne({ email }).select('+password');

    // אותה הודעה לשני המקרים, כדי לא לחשוף אם האימייל קיים
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ status: 'fail', message: 'אימייל או סיסמה שגויים' });
    }

    const token = signToken(user);

    res.status(200).json({
      status: 'success',
      token,
      data: {
        user: {
          id: user._id,
          fullName: user.fullName,
          email: user.email,
          role: user.role,
        },
      },
    });
  } catch (err) {
     console.error('REGISTER ERROR:', err);   
    res.status(500).json({ status: 'error', message: 'שגיאת שרת' });
  }
};