import { AppState } from "@/AppState.js"




class CheeseService {

    mineCheese() {

        AppState.cheese++
        console.log('Mine cheese!')




    }

}

export const cheeseService = new CheeseService()