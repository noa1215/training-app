// הקובץ מיועד להכיל בדיקת זהות והרשאות של משתמשים בבקשות לשרת.
// בהמשך יתווספו בו אימות אסימון והעברת פרטי המשתמש להמשך הטיפול.


import jwt from 'jsonwebtoken';
import User from '../models/User.js';


export const protect = async (req, res, next) => {
  try {
    // 1. שליפת הטוקן מה-Header: Authorization: Bearer <token>
    const authHeader = req.headers.authorization;


    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ status: 'fail', message: 'לא מחוברת. נא להתחבר למערכת' });
    }


    const token = authHeader.split(' ')[1];


    // 2. פענוח ואימות הטוקן
    const decoded = jwt.verify(token, process.env.JWT_SECRET);


    // 3. בדיקה שהמשתמשת עדיין קיימת במסד הנתונים
    const user = await User.findById(decoded.id);


    if (!user) {
      return res.status(401).json({ status: 'fail', message: 'המשתמשת כבר לא קיימת במערכת' });
    }


    // 4. צירוף המשתמשת לבקשה
    req.user = user;
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ status: 'fail', message: 'תוקף ההתחברות פג. נא להתחבר מחדש' });
    }
    if (err.name === 'JsonWebTokenError') {
      return res.status(401).json({ status: 'fail', message: 'טוקן לא תקין' });
    }
    res.status(500).json({ status: 'error', message: 'שגיאת שרת' });
  }
};


// הרשאות לפי תפקיד, לשימוש אחרי protect
export const restrictTo = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ status: 'fail', message: 'אין לך הרשאה לבצע פעולה זו' });
  }
  next();
};