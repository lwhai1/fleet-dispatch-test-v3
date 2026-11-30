// 调度系统 · 独立 Firebase 配置与初始化数据
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyCDoyuMK5fAjlrsFq1OcNaXsSPMmlr70SE",
  authDomain: "fleet-dispatch-test-v3.firebaseapp.com",
  databaseURL: "https://fleet-dispatch-test-v3-default-rtdb.firebaseio.com/",
  projectId: "fleet-dispatch-test-v3",
  storageBucket: "fleet-dispatch-test-v3.firebasestorage.app",
  messagingSenderId: "520618259514",
  appId: "1:520618259514:web:6e61aecab0d43b9abeb103"
};

// 已清空 50 个预设地址，调度员可在站点处手动添加并“加入常用目的地清单”
const PRESET_DESTINATIONS_50 = [];

window.FIREBASE_CONFIG = FIREBASE_CONFIG;
window.PRESET_DESTINATIONS_50 = PRESET_DESTINATIONS_50;

window.FleetTestSync = {
  FIREBASE_CONFIG,
  PRESET_DESTINATIONS_50,
  DB_ROOT_PATH: "dispatchTestSystemV3",
  STORAGE_PREFIX: "fleet_test_v3_",
  DEFAULT_STATE: {
    vehicles: ["1号车", "2号车", "3号车", "4号车", "5号车", "6号车"],
    admins: [
      { id: "adm-1", name: "系统管理员", email: "lwhai1@gmail.com", active: true }
    ],
    drivers: [
      { id: "d1", name: "陈师傅", email: "driver1@test-dispatch.local", active: true, passwordSet: false },
      { id: "d2", name: "李师傅", email: "driver2@test-dispatch.local", active: true, passwordSet: false },
      { id: "d3", name: "王师傅", email: "driver3@test-dispatch.local", active: true, passwordSet: false }
    ],
    members: [],
    savedDestinations: [],
    regularRoutes: [
      {
        id: "reg-1",
        lineName: "晨间接人线路",
        tripType: "pickup",
        vehicleNo: "1号车",
        assignedDriverId: "d1",
        dispatchDate: "",
        departureTime: "07:30",
        autoSendEnabled: true,
        autoSendTime: "17:00",
        destinationName: "",
        destinationAddress: "",
        stops: []
      },
      {
        id: "reg-2",
        lineName: "午间送人线路",
        tripType: "dropoff",
        vehicleNo: "2号车",
        assignedDriverId: "d2",
        dispatchDate: "",
        departureTime: "13:00",
        autoSendEnabled: true,
        autoSendTime: "12:00",
        destinationName: "",
        destinationAddress: "",
        stops: []
      }
    ],
    orders: [],
    autoPushLog: {},
    notificationSeq: 0,
    updatedAt: new Date().toISOString()
  }
};
