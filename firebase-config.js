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

// 50 个常用目的地点预设（支持搜索与下拉选择，选中后自动填充详细地址）
const PRESET_DESTINATIONS_50 = [
  { name: "01. 休斯敦阳光日间照护中心（西线总点）", address: "6501 Westline Dr, Houston, TX 77036" },
  { name: "02. 王朝", address: "9600 Bellaire Blvd, Houston, TX 77036" },
  { name: "03. 晚晴长者公寓", address: "9889 Bellaire Blvd, Houston, TX 77036" },
  { name: "04. 丰建伟综合诊所", address: "9180 Bellaire Blvd, Houston, TX 77036" },
  { name: "05. 百利大道医疗中心", address: "10603 Bellaire Blvd, Houston, TX 77072" },
  { name: "06. 休斯敦中国人活动中心", address: "5905 Sovereign Dr, Houston, TX 77036" },
  { name: "07. 美福药局", address: "9889 Bellaire Blvd, Suite 103, Houston, TX 77036" },
  { name: "08. 美南银行", address: "6901 Corporate Dr, Houston, TX 77036" },
  { name: "09. 金城银行", address: "9315 Bellaire Blvd, Houston, TX 77036" },
  { name: "10. 百佳超市", address: "9280 Bellaire Blvd, Houston, TX 77036" },
  { name: "11. 许旭东医生", address: "9160 Bellaire Blvd, Suite E, Houston, TX 77036" },
  { name: "12. 姚生坤医生", address: "9440 Bellaire Blvd, Suite 208, Houston, TX 77036" },
  { name: "13. 山水眼镜", address: "9356 Bellaire Blvd, Houston, TX 77036" },
  { name: "14. 大通银行", address: "9709 Bellaire Blvd, Houston, TX 77036" },
  { name: "15. 潘先样医生", address: "9896 Bellaire Blvd, Suite H, Houston, TX 77036" },
  { name: "16. 橡树弯长者居所", address: "2400 Augusta Dr, Houston, TX 77057" },
  { name: "17. 春青长者护理社区", address: "12200 Spring Cypress Rd, Tomball, TX 77377" },
  { name: "18. 翠湖长者生活馆", address: "4500 Bissonnet St, Bellaire, TX 77401" },
  { name: "19. 阳光花园康养公寓", address: "11250 Bellaire Blvd, Houston, TX 77072" },
  { name: "20. 明珠长者照护家园", address: "8000 Westheimer Rd, Houston, TX 77063" },
  { name: "21. 惠康眼科与视力中心", address: "9301 Southwest Fwy, Houston, TX 77074" },
  { name: "22. 仁爱牙科与口腔诊所", address: "6918 Corporate Dr, Houston, TX 77036" },
  { name: "23. 康宁肾病与透析中心", address: "7777 Southwest Fwy, Houston, TX 77074" },
  { name: "24. 博爱心脏与血管专科", address: "6624 Fannin St, Houston, TX 77030" },
  { name: "25. 和谐物理治疗与康复所", address: "13333 Katy Fwy, Houston, TX 77079" },
  { name: "26. 佳音听力与言语康复中心", address: "2727 Allen Pkwy, Houston, TX 77019" },
  { name: "27. 平安中医针灸理疗馆", address: "9600 Bellaire Blvd, Houston, TX 77036" },
  { name: "28. 德州健康影像与 MRI 中心", address: "7900 Fannin St, Houston, TX 77054" },
  { name: "29. Quest 医学检验抽血点（百利）", address: "9150 Bellaire Blvd, Houston, TX 77036" },
  { name: "30. CVS 连锁药房（百利/6号公路）", address: "14505 Bellaire Blvd, Houston, TX 77083" },
  { name: "31. Walgreens 连锁药房（西线/蜂巢）", address: "7505 Beechnut St, Houston, TX 77074" },
  { name: "32. 惠康社区药局", address: "9888 Bellaire Blvd, Houston, TX 77036" },
  { name: "33. 赫尔曼公园与日式花园", address: "6000 Fannin St, Houston, TX 77030" },
  { name: "34. 亚瑟·斯托里公园（Arthur Storey Park）", address: "7400 West Sam Houston Pkwy S, Houston, TX 77072" },
  { name: "35. 纪念公园活动中心", address: "6501 Memorial Dr, Houston, TX 77007" },
  { name: "36. 糖城纪念公园", address: "15300 University Blvd, Sugar Land, TX 77479" },
  { name: "37. 大通银行分行（百利大道）", address: "9400 Bellaire Blvd, Houston, TX 77036" },
  { name: "38. 国泰银行分行（百利/8号公路）", address: "9100 Bellaire Blvd, Houston, TX 77036" },
  { name: "39. 华美银行分行（糖城）", address: "13825 Southwest Fwy, Sugar Land, TX 77478" },
  { name: "40. 哈里斯县社安局办事处（西南）", address: "11800 Southwest Fwy, Houston, TX 77031" },
  { name: "41. 德州 DMV 车管服务点（休斯敦）", address: "15425 Katy Fwy, Houston, TX 77094" },
  { name: "42. 百利公共图书馆", address: "5533 Bissonnet St, Bellaire, TX 77401" },
  { name: "43. 糖城分行公共图书馆", address: "4820 Matlage Way, Sugar Land, TX 77478" },
  { name: "44. 惠康亚洲超市（百利）", address: "9100 Bellaire Blvd, Houston, TX 77036" },
  { name: "45. 99 大华超市（百利）", address: "9380 Bellaire Blvd, Houston, TX 77036" },
  { name: "46. 德州 H-E-B 超市（蜂巢）", address: "10110 Beechnut St, Houston, TX 77072" },
  { name: "47. 城市中心（CityCentre）", address: "800 Town and Country Blvd, Houston, TX 77024" },
  { name: "48. 糖城城市广场（Sugar Land Town Square）", address: "15958 City Walk, Sugar Land, TX 77479" },
  { name: "49. 休斯敦自然科学博物馆", address: "5555 Hermann Park Dr, Houston, TX 77030" },
  { name: "50. 休斯敦美术馆（MFAH）", address: "1001 Bissonnet St, Houston, TX 77005" }
];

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
        destinationName: "休斯敦阳光日间照护中心（西线总点）",
        destinationAddress: "6501 Westline Dr, Houston, TX 77036",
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
        destinationName: "晚晴长者公寓",
        destinationAddress: "9889 Bellaire Blvd, Houston, TX 77036",
        stops: []
      }
    ],
    orders: [],
    autoPushLog: {},
    notificationSeq: 0,
    updatedAt: new Date().toISOString()
  }
};
