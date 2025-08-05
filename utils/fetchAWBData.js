export const fetchAWBData = async (
  searchKey,
  userID,
  marketPlace,
) => {
  try {
    const queryParams = new URLSearchParams({
      user_id: userID,
      search_key: searchKey,
    });
    const response = await fetch(`https://ecombooks.co.in/client/api/mobileApp/v2/search_${marketPlace}_orders?${queryParams}`, {
      method: 'GET',
    });
    console.log(response);
    if(response.status === 200){
      
    const responseData = await response.json();
    return responseData.data;
    }else{
      return null;
    }
  } catch (error) {
    console.error('API Error:', error);
    return { success: false, error: 'An error occurred while fetching data' };
  }
};
