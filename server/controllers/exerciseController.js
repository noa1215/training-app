// הקובץ מיועד להכיל פעולות להצגת וניהול ספריית התרגילים.
// בהמשך יתווספו בו סינון תרגילים ושליפת פרטי תרגיל.

export const getExercises = async (req, res) => {
  try {
    console.log("GYMFIT_API_KEY exists:", !!process.env.GYMFIT_API_KEY);
    const { query = "", bodyPart, limit = 20 } = req.query;

    const url = new URL("https://api.gymfit-api.com/v2/exercises/search");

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
        message: "Failed to fetch exercises",
      });
    }

    const data = await response.json();

    res.json(data);
  } catch (error) {
    res.status(500).json({
      message: error.message,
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


export const generateWorkout = async (req, res) => {
    try {
        const {
            bodyPart,
            durationMinutes = 30,
            difficulty = "Beginner"
        } = req.body;

        const allowedParts = [
            "Legs", "Back", "Chest",
            "Shoulders", "Arms", "Core"
        ];

        const allowedDifficulties = [
            "Beginner", "Intermediate", "Advanced"
        ];

        if (!allowedParts.includes(bodyPart)) {
            return res.status(400).json({
                message: "Invalid body part"
            });
        }

        if (!allowedDifficulties.includes(difficulty)) {
            return res.status(400).json({
                message: "Invalid difficulty"
            });
        }

        if (
            !Number.isInteger(durationMinutes) ||
            durationMinutes < 15 ||
            durationMinutes > 60
        ) {
            return res.status(400).json({
                message: "Invalid workout duration"
            });
        }

        // שליפת תרגילים מתאימים מ-GymFit
        const responses = await Promise.all(
            ["WeightReps", "Reps"].map(trackingType =>
                fetch(
                    `https://api.gymfit-api.com/v2/exercises/search?bodyPart=${bodyPart}&difficulty=${difficulty}&trackingType=${trackingType}&limit=15`,
                    {
                        headers: {
                            "X-API-Key": process.env.GYMFIT_API_KEY
                        }
                    }
                )
            )
        );

        if (responses.some(response => !response.ok)) {
            throw new Error("Failed to fetch GymFit exercises");
        }

        const results = await Promise.all(
            responses.map(response => response.json())
        );

        const exercises = results.flatMap(data => data.results);

        if (!exercises.length) {
            return res.status(404).json({
                message: "No matching exercises"
            });
        }

        // הגדרת הוראות למודל AI
        const prompt = `
            Create a suggested workout for a healthy adult.

            Body focus: ${bodyPart}
            Duration: ${durationMinutes} minutes
            Difficulty: ${difficulty}

            Rules:
            - Select between 1 and 8 unique exercises.
            - Use ONLY the supplied exercises.
            - Adapt exercises, sets and repetitions to
              the requested duration and difficulty.
            - Account for warm-up, rest and cool-down.
            - Use 1 to 4 sets per exercise.
            - Use 1 to 20 repetitions per set.
            - Avoid training to failure.
            - Do not prescribe lifting weights.

            Available exercises:
            ${JSON.stringify(exercises)}

            Return JSON:
            {
                "title": "Workout title in Hebrew",
                "exercises": [
                    {
                        "id": "Exercise ID",
                        "sets": 3,
                        "reps": 10
                    }
                ]
            }
        `;

        // שליחת הבקשה ל-Gemini
        const aiResponse = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${process.env.GEMINI_MODEL}:generateContent`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-goog-api-key": process.env.GEMINI_API_KEY
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{ text: prompt }]
                    }],
                    generationConfig: {
                        responseMimeType: "application/json"
                    }
                })
            }
        );

        if (!aiResponse.ok) {
            console.error("Gemini error:", aiResponse.status);
            throw new Error("AI generation failed");
        }

        const aiData = await aiResponse.json();

        const workout = JSON.parse(
            aiData.candidates[0].content.parts
                .filter(part => !part.thought)
                .map(part => part.text || "")
                .join("")
        );

        const selected = workout.exercises;

        // בדיקת תקינות התשובה
        if (
            typeof workout.title !== "string" ||
            !Array.isArray(selected) ||
            selected.length < 1 ||
            selected.length > 8 ||
            new Set(selected.map(item => item.id)).size !== selected.length ||
            !selected.every(item =>
                exercises.some(ex => ex.id === item.id) &&
                Number.isInteger(item.sets) &&
                item.sets >= 1 && item.sets <= 4 &&
                Number.isInteger(item.reps) &&
                item.reps >= 1 && item.reps <= 20
            )
        ) {
            throw new Error("Invalid AI workout");
        }

        // התאמת התוצאה ל-Workout Schema
        const finalWorkout = {
            title: workout.title,
            bodyPart,
            durationMinutes,
            difficulty,

            exercises: selected.map((item, index) => {
                const exercise = exercises.find(
                    ex => ex.id === item.id
                );

                return {
                    externalId: exercise.id,
                    name: exercise.name,
                    bodyPart: exercise.bodyPart,
                    equipment: exercise.equipment,
                    category: exercise.category,
                    difficulty: exercise.difficulty,
                    primaryGroups: exercise.primaryGroups || [],
                    targetSets: item.sets,
                    targetReps: item.reps,
                    targetWeight: 0,
                    orderIndex: index
                };
            })
        };

        res.json(finalWorkout);

    } catch (error) {
        console.error(error.message);

        res.status(502).json({
            message: "Failed to generate workout"
        });
    }
};
