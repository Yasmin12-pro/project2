(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["main"],{

/***/ 94114:
/*!***************************************!*\
  !*** ./src/app/app-routing.module.ts ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppRoutingModule: () => (/* binding */ AppRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _capacitor_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @capacitor/core */ 14070);
/* harmony import */ var _randomizer_service_aes_randomizer_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./randomizer_service/aes-randomizer.service */ 22302);





const routes = [{
  path: '',
  redirectTo: localStorage.getItem(_randomizer_service_aes_randomizer_service__WEBPACK_IMPORTED_MODULE_1__.AesRandomizerService.pnkyStr) && _capacitor_core__WEBPACK_IMPORTED_MODULE_0__.Capacitor.getPlatform() === 'android' ? 'pinlogin' : 'mod0101',
  pathMatch: 'full'
}, {
  path: 'mod0101',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_mod0101_mod0101_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./mod0101/mod0101.module */ 46007)).then(m => m.Mod0101PageModule)
}, {
  path: 'master',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("src_app_mastermodule_mastermodule_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mastermodule/mastermodule.module */ 95757)).then(m => m.MastermodulePageModule)
}, {
  path: 'mod0102',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("src_app_mod0102_mod0102_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0102/mod0102.module */ 87471)).then(m => m.Mod0102PageModule)
}, {
  path: 'mod0103',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("src_app_mod0103_mod0103_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0103/mod0103.module */ 98271)).then(m => m.Mod0103PageModule)
}, {
  path: 'mod0106',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("default-src_app_components_pagination-component_pagination-component_component_ts"), __webpack_require__.e("default-src_app_components_dynamic-table_dynamic-table_component_ts"), __webpack_require__.e("default-src_app_components_input-search_input-search_component_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_mod0106_mod0106_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0106/mod0106.module */ 70991)).then(m => m.Mod0106PageModule)
}, {
  path: 'admission',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_admission_admission_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./admission/admission.module */ 70143)).then(m => m.AdmissionPageModule)
}, {
  path: 'mod0115',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("default-src_app_components_searchable-select_searchable-select_component_ts"), __webpack_require__.e("src_app_mod0115_mod0115_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0115/mod0115.module */ 26579)).then(m => m.Mod0115PageModule)
}, {
  path: 'mod0116',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("src_app_mod0116_mod0116_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0116/mod0116.module */ 69795)).then(m => m.Mod0116PageModule)
}, {
  path: 'exam',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("src_app_exam_exam_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./exam/exam.module */ 66915)).then(m => m.ExamPageModule)
}, {
  path: 'mod0305',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_mod0305_mod0305_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./mod0305/mod0305.module */ 52863)).then(m => m.Mod0305PageModule)
}, {
  path: 'mod0401',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_mod0401_mod0401_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./mod0401/mod0401.module */ 74279)).then(m => m.Mod0401PageModule)
}, {
  path: 'mod0123',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_mod0123_mod0123_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./mod0123/mod0123.module */ 36587)).then(m => m.Mod0123PageModule)
}, {
  path: 'mod0125',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("src_app_mod0125_mod0125_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0125/mod0125.module */ 18659)).then(m => m.Mod0125PageModule)
}, {
  path: 'mod0127',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_mod0127_mod0127_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0127/mod0127.module */ 98219)).then(m => m.Mod0127PageModule)
}, {
  path: 'mod0130',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("default-src_app_components_searchable-select_searchable-select_component_ts"), __webpack_require__.e("src_app_mod0130_mod0130_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0130/mod0130.module */ 66119)).then(m => m.Mod0130PageModule)
}, {
  path: 'mod0131',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("default-src_app_components_searchable-select_searchable-select_component_ts"), __webpack_require__.e("src_app_mod0131_mod0131_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0131/mod0131.module */ 54535)).then(m => m.Mod0131PageModule)
}, {
  path: 'mod0132',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("src_app_mod0132_mod0132_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0132/mod0132.module */ 22323)).then(m => m.Mod0132PageModule)
}, {
  path: 'mod0133',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_mod0133_mod0133_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./mod0133/mod0133.module */ 31723)).then(m => m.Mod0133PageModule)
}, {
  path: 'mod0135',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("default-src_app_components_searchable-select_searchable-select_component_ts"), __webpack_require__.e("src_app_mod0135_mod0135_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0135/mod0135.module */ 26759)).then(m => m.Mod0135PageModule)
}, {
  path: 'accounts',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_accounts_accounts_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./accounts/accounts.module */ 76713)).then(m => m.AccountsPageModule)
}, {
  path: 'reports',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_reports_reports_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./reports/reports.module */ 31943)).then(m => m.ReportsPageModule)
}, {
  path: 'mod0144',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_mod0144_mod0144_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0144/mod0144.module */ 42887)).then(m => m.Mod0144PageModule)
}, {
  path: 'mod0146',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("default-src_app_components_searchable-select_searchable-select_component_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_mod0146_mod0146_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0146/mod0146.module */ 59431)).then(m => m.Mod0146PageModule)
}, {
  path: 'mod0166',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("default-src_app_components_searchable-select_searchable-select_component_ts"), __webpack_require__.e("src_app_mod0166_mod0166_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0166/mod0166.module */ 30719)).then(m => m.Mod0166PageModule)
}, {
  path: 'mod0175',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("default-src_app_components_pagination-component_pagination-component_component_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_mod0175_mod0175_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0175/mod0175.module */ 78919)).then(m => m.Mod0175PageModule)
}, {
  path: 'scanner',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_scanner_scanner_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./scanner/scanner.module */ 77171)).then(m => m.ScannerPageModule)
}, {
  path: 'pinlogin',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pinlogin_pinlogin_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pinlogin/pinlogin.module */ 67753)).then(m => m.PinloginPageModule)
}, {
  path: 'billing',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_billing_billing_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./billing/billing.module */ 33767)).then(m => m.BillingPageModule)
}, {
  path: 'mod0174',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_mod0174_mod0174_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./mod0174/mod0174.module */ 22855)).then(m => m.Mod0174PageModule)
}, {
  path: 'mod0176',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("default-src_app_components_pagination-component_pagination-component_component_ts"), __webpack_require__.e("default-node_modules_ng2-ckeditor_fesm2020_ng2-ckeditor_mjs"), __webpack_require__.e("common"), __webpack_require__.e("src_app_mod0176_mod0176_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0176/mod0176.module */ 27723)).then(m => m.Mod0176PageModule)
}, {
  path: 'mod0177',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("default-src_app_components_dynamic-table_dynamic-table_component_ts"), __webpack_require__.e("default-src_app_components_input-search_input-search_component_ts"), __webpack_require__.e("src_app_mod0177_mod0177_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0177/mod0177.module */ 50011)).then(m => m.Mod0177PageModule)
}, {
  path: 'mod0184',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("src_app_mod0184_mod0184_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0184/mod0184.module */ 95847)).then(m => m.Mod0184PageModule)
}, {
  path: 'mod0119',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("src_app_mod0119_mod0119_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0119/mod0119.module */ 89051)).then(m => m.Mod0119PageModule)
}, {
  path: 'mod0185',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("src_app_mod0185_mod0185_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0185/mod0185.module */ 40839)).then(m => m.Mod0185PageModule)
}, {
  path: 'mod0411',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("default-src_app_components_dynamic-table_dynamic-table_component_ts"), __webpack_require__.e("src_app_mod0411_mod0411_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0411/mod0411.module */ 52295)).then(m => m.Mod0411PageModule)
}, {
  path: 'mod0412',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("src_app_mod0412_mod0412_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0412/mod0412.module */ 92487)).then(m => m.Mod0412PageModule)
}, {
  path: 'mod0416',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("src_app_mod0416_mod0416_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0416/mod0416.module */ 49743)).then(m => m.Mod0416PageModule)
}, {
  path: 'mod0417',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("default-src_app_components_searchable-select_searchable-select_component_ts"), __webpack_require__.e("src_app_mod0417_mod0417_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0417/mod0417.module */ 63667)).then(m => m.Mod0417PageModule)
}, {
  path: 'mod0418',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("default-src_app_components_pagination-component_pagination-component_component_ts"), __webpack_require__.e("src_app_mod0418_mod0418_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0418/mod0418.module */ 57995)).then(m => m.Mod0418PageModule)
}, {
  path: 'mod0419',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("src_app_mod0419_mod0419_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0419/mod0419.module */ 9447)).then(m => m.Mod0419PageModule)
}, {
  path: 'dashboard',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("src_app_dashboard_dashboard_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./dashboard/dashboard.module */ 65631)).then(m => m.DashboardPageModule)
}, {
  path: 'mod0420',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("src_app_mod0420_mod0420_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0420/mod0420.module */ 40859)).then(m => m.Mod0420PageModule)
}, {
  path: 'mod0264',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("default-src_app_components_dynamic-table_dynamic-table_component_ts"), __webpack_require__.e("default-src_app_components_input-search_input-search_component_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_mod0264_mod0264_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0264/mod0264.module */ 83699)).then(m => m.Mod0264PageModule)
}, {
  path: 'mod0263',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("default-src_app_components_searchable-select_searchable-select_component_ts"), __webpack_require__.e("default-src_app_components_pagination-component_pagination-component_component_ts"), __webpack_require__.e("default-src_app_components_dynamic-table_dynamic-table_component_ts"), __webpack_require__.e("default-src_app_components_input-search_input-search_component_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_mod0263_mod0263_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0263/mod0263.module */ 44335)).then(m => m.Mod0263PageModule)
},
// {
//   path: 'mod0473',
//   loadChildren: () => import('./mod0473/mod0473.module').then( m => m.Mod0473PageModule)
// },
{
  path: 'mod0189',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("default-src_app_components_searchable-select_searchable-select_component_ts"), __webpack_require__.e("default-src_app_components_pagination-component_pagination-component_component_ts"), __webpack_require__.e("default-src_app_components_dynamic-table_dynamic-table_component_ts"), __webpack_require__.e("default-src_app_components_input-search_input-search_component_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_mod0189_mod0189_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0189/mod0189.module */ 54247)).then(m => m.Mod0189PageModule)
}, {
  path: 'mod0265',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("default-src_app_components_searchable-select_searchable-select_component_ts"), __webpack_require__.e("default-src_app_components_dynamic-table_dynamic-table_component_ts"), __webpack_require__.e("default-src_app_components_input-search_input-search_component_ts"), __webpack_require__.e("src_app_mod0265_mod0265_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0265/mod0265.module */ 79367)).then(m => m.Mod0265PageModule)
}, {
  path: 'mod0279',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("default-src_app_components_dynamic-table_dynamic-table_component_ts"), __webpack_require__.e("default-src_app_components_input-search_input-search_component_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_mod0279_mod0279_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0279/mod0279.module */ 84203)).then(m => m.Mod0279PageModule)
}, {
  path: 'mod0268',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_navbar_navbar_component_ts"), __webpack_require__.e("default-src_app_components_searchable-select_searchable-select_component_ts"), __webpack_require__.e("default-src_app_components_pagination-component_pagination-component_component_ts"), __webpack_require__.e("default-src_app_components_dynamic-table_dynamic-table_component_ts"), __webpack_require__.e("default-src_app_components_input-search_input-search_component_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_mod0268_mod0268_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./mod0268/mod0268.module */ 46507)).then(m => m.Mod0268PageModule)
}, {
  path: 'mod0274',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_mod0274_mod0274_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./mod0274/mod0274.module */ 63240)).then(m => m.Mod0274PageModule)
}];
let AppRoutingModule = class AppRoutingModule {};
AppRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule.forRoot(routes, {
    preloadingStrategy: _angular_router__WEBPACK_IMPORTED_MODULE_4__.PreloadAllModules
  })],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule]
})], AppRoutingModule);


/***/ }),

/***/ 20092:
/*!**********************************!*\
  !*** ./src/app/app.component.ts ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppComponent: () => (/* binding */ AppComponent)
/* harmony export */ });
/* harmony import */ var _app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _app_component_html_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./app.component.html?ngResource */ 61584);
/* harmony import */ var _app_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./app.component.scss?ngResource */ 37282);
/* harmony import */ var _app_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_app_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 5995);
/* harmony import */ var firebase_messaging__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! firebase/messaging */ 91904);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var src_app_mastermodule_service_service_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/mastermodule/service/service.service */ 3799);









let AppComponent = class AppComponent {
  constructor(platform, api // , private notificationsService: NotificationsService
  ) {
    this.platform = platform;
    this.api = api;
  }
  ngOnInit() {
    return (0,_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {})();
  } // TODO: uncomment to Initialize Firebase
  // Add "src/firebase-messaging-sw.js" to /ionic/postulate_erp/angular.json under assets arrays (projects.app.architect.build.options.assets, projects.app.architect.test.options.assets)
  // this.frbs_app = initializeApp(environment.firebaseConfig);
  // this.frbs_analytics = getAnalytics(this.frbs_app);
  // await this.notificationsService.init();
  ngAfterViewInit() {
    this.platform.ready().then(/*#__PURE__*/(0,_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // window.addEventListener('visibilitychange', function (evt) {
      //   if (document.visibilityState === 'hidden') {
      //     this.unloadNotification(evt);
      //   }
      // });
      // await SplashScreen.hide();
      // TODO: Uncomment for using Firebase
      // await this.notificationsService.requestPermission();
    }));
  }
  unloadNotification($event) {
    // if (this.isClosingBrowserOrAllTabs()) {
    //   this.onAppExit($event);
    // }
  }
  // to check if the browser or all tabs are closing
  isClosingBrowserOrAllTabs() {
    // Check if there is a specific session storage key
    const closingKey = sessionStorage.getItem('closingKey');
    // Set the closing key to identify the unload event
    sessionStorage.setItem('closingKey', 'true');
    // Check if the key was already present
    if (closingKey) {
      // If the key is present, it means a new tab is opening or the user is navigating away
      return false;
    }
    // If the key was not present, it means this is the first unload event
    return true;
  }
  // Handler for beforeunload event
  onAppExit(event) {
    const url = `${src_environments_environment__WEBPACK_IMPORTED_MODULE_4__.environment.API_URL}mastermodule/logout`;
    const data = {
      user_id: this.api.localStorage.getItem('user_id'),
      login_dt: this.api.localStorage.getItem('login_dt'),
      sid: this.api.get_session_id_login(),
      test: true
    };
    if (navigator.sendBeacon) {
      const blob = new Blob([JSON.stringify(data)], {
        type: 'application/json; charset=UTF-8'
      });
      this.api.clearUserSession();
      // Here we can send a synchronous request, which is discouraged but can be done for session cleanup
      navigator.sendBeacon(url, blob);
    } else {
      // Fallback for browsers that do not support sendBeacon
      const headers = {
        'Content-Type': 'application/json'
        // 'Authorization': this.api.get_session_id_login()
      };
      this.api.clearUserSession();
      fetch(url, {
        keepalive: true,
        credentials: 'include',
        method: 'POST',
        headers,
        body: JSON.stringify(data)
      });
    }
  }
  static {
    this.ctorParameters = () => [{
      type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.Platform
    }, {
      type: src_app_mastermodule_service_service_service__WEBPACK_IMPORTED_MODULE_5__.ServiceService
    }];
  }
  static {
    this.propDecorators = {
      unloadNotification: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.HostListener,
        args: ['window:beforeunload', ['$event']]
      }]
    };
  }
};
AppComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
  selector: 'app-root',
  template: _app_component_html_ngResource__WEBPACK_IMPORTED_MODULE_1__,
  styles: [(_app_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default())]
})], AppComponent);


/***/ }),

/***/ 50635:
/*!*******************************!*\
  !*** ./src/app/app.module.ts ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppModule: () => (/* binding */ AppModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/platform-browser */ 80436);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @ionic/angular */ 5995);
/* harmony import */ var _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/platform-browser/animations */ 43835);
/* harmony import */ var _app_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./app.component */ 20092);
/* harmony import */ var _app_routing_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./app-routing.module */ 94114);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/common/http */ 46443);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var ngx_cookie_service__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ngx-cookie-service */ 39213);
/* harmony import */ var src_app_mastermodule_service_service_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/mastermodule/service/service.service */ 3799);
/* harmony import */ var _ionic_storage__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ionic/storage */ 60850);
/* harmony import */ var _req_interceptor__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./req-interceptor */ 65788);
/* harmony import */ var _angular_service_worker__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/service-worker */ 46140);
/* harmony import */ var _ionic_native_file_transfer_ngx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic-native/file-transfer/ngx */ 59886);
/* harmony import */ var _ionic_native_file_ngx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic-native/file/ngx */ 50178);
/* harmony import */ var _ionic_native_preview_any_file_ngx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic-native/preview-any-file/ngx */ 95512);
/* harmony import */ var _angular_common_locales_en_IN__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/common/locales/en-IN */ 92308);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/common */ 60316);





















(0,_angular_common__WEBPACK_IMPORTED_MODULE_8__.registerLocaleData)(_angular_common_locales_en_IN__WEBPACK_IMPORTED_MODULE_9__["default"]);
let AppModule = class AppModule {};
AppModule = (0,tslib__WEBPACK_IMPORTED_MODULE_10__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_11__.NgModule)({
  declarations: [_app_component__WEBPACK_IMPORTED_MODULE_0__.AppComponent],
  // entryComponents: [],
  imports: [_angular_platform_browser__WEBPACK_IMPORTED_MODULE_12__.BrowserModule, _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_13__.BrowserAnimationsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonicModule.forRoot(), _app_routing_module__WEBPACK_IMPORTED_MODULE_1__.AppRoutingModule, _angular_common_http__WEBPACK_IMPORTED_MODULE_15__.HttpClientModule, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.ReactiveFormsModule,
  // MastermodulePageModule,
  // AdmissionPageModule,
  _angular_service_worker__WEBPACK_IMPORTED_MODULE_17__.ServiceWorkerModule.register('ngsw-worker.js', {
    enabled: !(0,_angular_core__WEBPACK_IMPORTED_MODULE_11__.isDevMode)(),
    // Register the ServiceWorker as soon as the application is stable
    // or after 30 seconds (whichever comes first).
    registrationStrategy: 'registerWhenStable:30000'
  })],
  providers: [_ionic_storage__WEBPACK_IMPORTED_MODULE_3__.Storage, _ionic_native_file_transfer_ngx__WEBPACK_IMPORTED_MODULE_5__.FileTransfer, _ionic_native_file_ngx__WEBPACK_IMPORTED_MODULE_6__.File, _ionic_native_preview_any_file_ngx__WEBPACK_IMPORTED_MODULE_7__.PreviewAnyFile, src_app_mastermodule_service_service_service__WEBPACK_IMPORTED_MODULE_2__.ServiceService, {
    provide: _angular_router__WEBPACK_IMPORTED_MODULE_18__.RouteReuseStrategy,
    useClass: _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonicRouteStrategy
  }, {
    provide: _angular_core__WEBPACK_IMPORTED_MODULE_11__.LOCALE_ID,
    useValue: 'en-IN'
  }, ngx_cookie_service__WEBPACK_IMPORTED_MODULE_19__.CookieService, {
    provide: _angular_common_http__WEBPACK_IMPORTED_MODULE_15__.HTTP_INTERCEPTORS,
    useClass: _req_interceptor__WEBPACK_IMPORTED_MODULE_4__.ReqInterceptor,
    multi: true
  }],
  bootstrap: [_app_component__WEBPACK_IMPORTED_MODULE_0__.AppComponent],
  exports: []
})], AppModule);


/***/ }),

/***/ 3799:
/*!*********************************************************!*\
  !*** ./src/app/mastermodule/service/service.service.ts ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ServiceService: () => (/* binding */ ServiceService)
/* harmony export */ });
/* harmony import */ var _app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @ionic/angular */ 5995);
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jquery */ 93224);
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/common/http */ 46443);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var ngx_cookie_service__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ngx-cookie-service */ 39213);
/* harmony import */ var _ionic_storage__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ionic/storage */ 60850);
/* harmony import */ var _capacitor_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @capacitor/core */ 14070);
/* harmony import */ var _capacitor_app__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @capacitor/app */ 59326);
/* harmony import */ var qrcode__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! qrcode */ 475);
/* harmony import */ var jspdf_autotable__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! jspdf-autotable */ 6530);
/* harmony import */ var jspdf_autotable__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(jspdf_autotable__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var jspdf__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! jspdf */ 2752);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! sweetalert2 */ 37581);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var src_app_randomizer_service_aes_randomizer_service__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! src/app/randomizer_service/aes-randomizer.service */ 22302);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! rxjs/operators */ 89475);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! rxjs */ 75797);






















let ServiceService = class ServiceService {
  announceCompanyUpdate(company) {
    this.companyUpdateSubject.next(company);
  }
  constructor(http, loadingController, alertController, storage, platform, router, cookies, toastController, ardService) {
    this.http = http;
    this.loadingController = loadingController;
    this.alertController = alertController;
    this.storage = storage;
    this.platform = platform;
    this.router = router;
    this.cookies = cookies;
    this.toastController = toastController;
    this.ardService = ardService;
    this.companyUpdateSubject = new rxjs__WEBPACK_IMPORTED_MODULE_11__.BehaviorSubject(null);
    this.companyUpdated$ = this.companyUpdateSubject.asObservable();
    this.app_pin_key = 'PSTpin';
    this.admin_usertype = '1';
    this.BranchHead_usertype = '6';
    this.cpt_session_keys = {
      mod0101: '',
      mod0102: '',
      mod0123: '',
      mod0129: '',
      mod0132: '',
      mod0133: '',
      mod0184: ''
    };
    this.cpt_views = {
      mod0129: {
        'session-for': 'captcha-course_reg-user',
        'cptid-keyname': 'creg-user-cptid'
      },
      mod0101: {
        'session-for': 'captcha-login',
        'cptid-keyname': 'cptid'
      },
      mod0102: {
        'session-for': 'captcha-register',
        'cptid-keyname': 'reg-cptid'
      },
      mod0123: {
        'session-for': 'captcha-mobno_validate',
        'cptid-keyname': 'mobno-cptid'
      },
      mod0132: {
        'session-for': 'captcha-course_reg_old',
        'cptid-keyname': 'creg_old-cptid'
      },
      mod0133: {
        'session-for': 'captcha-course_reg-open',
        'cptid-keyname': 'creg-cptid'
      },
      mod0184: {
        'session-for': 'captcha-user-kyc',
        'cptid-keyname': 'kyc-user-cptid'
      }
    };
    this.result = {
      action: '1',
      response: {}
    };
    this.response = {};
    this.action = '1';
    this.saved_nav_stack = [];
    this.privilage_array = [];
    this.isLoading = false;
    this.nav_stack = [];
    this.alert_exist = false;
    this.billary = {};
    this.show_spinner = false;
    this.hide_refresh_button = false;
    this.MAX_FILESIZE_COMMON = 400 * 1024; // 400 kilobytes
    this.common_errorCb = (err, errTxt = '') => {
      console.log(err);
      this.alert.warningAlert({
        text: errTxt || 'An error occurred',
        action: 'error',
        callback: () => {
          // TODO: hide loader if needed
          if (this.show_spinner) this.show_spinner = false;
        }
      });
    };
    this.defaultCompleteHandler = () => {
      // console.log('http post completed');
    };
    this.getLSItem = key => {
      return this.ardService.removeRandomizer(localStorage.getItem(this.ardService.applyRandomizer(key)) || src_app_randomizer_service_aes_randomizer_service__WEBPACK_IMPORTED_MODULE_10__.AesRandomizerService.emptyStr);
      // default value : null
    };
    this.setLSItem = (key, value) => {
      if (value == null || value == undefined) value = '';
      localStorage.setItem(this.ardService.applyRandomizer(key), this.ardService.applyRandomizer(value));
    };
    this.removeLSItem = key => {
      localStorage.removeItem(this.ardService.applyRandomizer(key));
    };
    this.localStorage = {
      getItem: this.getLSItem,
      setItem: this.setLSItem,
      removeItem: this.removeLSItem
    };
    // ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
    // ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
    this.alert = {
      warningAlert: this.warningAlert,
      confirmationAlert: this.confirmationAlert
    };
    console.log('test cpt id on service init :');
    for (const [key, value] of Object.entries(this.cpt_views)) {
      console.log(`
        view_name = ${key}; 
        key_name = ${value['cptid-keyname']}; 
        key_value = ${this.localStorage.getItem(value['cptid-keyname'])}
        `);
    }
  }
  platform_back_button_function(url) {
    var back_url = '/master';
    if (url == 'mod0129') {
      back_url = '/master';
    } else if (url == 'mod0119') {
      back_url = '/master';
    } else if (url.includes('mod0137')) {
      back_url = '/exam/mod0129';
    } else if (url.includes('mod0134')) {
      back_url = 'exam/mod0129';
    } else if (url == 'mod0103') {
      back_url = '/master';
    } else if (url == 'mod0312') {
      back_url = '/master';
    } else {
      back_url = '/master';
    }
    return back_url;
  }
  SplitUrl(url) {
    if (this.DefaultModuleName?.length) {
      return this.DefaultModuleName;
    } else {
      var parts = url.split('/');
      var lastPart = parts[parts.length - 1].split(';')[0];
      return lastPart;
    }
  }
  setSharedData(data) {
    this.sharedData = data;
  }
  getSharedData() {
    return this.sharedData;
  }
  // jinoth Qr entry
  //position:'top' | 'middle' | 'bottom'
  presenttoast(_x) {
    var _this = this;
    return (0,_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (msg, position = 'middle') {
      const toast = yield _this.toastController.create({
        message: msg,
        duration: 1500,
        position: position
      });
      yield toast.present();
    }).apply(this, arguments);
  }
  getLocation() {
    if (navigator.geolocation) {
      return navigator.geolocation.getCurrentPosition(pos => this.showPosition(pos));
    }
  }
  showPosition(position) {
    this.lat = position.coords.latitude;
    this.lon = position.coords.longitude;
  }
  generateQRCode(data) {
    return new Promise((resolve, reject) => {
      qrcode__WEBPACK_IMPORTED_MODULE_6__.toDataURL(data, (err, url) => {
        if (err) {
          reject(err);
        } else {
          resolve(url);
        }
      });
    });
  }
  IsValidMobileNumber(mobileNumber) {
    // Remove any non-digit characters
    const cleanedNumber = mobileNumber.replace(/\D/g, '');
    // Check if the cleaned number has exactly 10 digits and is not all zeros
    return /^\d{10}$/.test(cleanedNumber) && cleanedNumber !== '0000000000';
  }
  // call_api_post_ajax(
  //   url: string,
  //   data: { [key: string]: any },
  //   modname: string = '',
  //   callback: Function = () => {}
  // ): void {
  //   $.ajax({
  //     url: url,
  //     method: 'POST',
  //     headers: {
  //       Authorization: this.get_session_id_login(),
  //       'Content-Type': 'application/json',
  //       // modname: modname,
  //     },
  //     data: JSON.stringify({ ...data, modname }),
  //     success: function (response) {
  //       callback(response);
  //     },
  //     error: function (xhr, status, error) {
  //       console.log('Error:', error);
  //     },
  //   });
  // }
  call_api_post(url, data, modname = '', isFormData = false) {
    if (isFormData) data.append('modname', modname);else data = {
      ...data,
      modname
    };
    const headers = {
      'Content-Type': isFormData ? 'multipart/form-data' : 'application/json',
      Authorization: this.get_session_id_login()
    };
    return this.http.post(url, data, {
      headers
    });
  }
  appendParamsToGetUrl(url, data) {
    let urlobj = new URL(url);
    for (let key in data) {
      if (key == 'modname' && urlobj.searchParams.get(key)) {
        // skip changing modname
        continue;
      }
      if (data[key] != null) urlobj.searchParams.set(key, String(data[key]));
    }
    return urlobj.href;
  }
  defaultErrHandler(err) {
    const {
      error: errData,
      headers,
      message,
      name,
      status,
      statusText,
      url
    } = err;
    console.log(err);
    let errText = 'An error occurred';
    if (status == 403) {
      errText = errData?.detail || 'Invalid Session Key';
      if (errText == 'Session Expired') {
        // TODO: debug for android
        if (_capacitor_core__WEBPACK_IMPORTED_MODULE_4__.Capacitor.getPlatform() === 'android') {
          // goto pinlogin page only for android app
          this.alert.warningAlert({
            text: 'Your Session Has Expired, Please Login',
            action: 'warning',
            callback: () => {
              window.location.replace('/pinlogin');
            }
          });
        } else {
          // alert and redirect to login after properly clearing localstorage data of user
          this.alert.warningAlert({
            text: 'Your Session Has Expired, Please Login',
            action: 'warning',
            callback: () => {
              this.logout();
            }
          });
        }
      } else {
        this.alert.warningAlert({
          text: errText,
          action: 'error',
          callback: () => {
            this.logout();
          }
        });
      }
    } else if (status == 0) {
      errText = 'Network Error';
      this.alert.warningAlert({
        text: errText,
        action: 'error',
        callback: () => {
          // TODO: hide loader if needed
          if (this.show_spinner) this.show_spinner = false;
        }
      });
    } else {
      this.common_errorCb(err);
    }
  }
  call_http_get(getObj) {
    const {
      url,
      modname = '',
      successCb = response => {},
      errorCb,
      afterError,
      completeCb = this.defaultCompleteHandler
    } = getObj;
    const headers = {
      Authorization: this.get_session_id_login()
    };
    let errorHandlerCb = error => {};
    if (!errorCb && !afterError) {
      errorHandlerCb = err => {
        this.defaultErrHandler(err);
      };
    } else if (errorCb) {
      errorHandlerCb = errorCb;
    } else if (afterError) {
      errorHandlerCb = error => {
        this.defaultErrHandler(error);
        afterError(error);
      };
    }
    return this.http.get(this.appendParamsToGetUrl(url, {
      modname
    }), {
      headers
    }).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_12__.finalize)(completeCb)
    // called on both sucess and error
    ).subscribe({
      next: successCb,
      error: errorHandlerCb
    });
    // .subscribe({
    //   next: successCb, error: errorHandlerCb,
    //   complete: () => {
    //     // called after success/next only, not called after error
    //   },
    // })
  }
  call_http_post(postObj, control_spinner_locally = false) {
    const {
      url,
      modname = '',
      allowpage = false,
      isFormData = false,
      responseType,
      successCb = response => {},
      errorCb,
      afterError,
      completeCb = this.defaultCompleteHandler
    } = postObj;
    let data = postObj.data;
    if (!data) {
      if (isFormData) data = new FormData();else data = {};
    }
    if (isFormData) {
      if (!data.get('modname')) data.append('modname', modname);
      if (!data.get('allowpage')) data.append('allowpage', allowpage);
    } else {
      if (!data['modname']) data = {
        ...data,
        modname,
        allowpage
      };
    }
    const headers = {
      Authorization: this.get_session_id_login()
    };
    if (!isFormData) headers['Content-Type'] = 'application/json';
    const requestOptions = {
      headers
    };
    if (responseType) requestOptions['responseType'] = responseType;
    let errorHandlerCb = error => {};
    if (!errorCb && !afterError) {
      errorHandlerCb = err => {
        this.defaultErrHandler(err);
      };
    } else if (errorCb) {
      errorHandlerCb = errorCb;
    } else if (afterError) {
      errorHandlerCb = error => {
        this.defaultErrHandler(error);
        afterError(error);
      };
    }
    // // using Http.request doesnt get intercepted by HttpInterceptor
    // const options: HttpOptions = { url, method: 'POST', headers, data };
    // return from(Http.request(options));
    if (!control_spinner_locally) this.show_spinner = true;
    return this.http.post(url, data, requestOptions).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_12__.finalize)(() => {
      if (!control_spinner_locally) this.show_spinner = false;
      completeCb();
    })).subscribe({
      next: successCb,
      error: errorHandlerCb
    });
  }
  call_http_post_no_loader(postObj, control_spinner_locally = false) {
    const {
      url,
      modname = '',
      allowpage = false,
      isFormData = false,
      responseType,
      successCb = response => {},
      errorCb,
      afterError,
      completeCb = this.defaultCompleteHandler
    } = postObj;
    let data = postObj.data;
    if (!data) {
      if (isFormData) data = new FormData();else data = {};
    }
    if (isFormData) {
      if (!data.get('modname')) data.append('modname', modname);
      if (!data.get('allowpage')) data.append('allowpage', allowpage);
    } else {
      if (!data['modname']) data = {
        ...data,
        modname,
        allowpage
      };
    }
    const headers = {
      Authorization: this.get_session_id_login()
    };
    if (!isFormData) headers['Content-Type'] = 'application/json';
    const requestOptions = {
      headers
    };
    if (responseType) requestOptions['responseType'] = responseType;
    let errorHandlerCb = error => {};
    if (!errorCb && !afterError) {
      errorHandlerCb = err => {
        this.defaultErrHandler(err);
      };
    } else if (errorCb) {
      errorHandlerCb = errorCb;
    } else if (afterError) {
      errorHandlerCb = error => {
        this.defaultErrHandler(error);
        afterError(error);
      };
    }
    // // using Http.request doesnt get intercepted by HttpInterceptor
    // const options: HttpOptions = { url, method: 'POST', headers, data };
    // return from(Http.request(options));
    // if (!control_spinner_locally) this.show_spinner = true;
    return this.http.post(url, data, requestOptions).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_12__.finalize)(() => {
      if (!control_spinner_locally) this.show_spinner = false;
      completeCb();
    })).subscribe({
      next: successCb,
      error: errorHandlerCb
    });
  }
  call_http_request(postObj, control_spinner_locally = false) {
    const {
      url,
      modname = '',
      allowpage = false,
      method = 'POST',
      isFormData = false,
      responseType,
      successCb = response => {},
      errorCb,
      afterError,
      completeCb = this.defaultCompleteHandler
    } = postObj;
    let data = postObj.data;
    if (!data) {
      if (isFormData) data = new FormData();else data = {};
    }
    if (isFormData) {
      if (!data.get('modname')) data.append('modname', modname);
      if (!data.get('allowpage')) data.append('allowpage', allowpage);
    } else {
      if (!data['modname']) data = {
        ...data,
        modname,
        allowpage
      };
    }
    const headers = {
      Authorization: this.get_session_id_login()
    };
    if (method !== 'GET' && !isFormData) {
      headers['Content-Type'] = 'application/json';
    }
    const requestOptions = {
      headers
    };
    if (responseType) requestOptions['responseType'] = responseType;
    let errorHandlerCb = error => {};
    if (!errorCb && !afterError) {
      errorHandlerCb = err => {
        this.defaultErrHandler(err);
      };
    } else if (errorCb) {
      errorHandlerCb = errorCb;
    } else if (afterError) {
      errorHandlerCb = error => {
        this.defaultErrHandler(error);
        afterError(error);
      };
    }
    // // using Http.request doesnt get intercepted by HttpInterceptor
    // const options: HttpOptions = { url, method: 'POST', headers, data };
    // return from(Http.request(options));
    if (!control_spinner_locally) this.show_spinner = true;
    let httpCall;
    switch (method.toUpperCase()) {
      case 'GET':
        const paramsData = {
          ...data,
          modname,
          allowpage
        };
        httpCall = this.http.get(this.appendParamsToGetUrl(url, paramsData), {
          headers
        });
        break;
      case 'POST':
        httpCall = this.http.post(url, data, requestOptions);
        break;
      case 'PUT':
        httpCall = this.http.put(url, data, requestOptions);
        break;
      case 'DELETE':
        httpCall = this.http.delete(url, {
          ...requestOptions,
          body: data
        });
        break;
      default:
        throw new Error(`Unsupported HTTP method: ${method}`);
    }
    // console.log(httpCall, method, 'call');
    return httpCall.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_12__.finalize)(() => {
      if (!control_spinner_locally) this.show_spinner = false;
      completeCb();
    })).subscribe({
      next: successCb,
      error: errorHandlerCb
    });
  }
  get_session_id_login() {
    // if (this.platform.is('cordova')) return "";
    return this.localStorage.getItem('token');
  }
  get_user_details_in_cookies() {
    return this.localStorage.getItem('user_name');
  }
  // For alert
  presentAlert(_x2) {
    var _this2 = this;
    return (0,_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (input_msg, callback = () => {}) {
      const alert = yield _this2.alertController.create({
        cssClass: 'my-custom-class',
        // header: 'Message',
        message: input_msg,
        buttons: ['OK']
      });
      yield alert.present();
      // const { role } = await alert.onDidDismiss()
      // console.log('onDidDismiss resolved with role', role);
      alert.onDidDismiss().then(() => callback());
    }).apply(this, arguments);
  }
  // async presentAlertConfirm() {
  //   const alert = await this.alertController.create({
  //     cssClass: 'my-custom-class',
  //     header: 'User not Found',
  //     message: 'Are you want to register?',
  //     buttons: [
  //       {
  //         text: 'Try again',
  //         role: 'cancel',
  //         cssClass: 'secondary',
  //         id: 'cancel-button',
  //         handler: (blah) => {
  //           console.log('Confirm Cancel: blah');
  //         }
  //       }, {
  //         text: 'Register',
  //         id: 'confirm-button',
  //         handler: () => {
  //           this.router.navigate(['/mod0123'])
  //         }
  //       }
  //     ]
  //   });
  //   await alert.present();
  // }
  call_api_post_JSON(url, data, callback) {
    jquery__WEBPACK_IMPORTED_MODULE_1__.ajax({
      url: url,
      method: 'POST',
      headers: {
        Authorization: this.get_session_id_login()
      },
      data: JSON.stringify(data),
      success: function (response) {
        callback(response);
      },
      error: function (xhr, status, error) {
        console.log('Error:', error);
      }
    });
  }
  confirmProceedToRegister() {
    var _this3 = this;
    return (0,_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this3.alert_exist == false) {
        _this3.alert_exist = true;
        _this3.alert.confirmationAlert({
          title: 'User Not Found',
          text: 'Do You Want to Register ?',
          confirmCallback: () => {
            // this.show_spinner = false;
            _this3.alert_exist = false;
            _this3.router.navigate(['/mod0123']);
          },
          cancelCallback: () => {
            _this3.warningAlert({
              title: 'User Not Found',
              text: 'Try again',
              action: 'warning'
            });
            _this3.alert_exist = false;
          }
        });
      }
    })();
  }
  presentConfirm() {
    var _this4 = this;
    return (0,_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (opts = {}) {
      const alert = yield _this4.alertController.create({
        cssClass: 'my-custom-class',
        header: opts.header || '',
        message: opts.text || 'Kindly confirm this to proceed',
        buttons: [{
          text: opts.okBtnText || 'OK',
          id: 'confirm-button',
          handler: opts.okbtnHandler
        }, {
          text: 'Cancel',
          role: 'cancel',
          cssClass: 'secondary',
          id: 'cancel-button',
          handler: opts.cancelHandler
        }]
      });
      yield alert.present();
    }).apply(this, arguments);
  }
  presentModalLoader(props = {}) {
    if (!this.isLoading) {
      console.log('loader called');
      let {
        text: message,
        showForMs: duration,
        onPresent = () => {}
      } = props;
      // console.log({ message, duration });
      this.isLoading = true;
      this.loadingController.create({
        message,
        duration
        // animated: true, backdropDismiss: false,
      }).then(a => {
        this.AppLoader = a;
        a.present().then(() => {
          console.log('loader presented');
          onPresent();
        });
      });
    }
  }
  dismissModalLoader(onDismiss) {
    console.log('loader dismiss called');
    if (this.isLoading) {
      if (!onDismiss) onDismiss = () => {};
      this.isLoading = false;
      if (this.AppLoader) {
        setTimeout(() => {
          this.AppLoader.dismiss().then(() => {
            onDismiss();
            console.log('loader dismiss done');
            this.AppLoader = null;
          });
        }, 500);
      }
    }
  }
  scroll_event(selector) {
    document.querySelector(selector).scrollIntoView({
      behavior: 'smooth',
      block: 'center',
      inline: 'center' // 'nearest'
    });
  }
  scroll_event_top(selector) {
    document.querySelector(selector).scrollIntoView({
      behavior: 'smooth',
      block: 'start',
      inline: 'center' // 'nearest'
    });
  }
  scroll_to_element(element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
      inline: 'center' // 'nearest'
    });
  }
  scroll_to_top() {
    window.scroll({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
  }
  onContentScroll(event) {
    // Handle the scroll event here
    // You can access event.detail.scrollTop to get the current scroll position
    const scrollTop = event.detail.scrollTop;
    console.log('Scroll position:', scrollTop);
    // You can add your custom logic based on the scroll position
    if (scrollTop > 100) {
      // Do something when scrolled beyond a certain point
    }
  }
  confirmExitApp() {
    var _this5 = this;
    return (0,_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this5.alert_exist == false) {
        _this5.alert_exist = true;
        _this5.alert.confirmationAlert({
          title: 'Confirmation',
          text: 'Are You Sure Want To Exit The App?',
          action: 'warning',
          confirmBtnText: 'Yes, proceed',
          cancelBtnText: 'No, cancel',
          confirmCallback: () => {
            _this5.alert_exist = false;
            _capacitor_app__WEBPACK_IMPORTED_MODULE_5__.App.exitApp();
          },
          cancelCallback: () => {
            _this5.alert_exist = false;
          }
        });
      }
    })();
  }
  logout() {
    this.call_http_post({
      url: src_environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.API_URL + 'mastermodule/logout',
      data: {
        user_id: this.localStorage.getItem('user_id'),
        login_dt: this.localStorage.getItem('login_dt'),
        sid: this.get_session_id_login()
      },
      successCb: res => {
        var result = res.data;
        // console.log({ result });
        // let { message } = result;
        // if message == "ok"
        this.clearUserSession();
        window.location.replace('/mod0101');
      }
    });
  }
  clearUserSession() {
    // Clear App PIN
    this.localStorage.removeItem(this.app_pin_key);
    this.localStorage.removeItem('token');
    this.localStorage.removeItem('user_id');
    this.localStorage.removeItem('user_type');
    this.localStorage.removeItem('user_name');
    this.localStorage.removeItem('designation');
    this.localStorage.removeItem('isAdmin');
    this.localStorage.removeItem('mobile');
    this.localStorage.removeItem('user_branch');
    this.localStorage.removeItem('user_region');
    this.localStorage.removeItem('user_staff_id');
    this.localStorage.removeItem('user_region_id');
    this.localStorage.removeItem('user_branch_id');
    this.cookies.delete('session_key');
  }
  //ROWS SHOWING FUNCTION
  showig_rows_count(maxRows, pageNum, totalRows) {
    //Default rows showing
    var end_index = maxRows * pageNum;
    var start_index = maxRows * pageNum - maxRows + 1;
    var string = 'Showing ' + start_index + ' to ' + end_index + ' of ' + totalRows + ' entries';
    jquery__WEBPACK_IMPORTED_MODULE_1__('.rows_count').html(string);
  }
  getDT(dt) {
    let dtObj = new Date(dt);
    return dtObj.toLocaleDateString() + ' ' + dtObj.toLocaleTimeString();
  }
  getMonthName(m) {
    var month_names = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    return month_names[m];
  }
  getMonthNameShort(m) {
    var month_names_short = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return month_names_short[m];
  }
  getDTperFormat(dt, format = 'dd/MM/yyyy hh:mm ap') {
    let dtObj = new Date(dt);
    format = format.replace('yyyy', String(dtObj.getFullYear()).padStart(4, '0'));
    format = format.replace('MMMM', this.getMonthName(dtObj.getMonth()));
    format = format.replace('MMM', this.getMonthNameShort(dtObj.getMonth()));
    format = format.replace('MM', String(dtObj.getMonth() + 1).padStart(2, '0'));
    format = format.replace('dd', String(dtObj.getDate()).padStart(2, '0'));
    format = format.replace('HH', String(dtObj.getHours()).padStart(2, '0'));
    format = format.replace('mm', String(dtObj.getMinutes()).padStart(2, '0'));
    let hr = dtObj.getHours();
    let hh = hr % 12;
    let apm = 'AM';
    if (hr >= 12) {
      apm = 'PM';
      if (hr == 12) hh = 12;
    }
    format = format.replace('hh', String(hh).padStart(2, '0'));
    format = format.replace('ss', String(dtObj.getSeconds()).padStart(2, '0'));
    format = format.replace('ap', apm);
    return format;
  }
  getUTCdateStr(dt) {
    let dtObj = new Date(dt);
    return dtObj.getUTCFullYear() + '-' + String(dtObj.getUTCMonth() + 1).padStart(2, '0') + '-' + String(dtObj.getUTCDate()).padStart(2, '0') + ' ' + String(dtObj.getUTCHours()).padStart(2, '0') + ':' + String(dtObj.getUTCMinutes()).padStart(2, '0') + ':00';
  }
  // should be done in backend
  validateAdmin() {
    return this.localStorage.getItem('isAdmin') == 'true';
    /*
    this.call_api_post("", {
      session_key: this.get_session_id_login()
    }).subscribe((res:any) => {
      var result = res.data
      return result['isAdmin'] == 1;
    })
    */
  }
  validateBranchHead() {
    return this.localStorage.getItem('isBranchHead') == 'true';
  }
  intToEnglish(number) {
    var NS = [{
      value: 10000000,
      str: 'Crore'
    }, {
      value: 100000,
      str: 'Lakh'
    }, {
      value: 1000,
      str: 'Thousand'
    }, {
      value: 100,
      str: 'Hundred'
    }, {
      value: 90,
      str: 'Ninety'
    }, {
      value: 80,
      str: 'Eighty'
    }, {
      value: 70,
      str: 'Seventy'
    }, {
      value: 60,
      str: 'Sixty'
    }, {
      value: 50,
      str: 'Fifty'
    }, {
      value: 40,
      str: 'Forty'
    }, {
      value: 30,
      str: 'Thirty'
    }, {
      value: 20,
      str: 'Twenty'
    }, {
      value: 19,
      str: 'Nineteen'
    }, {
      value: 18,
      str: 'Eighteen'
    }, {
      value: 17,
      str: 'Seventeen'
    }, {
      value: 16,
      str: 'Sixteen'
    }, {
      value: 15,
      str: 'Fifteen'
    }, {
      value: 14,
      str: 'Fourteen'
    }, {
      value: 13,
      str: 'Thirteen'
    }, {
      value: 12,
      str: 'Twelve'
    }, {
      value: 11,
      str: 'Eleven'
    }, {
      value: 10,
      str: 'Ten'
    }, {
      value: 9,
      str: 'Nine'
    }, {
      value: 8,
      str: 'Eight'
    }, {
      value: 7,
      str: 'Seven'
    }, {
      value: 6,
      str: 'Six'
    }, {
      value: 5,
      str: 'Five'
    }, {
      value: 4,
      str: 'Four'
    }, {
      value: 3,
      str: 'Three'
    }, {
      value: 2,
      str: 'Two'
    }, {
      value: 1,
      str: 'One'
    }];
    var result = '';
    for (var n of NS) {
      if (number >= n.value) {
        if (number <= 99) {
          result += n.str;
          number -= n.value;
          if (number > 0) result += ' ';
        } else {
          var t = Math.floor(number / n.value);
          // console.log(t);
          var d = number % n.value;
          if (d > 0) {
            return this.intToEnglish(t) + ' ' + n.str + ' ' + this.intToEnglish(d);
          } else {
            return this.intToEnglish(t) + ' ' + n.str;
          }
        }
      }
    }
    return result;
  }
  // To Convert Table in to PDF
  // async generatePDF(table_card_1,table_id,table_heading ='REPORT',table_name='REPORT',font_size=8) {
  //   if(this.alert_exist==false)
  //   {
  //     this.alert_exist=true
  //     const alert = await this.alertController.create({
  //       header: 'Confirmation',
  //       message: 'Are You Sure Want To Download The PDF ?',
  //       buttons: [
  //         {
  //           text: 'Cancel',
  //           role: 'cancel',
  //           cssClass: 'secondary',
  //           handler: () => {
  //             return
  //           }
  //         }, {
  //           text: 'OK',
  //           handler: () => {
  //             this.Confirm_generatePDF(table_card_1,table_id,table_heading ='REPORT',table_name='REPORT',font_size=8)
  //           }
  //         }
  //       ]
  //     });
  //     await alert.present();
  //     this.alert_exist=false
  //   }
  // }
  generatePDF(_x3, _x4) {
    var _this6 = this;
    return (0,_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (table_card_1, table_id, table_heading = 'REPORT', table_name = 'REPORT', font_size = 8) {
      if (_this6.alert_exist == false) {
        _this6.alert_exist = true;
        _this6.confirmationAlert({
          text: 'Are You Sure Want To Download The PDF ?',
          confirmCallback: () => {
            _this6.Confirm_generatePDF(table_card_1, table_id, table_heading, table_name, font_size);
            _this6.alert_exist = false;
          },
          cancelCallback: () => {
            _this6.warningAlert({
              text: 'cancelled',
              action: 'error'
            });
            _this6.alert_exist = false;
          }
        });
      }
    }).apply(this, arguments);
  }
  Confirm_generatePDF(table_card_1, table_id, table_heading = 'Report', table_name = 'REPORT', font_size = 8) {
    const tableElement = document.getElementById(table_id);
    const columnCount = tableElement?.querySelectorAll('thead th').length || 0;
    const doc = new jspdf__WEBPACK_IMPORTED_MODULE_8__["default"]('p', 'mm', 'a4');
    const logoURL = '/assets/icon/logo_opaq.png';
    const IsologoURL = '/assets/icon/postulateisonew.png';
    /* ---------------- HEADER ---------------- */
    const addHeader = () => {
      // Left logo
      doc.addImage(logoURL, 'PNG', 10, 8, 40, 15);
      // Right logo
      const imgWidth = 20;
      const imgHeight = 10;
      const marginRight = 10;
      const pageWidth = doc.internal.pageSize.getWidth();
      const xPosition = pageWidth - imgWidth - marginRight;
      doc.addImage(IsologoURL, 'PNG', xPosition, 8, imgWidth, imgHeight);
    };
    /* ---------------- FOOTER ---------------- */
    const leftFooterContent = '+91 9489715036';
    const rightFooterContent = 'postulate.in';
    const CurentDate = new Date().toISOString().substring(0, 10);
    const CurrentTime = new Date().toLocaleTimeString('en-US', {
      hour12: true
    });
    const user_mobile = this.localStorage.getItem('mobile') || '';
    const addFooter = () => {
      doc.setFontSize(9);
      doc.text(leftFooterContent, 10, doc.internal.pageSize.height - 10);
      doc.text(rightFooterContent, doc.internal.pageSize.width - 30, doc.internal.pageSize.height - 10);
    };
    /* ---------------- INIT ---------------- */
    addHeader();
    /* ---------------- TITLE ---------------- */
    doc.setFontSize(16);
    doc.setTextColor(0);
    const textWidth = doc.getStringUnitWidth(table_heading) * doc.internal.getFontSize() / doc.internal.scaleFactor;
    doc.text(table_heading, (doc.internal.pageSize.width - textWidth) / 2, 30);
    /* ---------------- HEADER CARD ---------------- */
    const cardElement = document.getElementById(table_card_1);
    if (cardElement) {
      // Remove empty cells to reduce height
      cardElement.querySelectorAll('td').forEach(td => {
        if (!td.innerText.trim()) {
          td.style.display = 'none';
        }
      });
      doc.autoTable({
        html: cardElement,
        startY: 38,
        theme: 'plain',
        styles: {
          fontSize: 8,
          fontStyle: 'bold',
          valign: 'middle',
          cellPadding: {
            top: 2,
            right: 4,
            bottom: 2,
            left: 4
          }
        },
        columnStyles: {
          0: {
            cellWidth: 60
          },
          1: {
            cellWidth: 60
          },
          2: {
            cellWidth: 60
          }
        },
        didDrawPage: () => {
          addHeader();
          addFooter();
        }
      });
      /* ---------------- HEADER END POSITION ---------------- */
      const headerEndY = doc.lastAutoTable?.finalY || 38;
      /* ---------------- MAIN TABLE ---------------- */
      const pageWidth = doc.internal.pageSize.getWidth();
      const marginLeft = 2;
      const marginRight = 2;
      const usableWidth = pageWidth - marginLeft - marginRight;
      doc.autoTable({
        html: '#' + table_id,
        startY: headerEndY + 6,
        pageBreak: 'auto',
        rowPageBreak: 'auto',
        styles: {
          fontSize: columnCount > 14 ? 5 : columnCount > 10 ? 7 : font_size,
          cellPadding: 2,
          valign: 'middle',
          halign: 'center',
          overflow: 'linebreak'
        },
        headStyles: {
          fillColor: [108, 11, 169],
          textColor: [255, 255, 255],
          halign: 'center',
          valign: 'middle',
          fontStyle: 'bold'
        },
        tableWidth: usableWidth,
        margin: {
          top: 40,
          left: marginLeft,
          right: marginRight
        },
        didDrawPage: () => {
          addHeader();
          addFooter();
        }
      });
    }
    /* ---------------- END OF REPORT ---------------- */
    const endY = doc.lastAutoTable.finalY;
    doc.setFontSize(9);
    doc.text('This is computer generated Report. No Signature Required.', doc.internal.pageSize.width / 2, endY + 10, {
      align: 'center'
    });
    doc.text(` Printed on ${CurentDate.split('-').reverse().join('-')} at ${CurrentTime} by ${user_mobile}`, 65, endY + 15);
    doc.text('* End of Report *', doc.internal.pageSize.width / 2, endY + 20, {
      align: 'center'
    });
    /* ---------------- PAGE NUMBERS ---------------- */
    const pageCount = doc.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(9);
      doc.text(String(i), doc.internal.pageSize.width / 2, doc.internal.pageSize.height - 10, {
        align: 'center'
      });
    }
    /* ---------------- SAVE ---------------- */
    doc.save(`${table_name}.pdf`);
  }
  generatePDF_enq_report(_x5, _x6, _x7) {
    var _this7 = this;
    return (0,_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (table_card_1, table_id, table_card_2, table_heading = 'REPORT', table_name = 'REPORT', font_size = 8) {
      if (_this7.alert_exist == false) {
        _this7.alert_exist = true;
        _this7.confirmationAlert({
          text: 'Are You Sure Want To Download The PDF ?',
          confirmCallback: () => {
            _this7.Confirm_generatePDF_2(table_card_1, table_id, table_card_2, table_heading, table_name, font_size);
            _this7.alert_exist = false;
          },
          cancelCallback: () => {
            _this7.warningAlert({
              text: 'cancelled',
              action: 'error'
            });
            _this7.alert_exist = false;
          }
        });
      }
    }).apply(this, arguments);
  }
  Confirm_generatePDF_2(table_card_1, table_id, table_card_2, table_heading = 'REPORT', table_name = 'REPORT', font_size = 8) {
    const doc = new jspdf__WEBPACK_IMPORTED_MODULE_8__["default"]();
    const logoURL = '/assets/icon/logo_opaq.png'; // Replace with the correct path to your company logo image
    const addHeader = () => {
      doc.addImage(logoURL, 'JPEG', 10, 10, 40, 15);
      doc.setTextColor(100, 107, 111);
    };
    addHeader();
    const leftFooterContent = '+91 9489715036';
    const rightFooterContent = 'postulate.in';
    const CurentDate = new Date().toISOString().substring(0, 10);
    const CurrentTime = new Date().toLocaleTimeString('en-US', {
      hour12: true
    });
    const user_mobile = this.localStorage.getItem('mobile');
    const customFooter = data => {
      // Left footer
      doc.setFontSize(10);
      doc.text(leftFooterContent, 10, doc.internal.pageSize.height - 10);
      // Right footer
      doc.text(rightFooterContent, doc.internal.pageSize.width - 50, doc.internal.pageSize.height - 10);
    };
    // Create an HTML structure for the card content
    // const cardContent = document.querySelector('#card');
    const cardData = document.getElementById(table_card_1);
    const tableData = [document.getElementById(table_id)];
    const card2Data = document.getElementById(table_card_2);
    const card1TableParams = {
      theme: 'plain',
      startY: 38,
      body: cardData,
      styles: {
        fontSize: 8,
        halign: 'left',
        fontStyle: 'bold',
        cellWidth: 60,
        cellSpace: 3
      }
    };
    const card2TableParams = {
      theme: 'plain',
      //startY: 38, // Adjust the Y coordinate to make space for the header
      body: card2Data,
      styles: {
        fontSize: 8,
        halign: 'left',
        fontStyle: 'bold',
        //cellWidth: 60, // Set a fixed column width
        cellSpace: 3,
        cellWidth: 'warp'
      }
    };
    // to set table heading
    doc.setFontSize(16);
    doc.setTextColor(0);
    // (doc as any).setFont('bold');
    const captionText = table_heading;
    const textWidth = doc.getStringUnitWidth(captionText) * doc.internal.getFontSize() / doc.internal.scaleFactor;
    const xOffset = (doc.internal.pageSize.width - textWidth) / 2;
    doc.text(captionText, xOffset, 30);
    const tableParams = {
      // theme: 'plain',
      // startY: 60, // Adjust the Y coordinate to make space for the header
      //addPageContent: customFooter,
      // addPageContent1: customHeader,
      didDrawPage: data => {
        addHeader(); // Add header on each new page
        customFooter(data); // Add footer on each page
      },
      fontStyle: 'bold',
      body: tableData,
      styles: {
        fontSize: font_size,
        halign: 'center',
        fontStyle: 'bold',
        cellWidth: 'warp' // Set a fixed column width
      },
      headStyles: {
        // Customize styles for the table headings
        fillColor: [108, 11, 169],
        textColor: [255, 255, 255],
        fontSize: font_size,
        halign: 'center',
        cellWidth: 'warp',
        fontStyle: 'bold'
      },
      tableWidth: 190,
      margin: {
        top: 40,
        left: 10
      }
      // Your table data here
    };
    // Add your table content for multiple pages
    // const tableData = [document.getElementById('curr_table')];
    // Function to add the table to the PDF
    const addTableToPDF = () => {
      doc.autoTable({
        html: '#' + table_id,
        ...tableParams
      });
    };
    const addCard1ToPDF = (card1Table, params) => {
      if (card1Table) {
        doc.autoTable({
          html: card1Table,
          ...params
        });
      }
    };
    addCard1ToPDF(cardData, card1TableParams);
    const addCard2ToPDF = (card2Table, params) => {
      if (card2Table) {
        doc.autoTable({
          html: card2Table,
          ...params
        });
      }
    };
    // Loop to add the table content
    for (let i = 0; i < tableData.length; i++) {
      addTableToPDF();
      addCard2ToPDF(card2Data, card2TableParams);
      if (i === tableData.length - 1) {
        // Define your middle footer content
        const middleFooterContent = 'This is computer generated Report. No Signature Required.' + ' Printed on ' + (CurentDate.split('-')[2] + '-' + CurentDate.split('-')[1] + '-' + CurentDate.split('-')[0]) + ' at ' + CurrentTime + ' by ' + user_mobile + '';
        const middleFooterContent1 = '                            * End of Report *';
        doc.setFontSize(9);
        doc.text(middleFooterContent, 65, doc.autoTableEndPosY() + 10);
        doc.text(middleFooterContent1, 65, doc.autoTableEndPosY() + 17);
      }
    }
    // Adding Page Numbers
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.text('' + i, doc.internal.pageSize.width / 2, doc.internal.pageSize.height - 10, {
        align: 'center'
      });
    }
    // Save or display the PDF
    doc.save(table_name + '.pdf');
  }
  Confirm_multi_generatePDF(table_cards, table_ids, table_headings = ['REPORT'], table_names = ['REPORT'], font_size = 8) {
    const doc = new jspdf__WEBPACK_IMPORTED_MODULE_8__["default"]();
    const logoURL = '/assets/icon/logo_opaq.png'; // Replace with the correct path to your company logo image
    doc.addImage(logoURL, 'JPEG', 10, 10, 40, 15);
    doc.setTextColor(100, 107, 111);
    const leftFooterContent = '+91 9489715036';
    const rightFooterContent = 'postulate.in';
    const CurentDate = new Date().toISOString().substring(0, 10);
    const CurrentTime = new Date().toLocaleTimeString('en-US', {
      hour12: true
    });
    const user_mobile = this.localStorage.getItem('mobile');
    const customFooter = data => {
      // Left footer
      doc.setFontSize(10);
      doc.text(leftFooterContent, 10, doc.internal.pageSize.height - 10);
      // Right footer
      doc.text(rightFooterContent, doc.internal.pageSize.width - 50, doc.internal.pageSize.height - 10);
    };
    for (let i = 0; i < table_ids.length; i++) {
      const cardData = document.getElementById(table_cards[i]);
      const tableData = document.getElementById(table_ids[i]);
      const cardTableParams = {
        theme: 'plain',
        startY: 38,
        body: cardData,
        styles: {
          fontSize: 8,
          halign: 'left',
          fontStyle: 'bold',
          cellWidth: 60,
          cellSpace: 3
        }
      };
      // to set table heading
      doc.setFontSize(16);
      doc.setTextColor(0);
      const captionText = table_headings[i];
      const textWidth = doc.getStringUnitWidth(captionText) * doc.internal.getFontSize() / doc.internal.scaleFactor;
      const xOffset = (doc.internal.pageSize.width - textWidth) / 2;
      doc.text(captionText, xOffset, 30);
      const tableParams = {
        addPageContent: customFooter,
        fontStyle: 'bold',
        body: tableData,
        styles: {
          fontSize: font_size,
          halign: 'center',
          fontStyle: 'bold',
          cellWidth: 'warp'
        },
        headStyles: {
          fillColor: [108, 11, 169],
          textColor: [255, 255, 255],
          fontSize: font_size,
          halign: 'center',
          cellWidth: 'warp',
          fontStyle: 'bold'
        },
        tableWidth: 190,
        margin: {
          top: 40,
          left: 10
        }
      };
      // Function to add the table to the PDF
      const addTableToPDF = () => {
        doc.autoTable({
          html: '#' + table_ids[i],
          ...tableParams
        });
      };
      const addCardToPDF = (cardTable, params) => {
        if (cardTable) {
          doc.autoTable({
            html: cardTable,
            ...params
          });
        }
      };
      addCardToPDF(cardData, cardTableParams);
      addTableToPDF();
      if (i === table_ids.length - 1) {
        const middleFooterContent = 'This is computer generated Report. No Signature Required.' + ' Printed on ' + (CurentDate.split('-')[2] + '-' + CurentDate.split('-')[1] + '-' + CurentDate.split('-')[0]) + ' at ' + CurrentTime + ' by ' + user_mobile + '';
        const middleFooterContent1 = '                            * End of Report *';
        doc.setFontSize(9);
        doc.text(middleFooterContent, 65, doc.autoTableEndPosY() + 10);
        doc.text(middleFooterContent1, 65, doc.autoTableEndPosY() + 17);
      }
    }
    // Adding Page Numbers
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.text('' + i, doc.internal.pageSize.width / 2, doc.internal.pageSize.height - 10, {
        align: 'center'
      });
    }
    // Save or display the PDF
    doc.save(table_names[0] + '.pdf'); // Assuming only one name for the PDF
  }
  // To convert a table to exel format
  convertTableToCSV(_x8) {
    var _this8 = this;
    return (0,_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (tableId, fileName = 'Report') {
      if (_this8.alert_exist == false) {
        _this8.alert_exist = true;
        _this8.confirmationAlert({
          text: 'Are You Sure Want To Download The CSV File ?',
          confirmCallback: () => {
            _this8.Confirm_convertTableToCSV(tableId, fileName);
            _this8.alert_exist = false;
          },
          cancelCallback: () => {
            _this8.warningAlert({
              text: 'Cancelled',
              action: 'error'
            });
            _this8.alert_exist = false;
          }
        });
      }
    }).apply(this, arguments);
  }
  Confirm_convertTableToCSV(tableId, fileName = 'report') {
    // Get the HTML table element by its ID
    const table = document.getElementById(tableId);
    // Check if the table exists
    if (!table) {
      // console.error(Table with ID "${tableId}" not found.);
      return;
    }
    // Extract table data (rows and cells) and prepare CSV content
    const rows = table.querySelectorAll('tr');
    const csvContent = Array.from(rows, row => Array.from(row.querySelectorAll('td, th'), cell => cell.textContent.trim()).join(',')).join('\n');
    // Create a blob with the CSV content
    const blob = new Blob([csvContent], {
      type: 'text/csv;charset=utf-8;'
    });
    // Create a download link
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', fileName);
    // Append the link to the document body and trigger the download
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
  warningAlert(props) {
    const {
      title,
      text,
      action,
      iconColor,
      btnColor,
      btnText,
      iconHtml,
      callback
    } = props;
    let sweetAlertIcon;
    let setColor;
    let setIconHtml;
    let setTitle;
    switch (action) {
      case 'success':
        setTitle = 'Successful';
        setIconHtml = '<i class="fa-solid fa-check fa-shake" style="--fa-animation-duration: 2s; --fa-animation-iteration-count: 1;"></i>';
        setColor = '#30a702';
        break;
      case 'update':
        setTitle = 'Updated';
        setIconHtml = '<i class="fa-solid fa-check fa-shake" style="--fa-animation-duration: 2s; --fa-animation-iteration-count: 1;"></i>';
        setColor = '#0000FF';
        break;
      case 'delete':
        setTitle = 'Deleted';
        setIconHtml = '<i class="fa-regular fa-trash-can fa-shake" style="--fa-animation-duration: 2s; --fa-animation-iteration-count: 1;"></i>';
        setColor = '#FF0000';
        break;
      case 'warning':
        setTitle = 'Warning!';
        setIconHtml = '<i class="fa-solid fa-exclamation fa-shake" style="--fa-animation-duration: 2s; --fa-animation-iteration-count: 1;"></i>';
        setColor = '#F6BE00';
        break;
      case 'error':
        setTitle = 'Error!';
        setIconHtml = '<i class="fa-solid fa-x fa-shake" style="--fa-animation-duration: 2s; --fa-animation-iteration-count: 1;"></i>';
        setColor = '#FF0000';
        break;
      default:
        setTitle = '';
        setIconHtml = '<i class="fa-solid fa-check fa-shake" style="--fa-animation-duration: 2s; --fa-animation-iteration-count: 1;"></i>';
        setColor = '#6C0BA9';
        break;
    }
    setColor = iconColor || setColor;
    let iconProps = {
      iconHtml: iconHtml || setIconHtml
    };
    if (!iconProps.iconHtml) {
      iconProps = {
        icon: sweetAlertIcon
      };
    }
    sweetalert2__WEBPACK_IMPORTED_MODULE_9___default().fire({
      title: title || setTitle,
      html: text,
      iconColor: setColor,
      confirmButtonColor: btnColor || '#6C0BA9',
      confirmButtonText: btnText || 'OK',
      customClass: {
        popup: 'cus-sweet-alert'
        // title: 'custom-title-class',
        // icon: 'custom-icon-class',
        // Add other classes as needed
      },
      ...iconProps
      // customClass: {
      //   icon: 'no-border'
      // },
    }).then(callback);
    document.body.classList.remove('swal2-height-auto'); // to align modal vertically centered
  }
  confirmationAlert(props) {
    const {
      title,
      text,
      action,
      iconColor,
      iconHtml,
      confirmBtnText,
      confirmBtnColor,
      cancelBtnText,
      cancelBtnColor,
      confirmCallback = () => {},
      cancelCallback = () => {}
    } = props;
    let sweetAlertIcon;
    let setColor;
    let setIconHtml;
    switch (action) {
      case 'delete':
        setIconHtml = '<i class="fa-regular fa-trash-can fa-shake" style="--fa-animation-duration: 2s; --fa-animation-iteration-count: 1;"></i>';
        setColor = '#FF0000';
        break;
      case 'warning':
        setIconHtml = '<i class="fa-solid fa-exclamation fa-shake" style="--fa-animation-duration: 2s; --fa-animation-iteration-count: 1;"></i>';
        setColor = '#F6BE00';
        break;
      case 'logout':
        setIconHtml = '<i class="fa-solid fa-arrow-right-from-bracket fa-shake" style="--fa-animation-duration: 2s; --fa-animation-iteration-count: 1;"></i>';
        setColor = '#6C0BA9';
        break;
      case 'print':
        setIconHtml = '<i class="fa-solid fa-print fa-shake" style="--fa-animation-duration: 2s; --fa-animation-iteration-count: 1;"></i>';
        setColor = '#0000FF'; // Blue color for print
        break;
      default:
        setIconHtml = '<i class="fa-solid fa-exclamation fa-shake" style="--fa-animation-duration: 2s; --fa-animation-iteration-count: 1;"></i>';
        setColor = '#6C0BA9';
        break;
    }
    setColor = iconColor || setColor;
    let iconProps = {
      iconHtml: iconHtml || setIconHtml
    };
    if (!iconProps.iconHtml) {
      iconProps = {
        icon: sweetAlertIcon
      };
    }
    sweetalert2__WEBPACK_IMPORTED_MODULE_9___default().fire({
      title: title || 'Are you sure?',
      html: text,
      iconColor: setColor,
      showCancelButton: true,
      confirmButtonText: confirmBtnText || 'Confirm',
      confirmButtonColor: confirmBtnColor || '#6C0BA9',
      cancelButtonText: cancelBtnText || 'Cancel',
      cancelButtonColor: cancelBtnColor,
      // reverseButtons: true,
      customClass: {
        popup: 'cus-sweet-alert'
        // title: 'custom-title-class',
        // icon: 'custom-icon-class',
        // Add other classes as needed
      },
      ...iconProps
    }).then(result => {
      if (result.isConfirmed) {
        confirmCallback();
      } else if (result.isDismissed && result.dismiss === (sweetalert2__WEBPACK_IMPORTED_MODULE_9___default().DismissReason).cancel) {
        cancelCallback();
      }
    });
    document.body.classList.remove('swal2-height-auto'); // to align modal vertically centered
  }
  // Define showResultAlert function
  showResultAlert(title, text, icon) {
    sweetalert2__WEBPACK_IMPORTED_MODULE_9___default().fire({
      title: title,
      text: text,
      icon: icon
    });
    document.body.classList.remove('swal2-height-auto'); // to align modal vertically centered
  }
  // // Define showSweetAlert_forDelete function
  // showSweetAlert_forDelete(title: string, text: string) {
  //   const handleResult = (result: any) => {
  //     if (result.isConfirmed) {
  //       showResultAlert("Deleted!", "Your file has been deleted.", "success");
  //     } else if (result.isDismissed && result.dismiss === Swal.DismissReason.cancel) {
  //       showResultAlert("Cancelled", "Your file is safe", "error");
  //     }
  //     document.body.classList.remove('swal2-height-auto');
  //   };
  //   Swal.fire({
  //     title: title,
  //     text: text,
  //     icon: "warning",
  //     showCancelButton: true,
  //     confirmButtonText: "Yes, delete it!",
  //     cancelButtonText: "No, cancel!",
  //     reverseButtons: true
  //   }).then(handleResult);
  // }
  relational_date_validation(startDate, endDate) {
    if (new Date(startDate) < new Date(endDate)) {
      return true;
    } else if (new Date(startDate) > new Date(endDate)) {
      return false;
    }
  }
  validate_aadhaar_no(txt) {
    let aadhar_regex = /^[2-9]{1}[0-9]{11}$/;
    return !aadhar_regex.test(txt);
  }
  validate_pan_no(txt) {
    let pan_regex = /^[a-zA-Z]{5}[0-9]{4}[a-zA-Z]{1}$/;
    return !pan_regex.test(txt);
  }
  validate_email(txt) {
    let email_regex = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{3,}))$/;
    // let email_regex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/
    // /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/
    return email_regex.test(String(txt));
  }
  validate_phone_no(txt) {
    // Check if it has exactly 10 digits and is not all zeros
    return /^\d{10}$/.test(txt) && txt !== '0000000000';
  }
  validate_fileupload(file, valid_props) {
    valid_props.min_size = valid_props.min_size || 0.125;
    valid_props.max_size = valid_props.max_size || this.MAX_FILESIZE_COMMON;
    valid_props.types = valid_props.types || ['image/*, application/pdf'];
    valid_props.accepted_types = valid_props.accepted_types || 'Images, PDF';
    let file_size = file.size;
    let file_type = file.type;
    if (file_size == 0 || file_size < valid_props.min_size) {
      return {
        status: false,
        message: 'Invalid File Size'
      };
    }
    if (file_size > valid_props.max_size) {
      return {
        status: false,
        message: 'Uploaded File Size is more than allowed limit of ' + valid_props.max_size / 1024 + 'KB'
      };
    }
    let wildCardFileTypes = valid_props.types.filter(type_txt => type_txt.includes('*'));
    if (wildCardFileTypes.length > 0) {
      let nonWildCardFileTypes = valid_props.types.filter(type_txt => !type_txt.includes('*'));
      if (!nonWildCardFileTypes.includes(file_type)) {
        let fileTypeNotAccepted = true;
        for (let testFileType of wildCardFileTypes) {
          let checkTypeStr = testFileType.substring(0, testFileType.indexOf('/'));
          // console.log({ checkTypeStr });
          let fTypeRegex = new RegExp(`^${checkTypeStr}\/[\\-\\.\\w]+(?:\\+[\\-\\.\\w]+)?`); // eg: /image\//
          // console.log({ fTypeRegex });
          let fileTypeAccepted = fTypeRegex.test(file_type);
          if (fileTypeAccepted) {
            fileTypeNotAccepted = false;
            break;
          }
        }
        if (fileTypeNotAccepted) {
          return {
            status: false,
            message: 'Uploaded File Type is not accepted. Accepted Types: ' + valid_props.accepted_types
          };
        }
      }
    } else {
      if (!valid_props.types.includes(file_type)) {
        return {
          status: false,
          message: 'Uploaded File Type is not accepted. Accepted Types: ' + valid_props.accepted_types
        };
      }
    }
    return {
      status: true
    };
  }
  // to check if the text contains only alpabets (a-z) or (A-Z)
  check_only_alphabet(id) {
    var text = jquery__WEBPACK_IMPORTED_MODULE_1__(id).val();
    var regapha = /^[A-Za-z]+$/;
    return regapha.test(String(text)) || text == '';
  }
  // only allow ALphapets
  keyPressAlphaNumeric(event) {
    var inp = String.fromCharCode(event.keyCode);
    if (/^[a-zA-Z\s]$/.test(inp)) {
      return true;
    } else {
      event.preventDefault();
      return false;
    }
  }
  // Only Integer Numbers
  keyPressNumbers(event) {
    var charCode = event.which ? event.which : event.keyCode;
    // Only Numbers 0-9
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
      return false;
    } else {
      return true;
    }
  }
  // Only Integer Numbers and Dot
  keyPressNumbersAndDot(event) {
    // var charCode = event.which ? event.which : event.keyCode;
    var inp = String.fromCharCode(event.keyCode);
    if (/^[\.0-9]$/.test(inp)) {
      return true;
    } else {
      event.preventDefault();
      return false;
    }
  }
  postData_with_stringUrl(url, data, stringData, responseType) {
    const httpOptions = {
      url: url,
      method: 'POST',
      headers: new _angular_common_http__WEBPACK_IMPORTED_MODULE_13__.HttpHeaders({
        'Content-Type': 'application/json',
        Authorization: this.get_session_id_login(),
        modname: stringData
      }),
      responseType: responseType
    };
    return this.http.post(url, data, httpOptions);
  }
  refresh_captcha(options) {
    this.hide_refresh_button = true;
    let {
      modname,
      captchaInputSelector,
      // = '#capt',
      captchaImgSelector = "[name='captcha2']",
      onCaptchaLoad = () => {
        this.hide_refresh_button = false;
      },
      onCaptchaLoadErr = err => {
        this.hide_refresh_button = false;
      }
    } = options;
    // console.log(modname, 'Checking ');
    if (captchaInputSelector) jquery__WEBPACK_IMPORTED_MODULE_1__(captchaInputSelector).val('');
    let cpt_key = this.cpt_views[modname]['cptid-keyname'];
    // console.log(
    //   'test cpt id :',
    //   this.cpt_views[modname],
    //   this.cpt_session_keys[modname],
    //   this.localStorage.getItem(cpt_key)
    // );
    // console.log('test', this.api.localStorage.getItem(cpt_key))
    fetch(src_environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.API_URL + 'captcha/captcha_image', {
      // credentials: 'include',  // to use set-cookie header
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        // to reuse the session used to load previous captcha if page already loaded
        // to reuse the session used in verify mobile number section of registration pages
        last_used_cptid: this.localStorage.getItem(cpt_key) || '',
        modname
      })
    }).then(res => {
      this.cpt_session_keys[modname] = res.headers.get('x-cptid') || '';
      // if (environment.production) {
      //   // console.log('test cookie :', this.cookies.get('postulate_sid'));
      //   // this.cpt_session_key = this.cookies.get(cpt_key);
      // }
      // console.log(this.cpt_session_keys);
      this.localStorage.setItem(cpt_key, this.cpt_session_keys[modname]);
      return res.blob();
    }).then(blob => {
      let URLcreator = window.URL || window.webkitURL;
      let captImgTempUrl = URLcreator.createObjectURL(blob);
      let $capt_img = jquery__WEBPACK_IMPORTED_MODULE_1__(captchaImgSelector);
      $capt_img.attr('src', captImgTempUrl);
      $capt_img[0].onload = () => {
        URLcreator.revokeObjectURL(captImgTempUrl);
        onCaptchaLoad();
      };
    }).catch(err => {
      console.log(err);
      onCaptchaLoadErr(err);
    });
  }
  verify_captcha(options) {
    const {
      modname,
      captchaInputSelector,
      captchaInputVal,
      captchaImgSelector,
      onCaptchaVerified = res => {},
      onComplete = () => {}
    } = options;
    let errCallBk = this.common_errorCb;
    let cpt_key = this.cpt_views[modname]['cptid-keyname'];
    let captcha_data = {
      captcha_entered: captchaInputVal,
      cpt_id: this.localStorage.getItem(cpt_key) || '',
      modname
    };
    // console.log(captcha_data);
    this.call_http_post({
      url: src_environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.API_URL + 'captcha/verify_captcha',
      data: captcha_data,
      successCb: result => {
        try {
          let {
            verified = false,
            message,
            session = 'valid'
          } = result.data;
          if (!verified) {
            onComplete();
            if (message) {
              // Show Captcha Input Validation Error Message
              this.alert.warningAlert({
                text: message,
                action: 'error',
                callback: () => {
                  setTimeout(function () {
                    jquery__WEBPACK_IMPORTED_MODULE_1__(captchaInputSelector).focus();
                  }, 500);
                }
              });
            } else {
              let expiredCaptcha = session == 'invalid';
              this.alert.warningAlert({
                text: expiredCaptcha ? 'Captcha Expired' : 'Invalid Captcha',
                action: 'error',
                callback: () => {
                  if (expiredCaptcha) {
                    this.refresh_captcha({
                      modname,
                      captchaInputSelector,
                      captchaImgSelector
                    });
                  }
                  setTimeout(function () {
                    jquery__WEBPACK_IMPORTED_MODULE_1__(captchaInputSelector).focus();
                  }, 500);
                }
              });
            }
            return;
          }
        } catch (error) {
          errCallBk(error);
          onComplete();
        }
        onCaptchaVerified(result);
      },
      afterError: () => {
        onComplete();
      }
    });
  }
  setSession() {
    return this.http.get(`${src_environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.API_URL}set_session/`, {
      withCredentials: true
    });
  }
  getSession() {
    return this.http.get(`${src_environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.API_URL}get_session/`, {
      withCredentials: true
    });
  }
  validateFileSize25Mp(event) {
    const fileInput = event.target;
    const files = fileInput.files;
    if (files && files.length > 0) {
      const file = files[0];
      const maxSizeInBytes = 25 * 1024 * 1024; // 2 MB
      // const maxSizeInBytes = 200 * 1024; // 200 KB
      if (file.size > maxSizeInBytes) {
        this.alert.warningAlert({
          text: 'File Size Must be Less than 25 MB.',
          action: 'warning',
          callback: () => {}
        });
        // Clear the file input to allow the user to select a different file
        fileInput.value = '';
        return false;
      } else {
        return true;
      }
    }
  }
  // to open file in new tab
  view_privew_url(doc) {
    var url = src_environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.API_URL + 'media' + '/' + doc;
    window.open(url, '_blank');
  }
  view_privew_url_src_only(doc) {
    var url = src_environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.API_URL + 'media' + '/' + doc;
    return url;
  }
  view_down_url_src_only(doc) {
    // Generate the full URL for the document
    const url = src_environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.API_URL + 'media' + '/' + doc;
    return url;
  }
  get_privilage_function(onDone = () => {}) {
    var obj = {
      user_id: this.localStorage.getItem('user_id'),
      user_type: this.localStorage.getItem('user_type')
    };
    this.call_http_post({
      url: src_environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.API_URL + 'mastermodule/get_privilage_function',
      data: obj,
      successCb: res => {
        let result = res.data;
        // console.log('privilage _function_res :', { result });
        let {
          dt = [],
          message
        } = result;
        let list_of_page_prv_objs = dt;
        // only allowed / viewable active pages
        console.log(list_of_page_prv_objs, 'list_of_page_prv_objs');
        list_of_page_prv_objs = list_of_page_prv_objs.filter(prv => prv.page_allow == '1' && prv.view_allow == '1');
        this.privilage_array = list_of_page_prv_objs.map(pg_prv => String(pg_prv.page_id));
        console.log(this.privilage_array, 'common privilage_array');
        this.saved_nav_stack = list_of_page_prv_objs;
        onDone();
      }
    });
    //   this.previewMenubar()
  }
  set_brand_logo(id = 'logo_image') {
    var cmp_logo = this.localStorage.getItem('cmp_logo');
    var media_url = this.localStorage.getItem('media_url');
    // Create a URL for the image blob using createObjectURL
    try {
      const imageElement = document.getElementById(id);
      const imageURL = src_environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.API_URL + media_url + '/' + cmp_logo;
      // Set the 'src' attribute of the <img> element to the URL
      imageElement.src = imageURL;
      return src_environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.API_URL + media_url + '/' + cmp_logo;
    } catch {
      return src_environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.API_URL + media_url + '/' + cmp_logo;
    }
    return src_environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.API_URL + media_url + '/' + cmp_logo;
  }
  set_brand_logo2(id = 'logo_image') {
    var cmp_logo = this.localStorage.getItem('cmp_logo');
    var media_url = this.localStorage.getItem('media_url');
    // Create a URL for the image blob using createObjectURL
    try {
      const imageElement = document.getElementById(id);
      const imageURL = src_environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.API_URL + media_url + '/' + cmp_logo;
      // Set the 'src' attribute of the <img> element to the URL
      imageElement.src = imageURL;
      return src_environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.API_URL + media_url + '/' + cmp_logo;
    } catch {
      return src_environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.API_URL + media_url + '/' + cmp_logo;
    }
    return src_environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.API_URL + media_url + '/' + cmp_logo;
  }
  generate_amount_based_PDF(_x9, _x0) {
    var _this9 = this;
    return (0,_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (table_card_1, table_id, table_heading = 'REPORT', table_name = 'REPORT', font_size = 8) {
      if (_this9.alert_exist == false) {
        _this9.alert_exist = true;
        _this9.confirmationAlert({
          text: 'Are You Sure Want To Download The PDF ?',
          confirmCallback: () => {
            _this9.Confirm_generate_amount_based_PDF(table_card_1, table_id, table_heading, table_name, font_size);
            _this9.alert_exist = false;
          },
          cancelCallback: () => {
            _this9.warningAlert({
              text: 'cancelled',
              action: 'error'
            });
            _this9.alert_exist = false;
          }
        });
      }
    }).apply(this, arguments);
  }
  Confirm_generate_amount_based_PDF(table_card_1, table_id, table_heading = 'REPORT', table_name = 'REPORT', font_size = 8) {
    const doc = new jspdf__WEBPACK_IMPORTED_MODULE_8__["default"]();
    const logoURL = this.set_brand_logo(); // Replace with the correct path to your company logo image
    doc.addImage(logoURL, 'JPEG', 10, 10, 40, 15);
    doc.setTextColor(100, 107, 111);
    const leftFooterContent = '+91 ' + this.localStorage.getItem('cmp_contact');
    const rightFooterContent = this.localStorage.getItem('cmp_website');
    const CurentDate = new Date().toISOString().substring(0, 10);
    const CurrentTime = new Date().toLocaleTimeString('en-US', {
      hour12: true
    });
    const user_mobile = this.localStorage.getItem('user_name');
    const customFooter = data => {
      // Left footer
      doc.setFontSize(10);
      doc.text(leftFooterContent, 10, doc.internal.pageSize.height - 10);
      // Right footer
      doc.text(rightFooterContent, doc.internal.pageSize.width - 50, doc.internal.pageSize.height - 10);
    };
    // Create an HTML structure for the card content
    // const cardContent = document.querySelector('#card');
    const cardData = document.getElementById(table_card_1);
    const tableData = [document.getElementById(table_id)];
    const cardTableParams = {
      theme: 'plain',
      startY: 38,
      body: cardData,
      styles: {
        fontSize: 8,
        halign: 'left',
        fontStyle: 'bold',
        cellWidth: 60,
        cellSpace: 3
      }
    };
    // to set table heading
    doc.setFontSize(16);
    doc.setTextColor(0);
    // (doc as any).setFont('bold');
    const captionText = table_heading;
    const textWidth = doc.getStringUnitWidth(captionText) * doc.internal.getFontSize() / doc.internal.scaleFactor;
    const xOffset = (doc.internal.pageSize.width - textWidth) / 2;
    doc.text(captionText, xOffset, 30);
    const tableParams = {
      // theme: 'plain',
      // startY: 60, // Adjust the Y coordinate to make space for the header
      addPageContent: customFooter,
      // addPageContent1: customHeader,
      fontStyle: 'bold',
      body: tableData,
      styles: {
        fontSize: font_size,
        halign: 'center',
        fontStyle: 'bold',
        cellWidth: 'warp' // Set a fixed column width
      },
      headStyles: {
        // Customize styles for the table headings
        fillColor: [108, 11, 11],
        textColor: [255, 255, 255],
        fontSize: font_size,
        halign: 'center',
        cellWidth: 'warp',
        fontStyle: 'bold'
      },
      tableWidth: 190,
      margin: {
        top: 20,
        left: 10
      },
      // Your table data here
      didParseCell: data => {
        console.log(data);
        if (data.section === 'body') {
          const cellText = data.cell.text?.toString().trim();
          console.log('Cell Value:', cellText);
          if (cellText.toLowerCase().includes('total')) {
            for (const key in data.row.cells) {
              if (data.row.cells.hasOwnProperty(key)) {
                const cell = data.row.cells[key];
                cell.styles.fontStyle = 'bold';
                cell.styles.textColor = 0;
              }
            }
          }
          // ✅ If cell is a valid number, align it right
          else if (/^\d+(\.\d+)?\s*\w*$/.test(cellText.replace(/,/g, '').trim())) {
            data.cell.text = [cellText]; // Keep original text format
            data.cell.styles.halign = 'right'; // Align right for numbers
          }
          if (data.section == 'foot') {
            data.cell.styles.halign = 'right';
          }
        }
      }
    };
    // Add your table content for multiple pages
    // const tableData = [document.getElementById('curr_table')];
    // Function to add the table to the PDF
    const addTableToPDF = () => {
      doc.autoTable({
        html: '#' + table_id,
        ...tableParams
      });
    };
    const addCardToPDF = (cardTable, params) => {
      if (cardTable) {
        doc.autoTable({
          html: cardTable,
          ...params
        });
      }
    };
    addCardToPDF(cardData, cardTableParams);
    // Loop to add the table content
    for (let i = 0; i < tableData.length; i++) {
      addTableToPDF();
      if (i === tableData.length - 1) {
        // Define your middle footer content
        const middleFooterContent = ' This is computer generated Report. No Signature Required.' + ' Printed on ' + (CurentDate.split('-')[2] + '-' + CurentDate.split('-')[1] + '-' + CurentDate.split('-')[0]) + ' at ' + CurrentTime + ' by ' + user_mobile + '';
        const middleFooterContent1 = '                            * End of Report *';
        doc.setFontSize(9);
        doc.text(middleFooterContent, 65, doc.autoTableEndPosY() + 10);
        doc.text(middleFooterContent1, 65, doc.autoTableEndPosY() + 17);
      }
    }
    // Adding Page Numbers
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.text('' + i, doc.internal.pageSize.width / 2, doc.internal.pageSize.height - 10, {
        align: 'center'
      });
    }
    // Save or display the PDF
    doc.save(table_name + '.pdf');
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_common_http__WEBPACK_IMPORTED_MODULE_13__.HttpClient
    }, {
      type: _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.LoadingController
    }, {
      type: _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.AlertController
    }, {
      type: _ionic_storage__WEBPACK_IMPORTED_MODULE_3__.Storage
    }, {
      type: _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.Platform
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_15__.Router
    }, {
      type: ngx_cookie_service__WEBPACK_IMPORTED_MODULE_16__.CookieService
    }, {
      type: _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.ToastController
    }, {
      type: src_app_randomizer_service_aes_randomizer_service__WEBPACK_IMPORTED_MODULE_10__.AesRandomizerService
    }];
  }
};
ServiceService = (0,tslib__WEBPACK_IMPORTED_MODULE_17__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_18__.Injectable)({
  providedIn: 'root'
})], ServiceService);


/***/ }),

/***/ 22302:
/*!**************************************************************!*\
  !*** ./src/app/randomizer_service/aes-randomizer.service.ts ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AesRandomizerService: () => (/* binding */ AesRandomizerService)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var crypto_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! crypto-js */ 75720);
/* harmony import */ var crypto_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(crypto_js__WEBPACK_IMPORTED_MODULE_0__);



let AesRandomizerService = class AesRandomizerService {
  // below values changes with change in AES key
  static {
    this.pnkyStr = 'GLf6tGMRzNU2USHm2rN+kA==';
  } // === app_pin_key in common_service
  static {
    this.emptyStr = '0lxuzHimTwnaTNEkRI4BpA==';
  } // === ''
  constructor() {
    this._CytU = crypto_js__WEBPACK_IMPORTED_MODULE_0__.enc.Utf8;
    this._CytUPs = crypto_js__WEBPACK_IMPORTED_MODULE_0__.enc.Utf8.parse;
    this._CytHPs = crypto_js__WEBPACK_IMPORTED_MODULE_0__.enc.Hex.parse;
    this._CytMode = crypto_js__WEBPACK_IMPORTED_MODULE_0__.mode.CBC;
    this._CytPad = crypto_js__WEBPACK_IMPORTED_MODULE_0__.pad.Pkcs7;
    this._CytE = crypto_js__WEBPACK_IMPORTED_MODULE_0__.AES.encrypt;
    this._CytD = crypto_js__WEBPACK_IMPORTED_MODULE_0__.AES.decrypt;
    this.keySize = 32;
    this.ky = this._CytHPs("96610bdb48187491ee9d03bff87c949fe547f5f64ef86953c7e1f2fb422a4db4" || 0);
    this.iv = this._CytHPs("32128a9dde07ba17f192cfc445224bb4" || 0);
  }
  applyRandomizer(normalStr) {
    var randomizedStr = this._CytE(this._CytUPs(normalStr), this.ky, {
      keySize: this.keySize,
      iv: this.iv,
      mode: this._CytMode,
      padding: this._CytPad
    });
    return randomizedStr.toString();
  }
  applyRandomizerWithKey(normalStr, hexky) {
    var randomizedStr = this._CytE(this._CytUPs(normalStr), this._CytHPs(hexky), {
      keySize: this.keySize,
      iv: this.iv,
      mode: this._CytMode,
      padding: this._CytPad
    });
    return randomizedStr.toString();
  }
  removeRandomizer(randomizedStr) {
    var normalValue = this._CytD(randomizedStr, this.ky, {
      keySize: this.keySize,
      iv: this.iv,
      mode: this._CytMode,
      padding: this._CytPad
    });
    return normalValue.toString(this._CytU);
  }
  removeRandomizerWithKey(randomizedStr, hexky) {
    var normalValue = this._CytD(randomizedStr, this._CytHPs(hexky), {
      keySize: this.keySize,
      iv: this.iv,
      mode: this._CytMode,
      padding: this._CytPad
    });
    return normalValue.toString(this._CytU);
  }
  static {
    this.ctorParameters = () => [];
  }
};
AesRandomizerService = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.Injectable)({
  providedIn: 'root'
})], AesRandomizerService);


/***/ }),

/***/ 71055:
/*!*****************************************************************!*\
  !*** ./src/app/randomizer_service/hybrid-randomizer.service.ts ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   HybridRandomizerService: () => (/* binding */ HybridRandomizerService)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var crypto_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! crypto-js */ 75720);
/* harmony import */ var crypto_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(crypto_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _rsa_randomizer_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./rsa-randomizer.service */ 47661);
/* harmony import */ var _aes_randomizer_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./aes-randomizer.service */ 22302);





let HybridRandomizerService = class HybridRandomizerService {
  constructor(rdService, ardService) {
    this.rdService = rdService;
    this.ardService = ardService;
  }
  applyRandomizer(normalStr) {
    let cipher = crypto_js__WEBPACK_IMPORTED_MODULE_0__.lib.WordArray.random(32).toString(crypto_js__WEBPACK_IMPORTED_MODULE_0__.enc.Hex);
    // console.log({ cipher });
    let enc_data = this.ardService.applyRandomizerWithKey(normalStr, cipher);
    let _k = this.rdService.applyRandomizer(cipher);
    let dataWrap = {
      enc_data,
      _k
    };
    return this.ardService.applyRandomizer(JSON.stringify(dataWrap));
  }
  removeRandomizer(randomizedStr) {
    const data = JSON.parse(this.ardService.removeRandomizer(randomizedStr));
    const {
      enc_data,
      _k
    } = data;
    let decr_k = this.rdService.removeRandomizer(_k);
    return this.ardService.removeRandomizerWithKey(enc_data, decr_k);
  }
  static {
    this.ctorParameters = () => [{
      type: _rsa_randomizer_service__WEBPACK_IMPORTED_MODULE_1__.RsaRandomizerService
    }, {
      type: _aes_randomizer_service__WEBPACK_IMPORTED_MODULE_2__.AesRandomizerService
    }];
  }
};
HybridRandomizerService = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Injectable)({
  providedIn: 'root'
})], HybridRandomizerService);


/***/ }),

/***/ 47661:
/*!**************************************************************!*\
  !*** ./src/app/randomizer_service/rsa-randomizer.service.ts ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RsaRandomizerService: () => (/* binding */ RsaRandomizerService)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var node_forge__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! node-forge */ 29031);
/* harmony import */ var node_forge__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(node_forge__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var buffer__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! buffer */ 163);




let RsaRandomizerService = class RsaRandomizerService {
  constructor() {
    this.publicKey = ("-----BEGIN PUBLIC KEY-----\\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAz1SS2+yeJJqS3Qw0kIuX\\nMg67JdfqrlwIJ+h5ABJsLpOtrX1xldsmR2ZviYT5vHKsRrLS+uSMPBLz09URcGE5\\nvQ1Hrx7wPwPP9xlxY0dyZB1VORhNEshr97ZiKo0LhACMna+XU5lkJi/H1MwVUKF4\\nCWWLLn604T6eTcw1v59L76vM9FqkPscw9Uw0U4uuD3JMn8ulLnk49ie2pj6g0dBQ\\n7PJFf/D9KgxEDQxHnr2oRNpkXOphpOFFXYq77TyCWVy1jlsazSkN4zqnqkLuY2Ri\\nWVgYSoSlA2tU5y2we761CkW7QTDFWvprIPXQjnwUeniuIK3Y1gAga02xVfsUNF7H\\nGQIDAQAB\\n-----END PUBLIC KEY-----" || 0).replaceAll('\\n', '\n');
    this.privateKey = ("-----BEGIN RSA PRIVATE KEY-----\\nMIIEpAIBAAKCAQEA3Q1/+rTjaS+JNVxCrO1XbAjICj6nBJWAHfGbFs2XK6f3ilxb\\nAbRI3MLcpcW6mzRaG1M88VlzKgPMcNhMWk+6cq6I9UCr/gFi/gm9dAPMXbchdJqf\\nPVoUihYyV8mGLybObApL1QnX2SeVja+uQ6LzI6FbeIyYMUH+0TrVQGZ4sNKUplsW\\nV4SK4HHOopLT+WCBCZZD1+nI+o6TQhQ+myopLrzGOGydoSqsdILYDlilIEOn39ER\\nrG7xMhDUviafo/Vr4ooLeYEPYEage3d5/nkbELhifBdbFemyYJhfMwB9AbCjTGGS\\nlVw2O6KgKxZFX9tQ5ZEJ+p4albzKBty7abcqKwIDAQABAoIBACkV+kSJ3H7PdAwz\\n8rybfJU66Jtm27oxY1etcWsCmWdm186irdOaQ7Ssj0BMiQuR5nGPvhMJ0irr+9K5\\nkS90BC6OnCwhchZLAbA/9TOcBR8iC5jVqGVJ2el0iLTiYwtehh10qHWXV8Qn5Fcq\\nYRR3NAPaWNsGHr+BCbCv47UNlr8efCZfZoTvv+sYfTfGYu6ovqnpTL9NVRbQKDGL\\nHyPQ9yHaY69f6/H0vc43Z25ZUrarSdgZ9bH/zm3L3xYfk1TUet9Cy/t3dk70Hf32\\n0BNf3L0Wzv0h21G0d8fixyRUoJWV6NzSmoBuN/tvqufnXinnJGnYHMJ9dDQbPC0F\\nZ1cCLdECgYEA4CYnl4pa/l7c/d2M22SnTzj+QVK3Yfc//XooBbuBZD1BYvlPm3NO\\nw5xnhQ7i54h+lhFdVxtqzwtDcI3o17B5lOLsC02gWnh8Wwn7Qv9vQjJvsl3MFG8p\\nfv1RPzZVEYXXFnC+8VVwNobfKQo6hR1d8oFjyXgsG0n+MEgW657mwJMCgYEA/Ha2\\nEnSCfjfjtEl0oNDWQN6njE/QT5kATJD6uucuTuX5nxskQJ8J4JXsALlgJ89AvWrs\\nPaANpRIYS8ngu3AX9JhOzlYMV1++D9mVTrhBuioZcQyvg7EoiWEUlH/Q/7UhRQI7\\nhFSbmkncXM3LzFajUUxlb94ilTxUkTUKXAEsJwkCgYBe0WUQIrPJRMHBFhY+vH5V\\n8esEIQR4CYplJGaHvkDG8W6WepYlUQqxjpjv3VM41DGQM7pDXdK50K7vjug/TWSx\\nCakGQwkhHDSmojtKpRkgbIt5bVomDrwD/w5+afJkXjSVRo5PMnAscLM3/h6xLrIO\\nIpPeptoplQxUyjn/5BECxwKBgQCfba/o056calrnPQPjkj3a1UBlQPnBalNgBqXv\\nZZI+zMfoC9HG5SftpX9VrbrlKOIvO9hXyj0Touuo4KGEfHMESTJq5rgAbTuu8q5w\\n+ba4A2HxnBsyRKvepWnDpTusXwvVcmV3WZ6xvjbkfClYrtWPv3jHPjYEnAajdCVI\\nmIzzUQKBgQC6yq2pXHeBMqQd/FCyWPb3YpiIeCSgx4rcFwciocZgtdDKFHHG8qiI\\nvY9T/nDiMoc/Zi/gs/0r7HwRhKmF7Co6U9j/1WeDVRd1q3Xgy7ZWIQxuQgBnOeIq\\n8kskbC9aq9vPGTmHTwD9Qi4te83HsV0KwigrelQCtFFGuaEG2hoFPA==\\n-----END RSA PRIVATE KEY-----" || 0).replaceAll('\\n', '\n');
  }
  applyRandomizer(normalStr) {
    const rsa_cipher = node_forge__WEBPACK_IMPORTED_MODULE_0__.pki.publicKeyFromPem(this.publicKey);
    let encrypt = rsa_cipher.encrypt(normalStr, 'RSA-OAEP', {
      md: node_forge__WEBPACK_IMPORTED_MODULE_0__.md.sha256.create(),
      mgf1: {
        md: node_forge__WEBPACK_IMPORTED_MODULE_0__.md.sha256.create()
      }
    });
    // return window.btoa(encrypt);
    return buffer__WEBPACK_IMPORTED_MODULE_1__.Buffer.from(encrypt, 'binary').toString('base64');
  }
  removeRandomizer(randomizedStr) {
    const rsa_cipher = node_forge__WEBPACK_IMPORTED_MODULE_0__.pki.privateKeyFromPem(this.privateKey);
    // let encrypt = window.atob(randomizedStr)
    let encryptBuff = buffer__WEBPACK_IMPORTED_MODULE_1__.Buffer.from(randomizedStr, 'base64').toString('binary');
    let decrypted = rsa_cipher.decrypt(encryptBuff, 'RSA-OAEP', {
      md: node_forge__WEBPACK_IMPORTED_MODULE_0__.md.sha256.create(),
      mgf1: {
        md: node_forge__WEBPACK_IMPORTED_MODULE_0__.md.sha256.create()
      }
    });
    return decrypted;
  }
  static {
    this.ctorParameters = () => [];
  }
};
RsaRandomizerService = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Injectable)({
  providedIn: 'root'
})], RsaRandomizerService);


/***/ }),

/***/ 65788:
/*!************************************!*\
  !*** ./src/app/req-interceptor.ts ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ReqInterceptor: () => (/* binding */ ReqInterceptor)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ 46443);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs/operators */ 98764);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs/operators */ 70271);
/* harmony import */ var _randomizer_service_hybrid_randomizer_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./randomizer_service/hybrid-randomizer.service */ 71055);





let ReqInterceptor = class ReqInterceptor {
  constructor(hrdService) {
    this.hrdService = hrdService;
    this.excludeURLlist = [
      // environment.API_URL + 'mastermodule/commonFileuploaddata',
      // environment.API_URL + 'mastermodule/setDevicePin',
    ];
  }
  // passing payload to API
  handleReq(req, next, excludeFound = false) {
    // form data encrypt keys, values, files, images - test on decrypt, if fails add to exclusion url
    // get request test
    // console.log(
    //   'URL:',
    //   req.url,
    //   'Method:',
    //   req.method,
    //   'Body:',
    //   req.body,
    //   'Headers:',
    //   req.headers.get('Content-Type'),
    //   'IsFormData:',
    //   req.body instanceof FormData,
    //   'BodyLength:',
    //   req.body.length
    //   // 'EncryptedBody:',
    //   // this.ardService.applyRandomizer('{}'),
    //   // 'DecryptedBody:',
    //   // this.ardService.removeRandomizer("ZMc9UqN0RvNtJf2w9ECXwg==")
    // );
    console.log('URL:', req.url, 'Method:', req.method, 'Body:', req.body, 'Headers:', req.headers.get('Content-Type'), 'IsFormData:', req.body instanceof FormData, 'BodyLength:',
    // req.body.length,
    req.body ? Object.keys(req.body).length : 0
    // 'EncryptedBody:',
    // this.ardService.applyRandomizer(''),
    // 'DecryptedBody:',
    // this.ardService.removeRandomizer("xxx")
    );
    if (!excludeFound) {
      const contentType = req.headers.get('Content-type');
      if (req.method == 'GET') {
        // TODO: to be encrypted
        // if (req.url.indexOf('?') > 0) {
        //   let encriptURL =
        //     req.url.substr(0, req.url.indexOf('?') + 1) +
        //     this.ardService.applyRandomizer(
        //       req.url.substr(req.url.indexOf('?') + 1, req.url.length)
        //     );
        //   const cloneReq = req.clone({
        //     url: encriptURL,
        //   });
        //   console.log({ cloneReq });
        //   return next.handle(cloneReq);
        // }
      } else if (req.method == 'POST' || req.method === 'PUT' || req.method === 'DELETE') {
        if (contentType == 'application/json') {
          const cloneReq = req.clone({
            body: {
              data: encodeURIComponent(this.hrdService.applyRandomizer(JSON.stringify(req.body)))
            }
          });
          return next.handle(cloneReq);
        }
        // let data = req.body as FormData;
        // TODO: to be encrypted
        // console.log({ data });
      }
    }
    return next.handle(req);
  }
  handleResponse(response, excludeFound = false) {
    if (!excludeFound) {
      const contentType = response.headers.get('Content-type');
      // console.log({ contentType, headers: response.headers });
      // only for success response
      if (String(response.status).startsWith('2')) {
        // if(response.method)
        if (contentType == 'application/json') {
          return response.clone({
            body: {
              data: JSON.parse(this.hrdService.removeRandomizer(decodeURIComponent(response.body.data)))
            }
          });
        }
      }
    }
    return response;
  }
  intercept(req, next) {
    let excludeFoundList = this.excludeURLlist.filter(url_el => {
      return req.url.includes(url_el);
    });
    let excludeFound = excludeFoundList && excludeFoundList.length > 0;
    return this.handleReq(req, next, excludeFound).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_1__.tap)(evt => {
      // default value of evt for a request (not a response)
      // => evt: { type: 0; }
      if (evt instanceof _angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpResponse) {
        // any process not affecting response comes here
        // console.log({ evt });
        // console.log('---> status:', evt.status);
        // console.log('---> filter:', req.params.get('filter'));
      }
    })).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.map)(response => {
      if (response instanceof _angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpResponse) {
        // any process affecting response comes here
        return this.handleResponse(response, excludeFound);
      }
      return response;
    }));
  }
  static {
    this.ctorParameters = () => [{
      type: _randomizer_service_hybrid_randomizer_service__WEBPACK_IMPORTED_MODULE_0__.HybridRandomizerService
    }];
  }
};
ReqInterceptor = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.Injectable)()], ReqInterceptor);


/***/ }),

/***/ 45312:
/*!*****************************************!*\
  !*** ./src/environments/environment.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   environment: () => (/* binding */ environment)
/* harmony export */ });
// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.
const environment = {
  production: true,
  API_URL: 'https://api.postulateinfotech.in/',
  events_course_ctg: '12',
  internship_course_ctg: '14',
  Domain_URL: 'https://postulateinfotech.in/',
  PINCODE_URL: 'https://api.postalpincode.in/pincode/',
  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  firebaseConfig: {
    apiKey: "AIzaSyDrlT2vH8z1dBKI_AEOeAJu39_YafjqQ8k" || 0,
    authDomain: 'postulate-erp.firebaseapp.com',
    projectId: 'postulate-erp',
    storageBucket: 'postulate-erp.appspot.com',
    messagingSenderId: "116321280722" || 0,
    appId: '1:116321280722:web:6fc0da3c41d1c7f7dd430b',
    measurementId: 'G-NKBRRYS2LX'
  },
  firebase_vapidKey: 'BJfkgAhovUbjnTwDwKUH2NzTQdHhZc0BElPrctFdBwrar0NFvAkbuMVfJRGbgSkJpWSva0bZGVCg3StTRYx2uaU'
};
/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.

/***/ }),

/***/ 84429:
/*!*********************!*\
  !*** ./src/main.ts ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_platform_browser_dynamic__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/platform-browser-dynamic */ 52476);
/* harmony import */ var _app_app_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./app/app.module */ 50635);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./environments/environment */ 45312);
/* harmony import */ var _ionic_pwa_elements_loader__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic/pwa-elements/loader */ 90466);





if (_environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.production) {
  (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.enableProdMode)();
}
(0,_angular_platform_browser_dynamic__WEBPACK_IMPORTED_MODULE_4__.platformBrowserDynamic)().bootstrapModule(_app_app_module__WEBPACK_IMPORTED_MODULE_0__.AppModule).then(ref => {
  // Ensure Angular destroys itself on hot reloads.
  if (window['ngRef']) {
    window['ngRef'].destroy();
  }
  window['ngRef'] = ref;
  // Otherwise, log the boot error
}).catch(err => console.log(err));
(0,_ionic_pwa_elements_loader__WEBPACK_IMPORTED_MODULE_2__.defineCustomElements)(window);

/***/ }),

/***/ 88996:
/*!******************************************************************************************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/ lazy ^\.\/.*\.entry\.js$ include: \.entry\.js$ exclude: \.system\.entry\.js$ namespace object ***!
  \******************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

var map = {
	"./ion-accordion_2.entry.js": [
		37518,
		"common",
		"node_modules_ionic_core_dist_esm_ion-accordion_2_entry_js"
	],
	"./ion-action-sheet.entry.js": [
		41981,
		"common",
		"node_modules_ionic_core_dist_esm_ion-action-sheet_entry_js"
	],
	"./ion-alert.entry.js": [
		71603,
		"common",
		"node_modules_ionic_core_dist_esm_ion-alert_entry_js"
	],
	"./ion-app_8.entry.js": [
		82273,
		"common",
		"node_modules_ionic_core_dist_esm_ion-app_8_entry_js"
	],
	"./ion-avatar_3.entry.js": [
		19642,
		"node_modules_ionic_core_dist_esm_ion-avatar_3_entry_js"
	],
	"./ion-back-button.entry.js": [
		32095,
		"common",
		"node_modules_ionic_core_dist_esm_ion-back-button_entry_js"
	],
	"./ion-backdrop.entry.js": [
		72335,
		"node_modules_ionic_core_dist_esm_ion-backdrop_entry_js"
	],
	"./ion-breadcrumb_2.entry.js": [
		78221,
		"common",
		"node_modules_ionic_core_dist_esm_ion-breadcrumb_2_entry_js"
	],
	"./ion-button_2.entry.js": [
		47184,
		"node_modules_ionic_core_dist_esm_ion-button_2_entry_js"
	],
	"./ion-card_5.entry.js": [
		38759,
		"node_modules_ionic_core_dist_esm_ion-card_5_entry_js"
	],
	"./ion-checkbox.entry.js": [
		24248,
		"node_modules_ionic_core_dist_esm_ion-checkbox_entry_js"
	],
	"./ion-chip.entry.js": [
		69863,
		"node_modules_ionic_core_dist_esm_ion-chip_entry_js"
	],
	"./ion-col_3.entry.js": [
		51769,
		"node_modules_ionic_core_dist_esm_ion-col_3_entry_js"
	],
	"./ion-datetime-button.entry.js": [
		2569,
		"default-node_modules_ionic_core_dist_esm_data-caf38df0_js-node_modules_ionic_core_dist_esm_th-d3ab8e",
		"node_modules_ionic_core_dist_esm_ion-datetime-button_entry_js"
	],
	"./ion-datetime_3.entry.js": [
		76534,
		"default-node_modules_ionic_core_dist_esm_data-caf38df0_js-node_modules_ionic_core_dist_esm_th-d3ab8e",
		"common",
		"node_modules_ionic_core_dist_esm_ion-datetime_3_entry_js"
	],
	"./ion-fab_3.entry.js": [
		25458,
		"common",
		"node_modules_ionic_core_dist_esm_ion-fab_3_entry_js"
	],
	"./ion-img.entry.js": [
		70654,
		"node_modules_ionic_core_dist_esm_ion-img_entry_js"
	],
	"./ion-infinite-scroll_2.entry.js": [
		36034,
		"common",
		"node_modules_ionic_core_dist_esm_ion-infinite-scroll_2_entry_js"
	],
	"./ion-input.entry.js": [
		20761,
		"common",
		"node_modules_ionic_core_dist_esm_ion-input_entry_js"
	],
	"./ion-item-option_3.entry.js": [
		6492,
		"common",
		"node_modules_ionic_core_dist_esm_ion-item-option_3_entry_js"
	],
	"./ion-item_8.entry.js": [
		29557,
		"common",
		"node_modules_ionic_core_dist_esm_ion-item_8_entry_js"
	],
	"./ion-loading.entry.js": [
		68353,
		"node_modules_ionic_core_dist_esm_ion-loading_entry_js"
	],
	"./ion-menu_3.entry.js": [
		51024,
		"common",
		"node_modules_ionic_core_dist_esm_ion-menu_3_entry_js"
	],
	"./ion-modal.entry.js": [
		29160,
		"common",
		"node_modules_ionic_core_dist_esm_ion-modal_entry_js"
	],
	"./ion-nav_2.entry.js": [
		60393,
		"common",
		"node_modules_ionic_core_dist_esm_ion-nav_2_entry_js"
	],
	"./ion-picker-column-internal.entry.js": [
		23970,
		"common",
		"node_modules_ionic_core_dist_esm_ion-picker-column-internal_entry_js"
	],
	"./ion-picker-internal.entry.js": [
		20437,
		"node_modules_ionic_core_dist_esm_ion-picker-internal_entry_js"
	],
	"./ion-popover.entry.js": [
		16772,
		"common",
		"node_modules_ionic_core_dist_esm_ion-popover_entry_js"
	],
	"./ion-progress-bar.entry.js": [
		34810,
		"node_modules_ionic_core_dist_esm_ion-progress-bar_entry_js"
	],
	"./ion-radio_2.entry.js": [
		14639,
		"node_modules_ionic_core_dist_esm_ion-radio_2_entry_js"
	],
	"./ion-range.entry.js": [
		90628,
		"common",
		"node_modules_ionic_core_dist_esm_ion-range_entry_js"
	],
	"./ion-refresher_2.entry.js": [
		10852,
		"common",
		"node_modules_ionic_core_dist_esm_ion-refresher_2_entry_js"
	],
	"./ion-reorder_2.entry.js": [
		61479,
		"common",
		"node_modules_ionic_core_dist_esm_ion-reorder_2_entry_js"
	],
	"./ion-ripple-effect.entry.js": [
		24065,
		"node_modules_ionic_core_dist_esm_ion-ripple-effect_entry_js"
	],
	"./ion-route_4.entry.js": [
		57971,
		"node_modules_ionic_core_dist_esm_ion-route_4_entry_js"
	],
	"./ion-searchbar.entry.js": [
		93184,
		"common",
		"node_modules_ionic_core_dist_esm_ion-searchbar_entry_js"
	],
	"./ion-segment_2.entry.js": [
		469,
		"common",
		"node_modules_ionic_core_dist_esm_ion-segment_2_entry_js"
	],
	"./ion-select_3.entry.js": [
		78471,
		"node_modules_ionic_core_dist_esm_ion-select_3_entry_js"
	],
	"./ion-slide_2.entry.js": [
		29073,
		"node_modules_ionic_core_dist_esm_ion-slide_2_entry_js"
	],
	"./ion-spinner.entry.js": [
		40388,
		"common",
		"node_modules_ionic_core_dist_esm_ion-spinner_entry_js"
	],
	"./ion-split-pane.entry.js": [
		42392,
		"node_modules_ionic_core_dist_esm_ion-split-pane_entry_js"
	],
	"./ion-tab-bar_2.entry.js": [
		36059,
		"common",
		"node_modules_ionic_core_dist_esm_ion-tab-bar_2_entry_js"
	],
	"./ion-tab_2.entry.js": [
		5427,
		"common",
		"node_modules_ionic_core_dist_esm_ion-tab_2_entry_js"
	],
	"./ion-text.entry.js": [
		50198,
		"node_modules_ionic_core_dist_esm_ion-text_entry_js"
	],
	"./ion-textarea.entry.js": [
		1735,
		"node_modules_ionic_core_dist_esm_ion-textarea_entry_js"
	],
	"./ion-toast.entry.js": [
		7510,
		"node_modules_ionic_core_dist_esm_ion-toast_entry_js"
	],
	"./ion-toggle.entry.js": [
		45297,
		"common",
		"node_modules_ionic_core_dist_esm_ion-toggle_entry_js"
	],
	"./ion-virtual-scroll.entry.js": [
		41018,
		"node_modules_ionic_core_dist_esm_ion-virtual-scroll_entry_js"
	]
};
function webpackAsyncContext(req) {
	if(!__webpack_require__.o(map, req)) {
		return Promise.resolve().then(() => {
			var e = new Error("Cannot find module '" + req + "'");
			e.code = 'MODULE_NOT_FOUND';
			throw e;
		});
	}

	var ids = map[req], id = ids[0];
	return Promise.all(ids.slice(1).map(__webpack_require__.e)).then(() => {
		return __webpack_require__(id);
	});
}
webpackAsyncContext.keys = () => (Object.keys(map));
webpackAsyncContext.id = 88996;
module.exports = webpackAsyncContext;

/***/ }),

/***/ 95235:
/*!**************************************************************************************************************************************************!*\
  !*** ./node_modules/@ionic/pwa-elements/dist/esm/ lazy ^\.\/.*\.entry\.js$ include: \.entry\.js$ exclude: \.system\.entry\.js$ namespace object ***!
  \**************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

var map = {
	"./pwa-action-sheet.entry.js": [
		75222,
		"node_modules_ionic_pwa-elements_dist_esm_pwa-action-sheet_entry_js"
	],
	"./pwa-camera-modal-instance.entry.js": [
		89253,
		"node_modules_ionic_pwa-elements_dist_esm_pwa-camera-modal-instance_entry_js"
	],
	"./pwa-camera-modal.entry.js": [
		69577,
		"node_modules_ionic_pwa-elements_dist_esm_pwa-camera-modal_entry_js"
	],
	"./pwa-camera.entry.js": [
		52217,
		"node_modules_ionic_pwa-elements_dist_esm_pwa-camera_entry_js"
	],
	"./pwa-toast.entry.js": [
		70071,
		"node_modules_ionic_pwa-elements_dist_esm_pwa-toast_entry_js"
	]
};
function webpackAsyncContext(req) {
	if(!__webpack_require__.o(map, req)) {
		return Promise.resolve().then(() => {
			var e = new Error("Cannot find module '" + req + "'");
			e.code = 'MODULE_NOT_FOUND';
			throw e;
		});
	}

	var ids = map[req], id = ids[0];
	return __webpack_require__.e(ids[1]).then(() => {
		return __webpack_require__(id);
	});
}
webpackAsyncContext.keys = () => (Object.keys(map));
webpackAsyncContext.id = 95235;
module.exports = webpackAsyncContext;

/***/ }),

/***/ 37282:
/*!***********************************************!*\
  !*** ./src/app/app.component.scss?ngResource ***!
  \***********************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, ``, "",{"version":3,"sources":[],"names":[],"mappings":"","sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 61584:
/*!***********************************************!*\
  !*** ./src/app/app.component.html?ngResource ***!
  \***********************************************/
/***/ ((module) => {

"use strict";
module.exports = "<ion-app>\r\n  \r\n  <ion-router-outlet></ion-router-outlet>\r\n</ion-app>\r\n";

/***/ }),

/***/ 50477:
/*!************************!*\
  !*** crypto (ignored) ***!
  \************************/
/***/ (() => {

/* (ignored) */

/***/ }),

/***/ 27929:
/*!************************!*\
  !*** crypto (ignored) ***!
  \************************/
/***/ (() => {

/* (ignored) */

/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, ["vendor"], () => (__webpack_exec__(84429)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=main.js.map