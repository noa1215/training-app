// הקובץ מיועד לרכז טיפול בשגיאות שמתרחשות במהלך בקשות לשרת.
// בהמשך יתווספו בו קביעת קוד תגובה והחזרת הודעת שגיאה מתאימה.
function errorHandler(err, req, res, next) {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

    res.status(statusCode).json({
        success: false,
        message: err.message,
        stack: process.env.NODE_ENV === "production" ? null : err.stack
    });
}

export default errorHandler;