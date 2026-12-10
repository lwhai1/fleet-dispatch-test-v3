# fleet-dispatch-test-v3（司机端手机号登录版）

部署文件清单：
- `dispatcher.html`：调度员端（独立 Firebase App 实例 `fleet_dispatcher_app`，人员管理中司机名单支持手机号录入与编辑，防司机越权登录）
- `driver.html`：司机端（独立 Firebase App 实例 `fleet_driver_app`，支持司机手机号 + 密码登录及首次登录自设密码，底层自动映射 `${digits}@driver.local`）
- `firebase-config.js`：Firebase 项目配置与默认初始化数据
- `README.md`：部署说明
