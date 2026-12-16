// הקובץ מיועד להכיל פעולות להצגת וניהול ספריית התרגילים.
// בהמשך יתווספו בו סינון תרגילים ושליפת פרטי תרגיל.

export const getExercises = async (req, res) => {
    try {
        const { query = "", bodyPart, limit = 20 } = req.query;

        const url = new URL(
            "https://api.gymfit-api.com/v2/exercises/search"
        );

        url.searchParams.set("query", query);
        url.searchParams.set("limit", limit);

        if (bodyPart) {
            url.searchParams.set("bodyPart", bodyPart);
        }

        const response = await fetch(url, {
            headers: {
                "X-API-Key": process.env.GYMFIT_API_KEY
            }
        });

        if (!response.ok) {
            return res.status(response.status).json({
                message: "Failed to fetch exercises"
            });
        }

        const data = await response.json();

        res.json(data);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
