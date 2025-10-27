//tests for Product, Clothing, Appliance
import { Product, Clothing, Appliance } from "../../data/products.js";

describe("test suite: Product", () => {
  const productDetails = {
    id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    image: "images/products/athletic-cotton-socks-6-pairs.jpg",
    name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
    rating: {
      stars: 4.5,
      count: 87,
    },
    priceCents: 1090,
    keywords: ["socks", "sports", "apparel"],
  };

  it("renders a product with the correct properties", () => {
    const product1 = new Product(productDetails);

    expect(product1.id).toEqual("e43638ce-6aa0-4b85-b27f-e1d07eb678c6");
    expect(product1.image).toEqual(
      "images/products/athletic-cotton-socks-6-pairs.jpg"
    );
    expect(product1.name).toEqual(
      "Black and Gray Athletic Cotton Socks - 6 Pairs"
    );
    expect(product1.rating).toEqual({
      stars: 4.5,
      count: 87,
    });
    expect(product1.priceCents).toEqual(1090);
  });

  it("renders a product with the correct methods", () => {
    const product1 = new Product(productDetails);

    expect(product1.getStarsUrl()).toEqual("images/ratings/rating-45.png");
    expect(product1.getPrice()).toEqual("$10.90");
    expect(product1.extraInfoHTML()).toEqual("");
  });
});

describe("test suite: Clothing", () => {
  const productDetails = {
    id: "83d4ca15-0f35-48f5-b7a3-1ea210004f2e",
    image: "images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg",
    name: "Adults Plain Cotton T-Shirt - 2 Pack",
    rating: {
      stars: 4.5,
      count: 56,
    },
    priceCents: 799,
    keywords: ["tshirts", "apparel", "mens"],
    type: "clothing",
    sizeChartLink: "images/clothing-size-chart.png",
  };

  it("renders a clothing product with the correct properties", () => {
    const clothing = new Clothing(productDetails);

    expect(clothing.id).toEqual("83d4ca15-0f35-48f5-b7a3-1ea210004f2e");
    expect(clothing.image).toEqual(
      "images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg"
    );
    expect(clothing.name).toEqual("Adults Plain Cotton T-Shirt - 2 Pack");
    expect(clothing.rating).toEqual({
      stars: 4.5,
      count: 56,
    });
    expect(clothing.priceCents).toEqual(799);
    expect(clothing.sizeChartLink).toEqual("images/clothing-size-chart.png");
  });

  it("renders a clothing product with the correct methods", () => {
    const clothing = new Clothing(productDetails);

    expect(clothing.getStarsUrl()).toEqual("images/ratings/rating-45.png");
    expect(clothing.getPrice()).toEqual("$7.99");
    expect(clothing.extraInfoHTML()).toContain(
      `<a href="images/clothing-size-chart.png" target="_blank">`
    );
    expect(clothing.extraInfoHTML()).toContain("Size chart");
  });
});

describe("test suite: Appliance", () => {
  const productDetails = {
    id: "54e0eccd-8f36-462b-b68a-8182611d9add",
    image: "images/products/black-2-slot-toaster.jpg",
    name: "2 Slot Toaster - Black",
    rating: {
      stars: 5,
      count: 2197,
    },
    priceCents: 1899,
    keywords: ["toaster", "kitchen", "appliances"],
    type: "appliance",
    instructionsLink: "images/appliance-instructions.png",
    warrantyLink: "images/appliance-warranty.png",
  };

  it("renders a clothing product with the correct properties", () => {
    const appliance = new Appliance(productDetails);

    expect(appliance.id).toEqual("54e0eccd-8f36-462b-b68a-8182611d9add");
    expect(appliance.image).toEqual("images/products/black-2-slot-toaster.jpg");
    expect(appliance.name).toEqual("2 Slot Toaster - Black");
    expect(appliance.rating).toEqual({
      stars: 5,
      count: 2197,
    });
    expect(appliance.priceCents).toEqual(1899);
    expect(appliance.instructionsLink).toEqual(
      "images/appliance-instructions.png"
    );
    expect(appliance.warrantyLink).toEqual("images/appliance-warranty.png");
  });

  it("renders a clothing product with the correct methods", () => {
    const appliance = new Appliance(productDetails);

    expect(appliance.getStarsUrl()).toEqual("images/ratings/rating-50.png");
    expect(appliance.getPrice()).toEqual("$18.99");
    expect(appliance.extraInfoHTML()).toContain(
      `<a href="images/appliance-instructions.png" target="_blank">`
    );
    expect(appliance.extraInfoHTML()).toContain(
      `<a href="images/appliance-warranty.png" target="_blank">`
    );
    expect(appliance.extraInfoHTML()).toContain("Instructions");
    expect(appliance.extraInfoHTML()).toContain("Warranty");
  });
});
