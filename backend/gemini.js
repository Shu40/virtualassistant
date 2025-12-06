import axios from "axios"
const geminiResponse = async(command, assistantName, userName) => {
    try {
        const apiUrl = process.env.GEMINI_API_URL

        const prompt = `You are a virtual assistant named ${assistantName} created by ${userName}.
        You are not Google. You will now behave like a voice-enabled assistant.

        your task is to understand the user's natural language input and respond with a JSON object like this:

        {
        "type":"general" | "google-search" | "youtube-search" | "youtube-play" |
        "get-time" | "get-date" | "get-day" | "get-month" | "calculator-open" |
        "instagram-open" | "facebook-open" | "weather-show",
        "userInput":"<original user input>" {only remove your name from userinput if
        exists} and agar kisi ne google ya youtube pe kuchh search krne bola nai to userInput me only bo search baala text jaye,
        "response":"<a short spoken response to read out loud to the user>"
        }
        Instructions:
        - "type": determine the intent of the user.
        - "userinput": original sentence the user spoke.
        - "response": A short voice-friendly reply, e.g., "sure, playing it now","here's what I found","today is Tuesday",etc.

        Type meanings:
        - "general": if it's a factual or informational question. aur agar koi aisa question puchta hai jiska answer tumhe pata hai usko bhi general ki category me rakho bss short answer dena
        - "google-search": if user wants to search something on Google.
        - "youtube-search": if user wants to search something on YouTube.
        - "youtube-play": if user wants to directly play a video or song.
        - "calculator-open": if user wants to open a calculator .
        - "instagram-open": if user wants to open instagram .
        - "facebook-open": if user wants to open facebook .
        - "weather-show": if user wants to know weather .
        - "get-time": if user ask for current time.
        - "get-date": if user ask for today's date.
        - "get-month": if user ask for the current month.

        Important:
        - Use ${userName} agar puche tumse kisne banay
        - Only respond with the JSON object, nothing else.

        now your userInput- ${command}


        `;







        const result = await axios.post(apiUrl, {
            "contents": [{
                "parts": [{ "text": prompt }]
            }]
        })
        return result.data.candidates[0].content.parts[0].text

    } catch (error) {
        console.log(error)
    }
}
export default geminiResponse