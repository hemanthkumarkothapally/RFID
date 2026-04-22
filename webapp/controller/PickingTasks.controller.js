sap.ui.define([
  "rfidwarehousesuiteui/controller/BaseController",
  "sap/ui/core/mvc/Controller",
  "sap/ui/core/Fragment",
  "sap/ui/model/json/JSONModel",
  "sap/m/MessageToast",
  "sap/m/MessageBox",
  "rfidwarehousesuiteui/model/formatter"
], function (BaseController, Controller, Fragment, JSONModel, MessageToast, MessageBox, formatter) {
  "use strict";

  return BaseController.extend("rfidwarehousesuiteui.controller.PickingTasks", {
    formatter: formatter,
    onInit() {
      this.getRouter().getRoute("PickingTasks").attachPatternMatched(this._onRouterPickingTasksMatched, this)
    },
    _onRouterPickingTasksMatched: function (oEvent) {
      var oDashboardModel = new sap.ui.model.json.JSONModel({
        total: 0,
        pending: 0,
        inProgress: 0,
        posted: 0
    });

    this.getView().setModel(oDashboardModel, "dashboard");

    var oTable = this.byId("idPickingTasks");
    var oBinding = oTable.getBinding("items");

    oBinding.attachDataReceived(this._calculateCounts.bind(this));

    },
    _calculateCounts: function () {

    var oTable = this.byId("idPickingTasks");
    var aItems = oTable.getItems();
    var oDashboard = this.getView().getModel("dashboard");

    var total = aItems.length;
    var pending = 0;
    var inProgress = 0;
    var posted = 0;

    aItems.forEach(function (oItem) {

        var oData = oItem.getBindingContext().getObject();

        if (oData.status === "NOT_STARTED") pending++;
        if (oData.status === "IN_PROGRESS") inProgress++;
        if (oData.status === "POSTED") posted++;

    });

    oDashboard.setData({
        total: total,
        pending: pending,
        inProgress: inProgress,
        posted: posted
    });
},
    onCreatePickingTaskPress: function () {
      if (!this._CreatePickingTaskDialog) {
        this._CreatePickingTaskDialog = this.loadFragments("rfidwarehousesuiteui.fragments.PickingTasks.CreatePickingTask")
      }
      this._CreatePickingTaskDialog.then(function (oDialog) {
        oDialog.open();
      });
    },
    onCreateWavePress: function () {
      if (!this._CreatePickingWaveDialog) {
        this._CreatePickingWaveDialog = this.loadFragments("rfidwarehousesuiteui.fragments.PickingTasks.CreatePickingWave")
      }
      this._CreatePickingWaveDialog.then(function (oDialog) {
        oDialog.open();
      });
    },
    onMonitorPress: function (oEvent) {

      var oView = this.getView();

      // Get row context
      var oContext = oEvent.getSource().getBindingContext();
      if (!this._oMonitorDialog) {
        this._oMonitorDialog = this.loadFragments("rfidwarehousesuiteui.fragments.PickingTasks.MonitorDialog")
      }
      this._oMonitorDialog.then(function (oDialog) {
        oDialog.open();
      });

        let oJsonModel = new sap.ui.model.json.JSONModel(oContext.getObject());

    this.getView().setModel(oJsonModel, "monitor");
    },

    onCloseMonitor: function () {

      this._oMonitorDialog.then(function (oDialog) {
        oDialog.close();
      });
    }
  });
});