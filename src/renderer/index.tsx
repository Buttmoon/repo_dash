import { render } from 'react-dom';
import { MemoryRouter as Router } from 'react-router';
import App from './App';

// import { RootStore } from 'store';
import 'normalize.css';
import { createContext } from 'react';
import { PersistentStoreProvider } from 'store';

// const store = RootStore.create({
//     token : 'errwrwerwrwe',
//     isAuthorized : true,
//     orders : {items :[
//         {
//             id : 1,
//             comment : 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae, quasi!',
//             createdAt : new Date(),
//             products : [{ volume : 250 , product : 1 } , { volume : 300 , product : 1 }],
//             status : { id : 1 , name : 'в доставке' },
//             totalPrice : 300,
//             userId : 2,
//             uuid : '123321',
//             type : { id : 1 , name : 'на месте' }
//         },

//     ]},

//     categories : { items :  [
//         // {
//         //     id : 1,
//         //     description : '2342342',
//         //     name : 'Pure tea',
//         // },
//         // {
//         //     id : 2,
//         //     description : '2342342',
//         //     name : 'Tea & Cream',
//         // },
//         // {
//         //     id : 3,
//         //     description : '2342342',
//         //     name : 'Tea & Fruits',
//         // },
//         // {
//         //     id : 4,
//         //     description : '2342342',
//         //     name : 'Cream & tea',
//         // }
//     ] },

//     products : { items :  [
//         {
//             id : 1,
//             categoryId : 1,
//             createdAt :  new Date(),
//             description : '234',
//             image : 'https://res.cloudinary.com/dupagadir/image/upload/s--WyQhIE7q--/q_auto:low/v1637634117/pimstea/offer0_whky3h.png',
//             name : 'Pineapple',
//             prices : [
//                 { 
//                     id : 1,
//                     price : 128,
//                     oldPrice : 1000,
//                     size : 100 
//                 }
//             ],
//             status : true ,
//             tags : [  ],
//             updatedAt : new Date()

//         },

//     ] },

//     tags : { items : [] },

//     banners : { items : [
//         { id : 1 , uri : 'https://picsum.photos/400/250.jpg' , checked : true },
//         { id : 2 , uri : 'https://picsum.photos/400/250.jpg' , checked : false },
//         { id : 3 , uri : 'https://picsum.photos/400/250.jpg' , checked : true },
//         { id : 4 , uri : 'https://picsum.photos/400/250.jpg' , checked : true },
//         { id : 5 , uri : 'https://picsum.photos/400/250.jpg' , checked : false }

//     ] },

//     // userGraphData : UserGraphItemList.create({ items : [] }),
//     // incomeGraphData : IncomeGraphItemList.create({ items : [] }),

//     // // shop : { items : [] },
//     // slider : { items : [] },
//     // recommendation : { items : [] },
//     // deliveryPoints : { items : [] }

// })
// export const StoreContext = createContext( store );
// store.userGraphData.loadMock();
// store.incomeGraphData.loadMock();
// store.loadTokenFromLocalStorage();
// const store = {};
// export const StoreContext = createContext(store);


render(
    <PersistentStoreProvider>
        <Router>
            <App />
        </Router>
    </PersistentStoreProvider>

    , document.getElementById('root'));
