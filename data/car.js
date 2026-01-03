class Car {
    #brand;
    #model;
    speed;
    isTrunkOpen;
    constructor(carDetails) {
        this.#brand = carDetails.brand;
        this.#model = carDetails.model;
        this.speed = 0;
        this.isTrunkOpen = false;
    }

    displayInfo() {
        console.log(`${this.#brand} ${this.#model}, speed: ${this.speed}, trunk: ${this.isTrunkOpen}`)
    }
    go() {
        if (!this.isTrunkOpen) {
            if (this.speed + 5 >= 200) {
                this.speed = 200
            } else if (this.speed + 5 < 200) {
                this.speed += 5;
            }
        } else {
            console.log('The trunk is open please close first before go')
        }
    }
    brake() {
        if (this.speed - 5 <= 0) {
            this.speed = 0
        } else if (this.speed - 5 > 0) {
            this.speed -= 5;
        }
    }

    openTrunk() {
        if (this.speed > 0) {
            console.log('can not open trunk when moving')
        } else if (this.speed === 0) {
            this.isTrunkOpen = true
        }
    }
    closeTrunk() {
        if (this.isTrunkOpen === true) {
            this.isTrunkOpen = false
        } else {
            console.log('Trunk is already close')
        }
    }
}

class RaceCar extends Car {
    acceleration;
    constructor(carDetails) {
        super(carDetails);
        this.acceleration = carDetails.acceleration;
    }
    go() {
        if (!this.isTrunkOpen) {
            if (this.speed + this.acceleration >= 300) {
                this.speed = 300
            } else if (this.speed + this.acceleration < 300) {
                this.speed += this.acceleration;
            }
        } else {
            console.log('The trunk is open please close first before go')
        }
    }
    openTrunk() {
        console.log('This is Race Car and this car do not have trunk')
    }
    closeTrunk() {
        console.log('This is Race Car and this car do not have trunk')
    }
}

/*
const toyota = new Car({
    brand: 'Toyota',
    model: 'Corolla',
})


const tesla = new Car({
    brand: 'Tesla',
    model: 'Model 3',
})

toyota.go()
toyota.go()
tesla.openTrunk();
tesla.go()
toyota.closeTrunk()
toyota.openTrunk()
toyota.displayInfo()
tesla.displayInfo()
*/


const mcLaren = new RaceCar({
    brand: 'McLaren',
    model: 'F1',
    acceleration: 20,
})

mcLaren.go()
mcLaren.go()
mcLaren.go()
mcLaren.displayInfo()