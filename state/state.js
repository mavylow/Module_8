var Phone = /** @class */ (function () {
    function Phone(initialCharge) {
        if (initialCharge === void 0) { initialCharge = 0; }
        this.batteryLevel = initialCharge;
        this.isUnlocked = false;
        if (this.batteryLevel <= 0) {
            this.state = new DeadState(this);
        }
        else {
            this.state = new LockedState(this);
        }
    }
    Phone.prototype.unlock = function () {
        this.state.unlock();
    };
    Phone.prototype.lock = function () {
        this.state.lock();
    };
    Phone.prototype.charge = function (amount) {
        this.state.charge(amount);
    };
    Phone.prototype.use = function () {
        this.state.use();
    };
    Phone.prototype.setState = function (state) {
        this.state = state;
        console.log("\u0422\u0435\u043B\u0435\u0444\u043E\u043D \u043F\u0435\u0440\u0435\u0448\u0435\u043B \u0432 \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435: ".concat(state.getStatus()));
    };
    Phone.prototype.getStatus = function () {
        return "\u0411\u0430\u0442\u0430\u0440\u0435\u044F: ".concat(this.batteryLevel, "%, ").concat(this.isUnlocked ? 'Разблокирован' : 'Заблокирован', ", \u0421\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435: ").concat(this.state.getStatus());
    };
    return Phone;
}());
var LockedState = /** @class */ (function () {
    function LockedState(phone) {
        this.phone = phone;
    }
    LockedState.prototype.unlock = function () {
        if (this.phone.batteryLevel > 0) {
            this.phone.isUnlocked = true;
            this.phone.setState(new UnlockedState(this.phone));
        }
    };
    LockedState.prototype.lock = function () {
        console.log("Телефон уже заблокирован");
    };
    LockedState.prototype.charge = function (amount) {
        this.phone.batteryLevel += amount;
        console.log("\u0417\u0430\u0440\u044F\u0434\u043A\u0430 \u0432 \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u043E\u043C \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0438. \u0423\u0440\u043E\u0432\u0435\u043D\u044C: ".concat(this.phone.batteryLevel, "%"));
        if (this.phone.batteryLevel > 0) {
        }
    };
    LockedState.prototype.use = function () {
        console.log("Сначала разблокируйте телефон");
    };
    LockedState.prototype.getStatus = function () {
        return "Заблокирован";
    };
    return LockedState;
}());
var UnlockedState = /** @class */ (function () {
    function UnlockedState(phone) {
        this.phone = phone;
    }
    UnlockedState.prototype.unlock = function () {
        console.log("Телефон уже разблокирован");
    };
    UnlockedState.prototype.lock = function () {
        this.phone.isUnlocked = false;
        this.phone.setState(new LockedState(this.phone));
    };
    UnlockedState.prototype.charge = function (amount) {
        this.phone.batteryLevel += amount;
        console.log("\u0417\u0430\u0440\u044F\u0434\u043A\u0430 \u0432 \u0440\u0430\u0437\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u043E\u043C \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0438. \u0423\u0440\u043E\u0432\u0435\u043D\u044C: ".concat(this.phone.batteryLevel, "%"));
    };
    UnlockedState.prototype.use = function () {
        if (this.phone.batteryLevel > 0) {
            this.phone.batteryLevel -= 5;
            console.log("\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u043C \u0442\u0435\u043B\u0435\u0444\u043E\u043D. \u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0440\u044F\u0434\u0430: ".concat(this.phone.batteryLevel, "%"));
            if (this.phone.batteryLevel <= 0) {
                this.phone.setState(new DeadState(this.phone));
            }
        }
    };
    UnlockedState.prototype.getStatus = function () {
        return "Разблокирован";
    };
    return UnlockedState;
}());
var DeadState = /** @class */ (function () {
    function DeadState(phone) {
        this.phone = phone;
        this.phone.isUnlocked = false;
    }
    DeadState.prototype.unlock = function () {
        console.log("Телефон разряжен, сначала зарядите");
    };
    DeadState.prototype.lock = function () {
        console.log("Телефон разряжен");
    };
    DeadState.prototype.charge = function (amount) {
        this.phone.batteryLevel += amount;
        console.log("\u0417\u0430\u0440\u044F\u0434\u043A\u0430... \u0423\u0440\u043E\u0432\u0435\u043D\u044C: ".concat(this.phone.batteryLevel, "%"));
        if (this.phone.batteryLevel > 0) {
            this.phone.setState(new LockedState(this.phone));
        }
    };
    DeadState.prototype.use = function () {
        console.log("Телефон разряжен, невозможно использовать");
    };
    DeadState.prototype.getStatus = function () {
        return "Разряжен";
    };
    return DeadState;
}());
var myPhone = new Phone(90);
console.log(myPhone.getStatus());
myPhone.use();
myPhone.unlock();
console.log(myPhone.getStatus());
myPhone.use();
console.log(myPhone.getStatus());
myPhone.lock();
console.log(myPhone.getStatus());
myPhone.charge(20);
console.log(myPhone.getStatus());
