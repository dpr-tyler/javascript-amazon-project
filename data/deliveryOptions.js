import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
import isWeekend from "../scripts/utils/weekend.js";

export const deliveryOptions = [
  {
    id: "1",
    deliveryDays: 7,
    priceCents: 0,
  },
  {
    id: "2",
    deliveryDays: 3,
    priceCents: 499,
  },
  {
    id: "3",
    deliveryDays: 1,
    priceCents: 999,
  },
];

export function getDeliveryOption(deliveryOptionId) {
  let deliveryOption;

  deliveryOptions.forEach((option) => {
    if (option.id === deliveryOptionId) {
      deliveryOption = option;
    }
  });

  return deliveryOption || deliveryOptions[0];
}

export function calculateDeliveryDate(deliveryOption) {
  let deliveryDate = dayjs();

  // ex. 7 days
  let daysToAdd = deliveryOption.deliveryDays;

  while (daysToAdd > 0) {
    deliveryDate = deliveryDate.add(1, "days");

    //if not a weekend decrease delivery days(daysToAdd) by 1
    if (!isWeekend(deliveryDate)) {
      daysToAdd -= 1;
    }
  }
  const dateString = deliveryDate.format("dddd, MMMM D");
  return dateString;
}
