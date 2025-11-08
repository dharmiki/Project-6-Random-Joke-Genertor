import React, { useState } from "react";

function JokeGenerator() {
    const [joke, setJoke] = useState("Click a category below to get a joke!");
    const [loading, setLoading] = useState(false);

    // DATA 
    const customJokes = {
        Lame: [
            "Why did the scarecrow win an award? Because he was outstanding in his field!",
            "I told my computer I needed a break, and it froze.",
            "Why can’t your nose be 12 inches long? Because then it’d be a foot!",
        ],
        Funny: [
            "I told my wife she should embrace her mistakes... She gave me a hug.",
            "Parallel lines have so much in common — it’s a shame they’ll never meet.",
            "I used to play piano by ear, but now I use my hands.",
        ],
    };

    const getJoke = async (category) => {
        setLoading(true);
        try {
            if (category === "Lame" || category === "Funny") {
                const jokes = customJokes[category];
                const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
                setJoke(randomJoke);
            } else {
                const response = await fetch(`https://v2.jokeapi.dev/joke/${category}`);
                const data = await response.json();

                if (data.type === "single") {
                    setJoke(data.joke);
                } else {
                    setJoke(`${data.setup} ... ${data.delivery}`);
                }
            }
        } catch (error) {
            setJoke("Oops! Couldn’t fetch a joke 😅");
        } finally {
            setLoading(false);
        }
    };

    const categories = [
        "Any",
        "Programming",
        "Dark",
        "Spooky",
        "Christmas",
        "Lame",
        "Funny",
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-200 flex flex-col justify-center items-center p-4">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 text-center">
                 Random Joke Generator
            </h1>



            <div className="bg-white w-full max-w-md text-center p-6 rounded-2xl shadow-lg">
                <p className="text-gray-700 text-lg leading-relaxed">
                    {loading ? "Loading joke..." : joke}
                </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3 mb-6 mt-6">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => getJoke(cat)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-md transition-transform transform hover:scale-105"
                    >
                        {cat}
                    </button>
                ))}
            </div>


        </div>
    );
}

export default JokeGenerator;
