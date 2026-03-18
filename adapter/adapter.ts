class Mobile {
    public number: string
    
    constructor() {
        this.number = "+375 44 467 2612"
    }

    call(): void {
        console.log(this.number)
    }
}

class Home {
    public number: string
    
    constructor() {
        this.number = "+375 17 467 2612"
    }

    otherCall(): void {
        console.log(this.number)
    }
}

class Adapter extends Mobile {
    private adaptee: Home
    
    constructor() {
        super()
        this.adaptee = new Home()
    }

    call(): void {
        console.log(this.adaptee.number.replace("17", "44"))
    }
}

const mobile = new Mobile()
mobile.call()
const home = new Home()
home.otherCall()
const adapter = new Adapter()
adapter.call()