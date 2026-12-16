// התפקיד שלו הוא לשלוף את כל התרגילים שקיימים בספרייה ולהחזיר אותם ל-Frontend,
//  עם אפשרות לסנן לפי קטגוריה.
import Exercise from '../models/Exercise';
// שליפת כל התרגילים בספרייה (כולל אופציה לסינון לפי קטגוריה)
exports.getAllExercises = async (req, res) => {
  try {
    const { category } = req.query;
    
    // במידה ונשלחה קטגוריה ב-Query Params, נסנן לפיה
    const filter = category ? { category } : {};

    const exercises = await Exercise.find(filter).sort({ category: 1, name: 1 });

    res.status(200).json({
      success: true,
      count: exercises.length,
      data: exercises
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'שגיאת שרת בעת שליפת ספריית התרגילים',
      error: error.message
    });
  }
};