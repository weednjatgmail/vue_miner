import { reactive } from 'vue'
import { Upgrade } from './models/Upgrade.js'


// NOTE AppState is a reactive object to contain app level data
export const AppState = reactive({

  cheese: 0,

  clickUpgrades: [

    new Upgrade({

      name: 'Dynamite',
      price: 8,
      quantity: 0,
      multiplier: 3

    }),

    new Upgrade({

      name: 'Acid',
      price: 7,
      quantity: 0,
      multiplier: 2

    })



  ],

  autoUpgrades: [

    new Upgrade({

      name: 'Snow',
      price: 10,
      quantity: 0,
      multiplier: 4

    }),

    new Upgrade({

      name: 'Chilli',
      price: 12,
      quantity: 0,
      multiplier: 5,

    })


  ],

  /**@type {import('@bcwdev/auth0provider-client').Identity} */
  identity: null,
  /** @type {import('./models/Account.js').Account} user info from the database*/
  account: null



})

