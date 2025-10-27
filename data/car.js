class Car {
  #brand;
  #model;
  speed = 0;
  isTrunkOpen = false;
  isMoving = false;

  constructor(carDetails) {
    this.#brand = carDetails.brand;
    this.#model = carDetails.model;
    this.displayInfo();
  }

  displayInfo() {
    console.log(
      `${this.#brand} ${this.#model}, Speed: ${this.speed} km/h, Trunk: ${
        this.isTrunkOpen ? "open" : "closed"
      }`
    );
  }

  go() {
    if (!this.isTrunkOpen) {
      //   if (this.speed + 5 <= 200) {
      //     this.speed += 5;
      //   }
      // this.speed = Math.min(Math.max(this.speed + 5, 0), 200);
      this.speed += 5;

      this.isMoving = true;
    }

    // Limit the speed to 200.
    if (this.speed > 200) {
      this.speed = 200;
    }
  }

  brake() {
    // if (this.speed >= 2) {
    //   this.speed -= 2;
    // }
    // this.speed = Math.min(Math.max(this.speed - 2, 0), 200);
    this.speed -= 5;

    // Limit the speed to 0.
    if (this.speed < 0) {
      this.speed = 0;
    }

    this.isMoving = false;
  }

  openTrunk() {
    // if (!this.isMoving) {
    if (this.speed === 0) {
      this.isTrunkOpen = true;
    }
  }

  closeTrunk() {
    this.isTrunkOpen = false;
  }
}

const cars = [
  {
    brand: "Toyota",
    model: "Corolla",
  },
  {
    brand: "Tesla",
    model: "Model 3",
  },
].map((carDetails) => {
  return new Car(carDetails);
});

class RaceCar extends Car {
  acceleration;

  constructor(carDetails) {
    super(carDetails);
    this.acceleration = carDetails.acceleration;
  }

  go() {
    // if (this.speed + this.acceleration <= 300) {
    //   this.speed += this.acceleration;
    // }
    // this.speed = Math.min(Math.max(this.speed + this.acceleration, 0), 300);
    this.speed += this.acceleration;

    if (this.speed > 300) {
      this.speed = 300;
    }

    this.isMoving = true;
  }

  openTrunk() {}

  closeTrunk() {}
}

console.log(cars);

cars[0].go();
cars[0].go();
cars[0].brake();
cars[0].go();
cars[0].openTrunk();
cars[0].displayInfo();

cars[1].go();
cars[1].go();
cars[1].go();
cars[1].brake();
cars[1].go();
cars[1].go();
cars[1].brake();
cars[1].openTrunk();
cars[1].displayInfo();

const mclaren = {
  brand: "McLaren",
  model: "F1",
  acceleration: 20,
};

const raceCar = new RaceCar(mclaren);
console.log(raceCar);

raceCar.go();
raceCar.displayInfo();

cars[0].model = "Honda";
cars[0].displayInfo();
