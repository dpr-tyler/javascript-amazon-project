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
  const today = dayjs();

  // ex. 7 days.
  let daysToAdd = deliveryOption.deliveryDays;

  // placeholder delivery date
  let deliveryDays = 0;
  let deliveryDate;

  while (daysToAdd > 0) {
    //increment delivery day by 1
    deliveryDays += 1;
    deliveryDate = today.add(deliveryDays, "days");

    //if not a weekend decrease deliveryday by 1
    if (!isWeekend(deliveryDate)) {
      daysToAdd -= 1;
    }
  }
  const dateString = deliveryDate.format("dddd, MMMM D");
  return dateString;
}
