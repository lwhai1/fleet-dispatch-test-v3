# fleet-dispatch-test-v3

部署文件清单：
- `dispatcher.html`：调度员端（独立 Firebase App 实例 `fleet_dispatcher_app`，支持局部路径更新与人员/车辆/线路/订单管理）
- `driver.html`：司机端（独立 Firebase App 实例 `fleet_driver_app`，支持与调度员端同时在线、按订单 ID 精确定位回写状态）
- `firebase-config.js`：Firebase 项目配置与默认初始化数据
