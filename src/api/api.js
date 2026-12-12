const API_URL = "https://uppg2-2-backend-ramverk.onrender.com";

export async function getGames(){
    //hämta api, vänta på respons
    const response = await fetch(`${API_URL}/games`);

    //om det inte fungerar, error meddelande
    if(!response.ok){
        throw new Error("Kunde inte hämta spel");
    }

    //annars, returnera json
    return await response.json();
}


export async function createGame(game){
    console.log("Skickar följande spel: ", game);

    const response = await fetch(`${API_URL}/games`, {
        method: "POST",
        headers: { "Content-Type": "application/json"},
        //stringify av objektet till JSON
        body:JSON.stringify(game)
    });

    if(!response.ok){
        throw new Error("Kunde inte skapa spelet");
    }
    return await response.json();
}

export async function deleteGame(_id){
    const response = await fetch(`${API_URL}/games/${_id}`, {
        method:"DELETE"
    });
    if(!response.ok){
        throw new Error("Kunde inte radera spelet");
    }
}