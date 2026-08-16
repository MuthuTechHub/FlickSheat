

export async function request(url){

    try{

        const response = await fetch(url);

        if(!response.ok){

            throw new Error("API Error");

        }

        const data = await response.json();

        return data

    }

    catch(error){

        console.log(error);

        return [];

    }

}