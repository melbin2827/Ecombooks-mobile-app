export const handleApproveSelected = async ({
  userId,
  orderId,
  quantity,
  condition,
  marketPlace,
}) => {
  try {
    const formBody = new URLSearchParams({
      user_id: userId,
      search_key: orderId,
      quantity: quantity?quantity:1,
      product_condition: condition,
    }).toString();
    const response = await fetch(
      `https://ecombooks.co.in/client/api/mobileApp/v2/mark_${marketPlace}_orders`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formBody,
      }
    );
    if(response.status === 200){
      console.log("Marked successfully")
      return true;
      }else{
        console.log("Marked failed")
        return false;
      }
  } catch (error) {
    console.log(error);
    return false;
  }
};
