const cloud = require("wx-server-sdk");

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

exports.main = async (event) => {
  // Replace this with your factory's real API, Feishu webhook, email, or ERP connector.
  const factoryPayload = {
    externalOrderNo: event.orderNo,
    drinkName: event.recipe.drinkName,
    ingredients: event.recipe.ingredients,
    plan: event.plan,
    sweetness: event.sweetness,
    receiver: event.shipping.receiver,
    phone: event.shipping.phone,
    address: event.shipping.address,
    note: event.shipping.note,
    deadline: event.fulfillmentDeadline
  };

  console.log("FACTORY_ORDER_PAYLOAD", JSON.stringify(factoryPayload));

  return {
    ok: true,
    mode: "console-placeholder",
    message: "Factory push placeholder completed."
  };
};
