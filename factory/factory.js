var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Logistics = /** @class */ (function () {
    function Logistics() {
    }
    Logistics.prototype.typeOfDeliver = function () {
        console.log("delivered...");
        var transport = this.deliverTransport();
        transport.deliver();
    };
    return Logistics;
}());
var Ship = /** @class */ (function () {
    function Ship() {
    }
    Ship.prototype.deliver = function () {
        console.log("by ship");
    };
    return Ship;
}());
var Truck = /** @class */ (function () {
    function Truck() {
    }
    Truck.prototype.deliver = function () {
        console.log("by track");
    };
    return Truck;
}());
var shipLogistics = /** @class */ (function (_super) {
    __extends(shipLogistics, _super);
    function shipLogistics() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    shipLogistics.prototype.deliverTransport = function () {
        return new Ship;
    };
    return shipLogistics;
}(Logistics));
var trackLogistics = /** @class */ (function (_super) {
    __extends(trackLogistics, _super);
    function trackLogistics() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    trackLogistics.prototype.deliverTransport = function () {
        return new Truck;
    };
    return trackLogistics;
}(Logistics));
var ship = new shipLogistics;
ship.typeOfDeliver();
var track = new trackLogistics;
track.typeOfDeliver();
