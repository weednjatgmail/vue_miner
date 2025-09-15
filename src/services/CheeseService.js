import { AppState } from "@/AppState.js"





class CheeseService {

    mineCheese() {

        AppState.cheese++
        console.log('Mine cheese!')




    }

    buyUpgrade() {

    }

}

export const cheeseService = new CheeseService()