import { Switch, Route, Redirect, withRouter } from 'react-router-dom';
import AuthPage from 'pages/AuthPage/AuthPage';
import './App.css';
import MainPage from 'pages/MainPage/MainPage';
// import { CategoryPage } from 'pages/@DEPRECATED-CategoryPage/CategoryPage';
import { observer, Observer } from 'mobx-react-lite';

import { useEffect, useMemo, useState } from 'react';
import { FP } from 'tools/fingerprint';
import { onSnapshot } from 'mobx-state-tree';
import { socketIO } from 'services';
import { machine } from 'node-unique-machine-id';
import { PersistentStoreProvider, usePersistentStore } from 'store';
import { Menu } from 'components/Menu/Menu';
import { CatalogsPage, CatalogPage } from 'pages/CatalogsPage';
import i18n from 'i18next';
import { useTranslation, initReactI18next } from 'react-i18next';
import { ThemeProvider } from 'theme';
import {
  CatalogService,
  StoresService,
  BannersService,
  CardsService,
  OrderService,
} from 'services/catalogs.service';
import OrderPage from 'pages/OrderPage/OrderPage';
import CustomersPage from 'pages/CustomersPage/CustomersPage';
import { UserService } from 'services/user.service';
import StatisticPage from 'pages/StatisticPage/StatisticPage';
import StopListPage from 'pages/StopListPage/StopListPage';
// import { TypeBanners } from 'store/banners-related-stores/banners';

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    // the translations
    // (tip move them in a JSON file and import them,
    // or even better, manage them via a UI: https://react.i18next.com/guides/multiple-translation-files#manage-your-translations-with-a-management-gui)
    resources: {
      ru: {
        translation: require('../i18n/ru.json'),
      },
    },
    lng: 'ru', // if you're using a language detector, do not define the lng option
    // did you changed something here  ?no
    fallbackLng: 'ru',

    interpolation: {
      escapeValue: false, // react already safes from xss => https://www.i18next.com/translation-function/interpolation#unescape
    },
  });
export default observer((props) => {
  const [themeName, setThemeName] = useState<'main' | 'dark' | 'light'>('main');
  const [online, setOnline] = useState<boolean>(false);
  const store = usePersistentStore();
  const { machine, hydrate } = usePersistentStore();
  const catalogsservice = new CatalogService(machine.ssid);
  const storesservice = new StoresService(machine.ssid);
  const bannersservice = new BannersService(machine.ssid);
  const cardsservice = new CardsService(machine.ssid);
  const orderservice = new OrderService(machine.ssid);
  const userservice = new UserService(machine.ssid);
  const stores = usePersistentStore();

  useEffect(() => {
    stores.orderStore.flush(), stores.InplaceStore.flush();
  });
  const check = () => {
    FP().then((deviceid) => {
      if (deviceid) {
        socketIO('login').emit(
          'call',
          'licence.check',
          { deviceid },
          (error, response) => {
            if (!error && response.status) {
              checkssid();
            } else {
              setOnline(false);
            }
          }
        );
      }
    });
  };

  const loadCatalogs = async () => {
    let _catalogs = await catalogsservice.list();
    // console.log('catalogs', _catalogs)

    stores.catalogsStore.setCatalogs(_catalogs);
 
  };
  const loadStores = async () => {
    let _stores;
    try {
      _stores = await storesservice.list();
      //   console.log('stores', _stores)
      stores.ShopsStore.pushAllShops(_stores);
    } catch (error) {
      console.log(error);
    }
  };

  const loadUsers = async () => {
    let _users;
    try {
      _users = await userservice.userList();
      stores.UsersStore.setUserList(_users.users);
      stores.UsersStore.setAllMiddleCheck();
      stores.UsersStore.setAllFirstOrder();
      stores.UsersStore.setAllLastOrder();
    } catch (err) {
      console.log(err);
    }
  };

  const loadBanners = async () => {
    let _banners;
    try {
      _banners = await bannersservice.list();
      stores.BannersStore.setBanners(_banners);
    } catch (error) {
      console.log(error);
    }
    // console.log('loaded-banners:', _banners)
  };
  const loadCards = async () => {
    let _cards;
    try {
      _cards = await cardsservice.list();
      console.log('_card', _cards);
      stores.cardsStore.setCards(_cards);
    } catch (error) {
      console.log(error);
    }
  };
  const OrderLoads = async () => {
    let _order = await orderservice.list();
    //   console.log('_order',_order)
  };

  const checkssid = () => {
    socketIO('private', machine?.ssid).on('tk_save', (res: any) => {
      //   console.log(res);
      if (res.tk) {
        machine.setSsid(res.tk);
        setOnline(true);
      }
    });
  };

  useEffect(() => {
    hydrate();
    check();

    const dispose = onSnapshot(machine, (snap) => {
      console.log('machine: ', !!snap.ssid);
      if (!snap.ssid) {
        setOnline(false);
      }
    });
    return () => dispose();
  }, []);
  useEffect(() => {
    let rootelem = document.getElementsByClassName('base-container') as any;
    if (online && rootelem[0]) {
      rootelem[0].style.backgroundColor = '#FF9153';
    } else {
      rootelem[0].style.backgroundColor = '#13202F00';
    }
    //loading catalogs
    if (online) {
      try {
        loadCatalogs();
        loadStores();
        loadBanners();
        loadCards();
        OrderLoads();
        loadUsers();
      } catch (error) {
        console.log('loading error', error);
      }
    }
  }, [online]);

  useEffect(() => {
    // Your theme name determining logic
    setThemeName(themeName);
  }, [themeName]);

  // useEffect(()=>{
  //   socketIO("private")
  // })
  // if(online){

  // }
  return (
    <ThemeProvider value={themeName}>
      <div className="base-container">
        {useMemo(
          () =>
            online ? (
              <>
                <Menu />
                <Switch>
                  <Route exact path={'/'} component={withRouter(CatalogPage)} />
                  <Route
                    exact
                    path="/catlg"
                    component={withRouter(CatalogsPage)}
                  />
                  <Route
                    exact
                    path={'/catlg/:id'}
                    component={withRouter(CatalogPage)}
                  />
                  <Route
                    exact
                    path={'/orders'}
                    component={withRouter(OrderPage)}
                  />
                  <Route
                    exact
                    path={'/customers'}
                    component={withRouter(CustomersPage)}
                  />
                  <Route
                    exact
                    path={'/statistic'}
                    component={withRouter(StatisticPage)}
                  />
                  <Route
                    exact
                    path={'/stop'}
                    component={withRouter(StopListPage)}
                  />
                  <Redirect exact to="/catlg" />
                </Switch>
              </>
            ) : (
              <Switch>
                <Route exact path="/auth" component={AuthPage} />
                <Redirect exact to="/auth" />
              </Switch>
            ),
          [online]
        )}
      </div>
    </ThemeProvider>
  );
});
