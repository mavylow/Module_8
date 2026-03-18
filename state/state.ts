
interface PhoneState {
  unlock(): void;
  lock(): void;
  charge(amount: number): void;
  use(): void;
  getStatus(): string;
}

class Phone {
  private state: PhoneState;
  public batteryLevel: number;
  public isUnlocked: boolean;

  constructor(initialCharge: number = 0) {
    this.batteryLevel = initialCharge;
    this.isUnlocked = false;
    
    if (this.batteryLevel <= 0) {
      this.state = new DeadState(this);
    } else {
      this.state = new LockedState(this);
    }
  }

  unlock(): void {
    this.state.unlock();
  }

  lock(): void {
    this.state.lock();
  }

  charge(amount: number): void {
    this.state.charge(amount);
  }

  use(): void {
    this.state.use();
  }

  setState(state: PhoneState): void {
    this.state = state;
    console.log(`Телефон перешел в состояние: ${state.getStatus()}`);
  }

  getStatus(): string {
    return `Батарея: ${this.batteryLevel}%, ${this.isUnlocked ? 'Разблокирован' : 'Заблокирован'}, Состояние: ${this.state.getStatus()}`;
  }
}


class LockedState implements PhoneState {
  constructor(private phone: Phone) {}

  unlock(): void {
    if (this.phone.batteryLevel > 0) {
      this.phone.isUnlocked = true;
      this.phone.setState(new UnlockedState(this.phone));
    }
  }

  lock(): void {
    console.log("Телефон уже заблокирован");
  }

  charge(amount: number): void {
    this.phone.batteryLevel += amount;
    console.log(`Зарядка в заблокированном состоянии. Уровень: ${this.phone.batteryLevel}%`);
    
    if (this.phone.batteryLevel > 0) {
    }
  }

  use(): void {
    console.log("Сначала разблокируйте телефон");
  }

  getStatus(): string {
    return "Заблокирован";
  }
}

class UnlockedState implements PhoneState {
  constructor(private phone: Phone) {}

  unlock(): void {
    console.log("Телефон уже разблокирован");
  }

  lock(): void {
    this.phone.isUnlocked = false;
    this.phone.setState(new LockedState(this.phone));
  }

  charge(amount: number): void {
    this.phone.batteryLevel += amount;
    console.log(`Зарядка в разблокированном состоянии. Уровень: ${this.phone.batteryLevel}%`);
  }

  use(): void {
    if (this.phone.batteryLevel > 0) {
      this.phone.batteryLevel -= 5;
      console.log(`Используем телефон. Осталось заряда: ${this.phone.batteryLevel}%`);
      
      if (this.phone.batteryLevel <= 0) {
        this.phone.setState(new DeadState(this.phone));
      }
    }
  }

  getStatus(): string {
    return "Разблокирован";
  }
}

class DeadState implements PhoneState {
  constructor(private phone: Phone) {
    this.phone.isUnlocked = false;
  }

  unlock(): void {
    console.log("Телефон разряжен, сначала зарядите");
  }

  lock(): void {
    console.log("Телефон разряжен");
  }

  charge(amount: number): void {
    this.phone.batteryLevel += amount;
    console.log(`Зарядка... Уровень: ${this.phone.batteryLevel}%`);
    
    if (this.phone.batteryLevel > 0) {
      this.phone.setState(new LockedState(this.phone));
    }
  }

  use(): void {
    console.log("Телефон разряжен, невозможно использовать");
  }

  getStatus(): string {
    return "Разряжен";
  }
}

const myPhone = new Phone(90);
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