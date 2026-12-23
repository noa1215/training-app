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
export const getExerciseHeatmap = async (req, res) => {
    try {
        const { id } = req.params;

        const response = await fetch(
            `https://api.gymfit-api.com/v2/exercises/${encodeURIComponent(id)}/heatmap`,
            {
                headers: {
                    "X-API-Key": process.env.GYMFIT_API_KEY
                }
            }
        );

        if (!response.ok) {
            return res.sendStatus(response.status);
        }

        const svg = await response.text();

        res.set("Content-Type", "image/svg+xml");
        res.set("Cache-Control", "private, max-age=86400");

        res.send(svg);

    } catch (error) {
        res.sendStatus(500);
    }
};