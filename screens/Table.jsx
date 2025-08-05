import React, { useState, useContext, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Image
} from 'react-native';
import DatePicker from 'react-native-date-picker';
import { AuthContext } from '../context/AuthContext';
import Ajio from '../components/tables/Ajio';
import Amazon from '../components/tables/Amazon';
import Flipkart from '../components/tables/Flipkart';
import Meesho from '../components/tables/Meesho';
import Myntra from '../components/tables/Myntra';
import Snapdeal from '../components/tables/Snapdeal';

export default function Table({imagePicker, handleMarketPlace}) {
  const [products, setProducts] = useState([]);
  const [fromDate, setFromDate] = useState(new Date());
  const [toDate, setToDate] = useState(new Date());
  const [showFromDate, setShowFromDate] = useState(false);
  const [showToDate, setShowToDate] = useState(false);
  const [error, setError] = useState('');

  const {userID, marketPlace} = useContext(AuthContext);


  useEffect(() => {
    applyFilter();
  }, [fromDate, toDate, marketPlace]);

  const applyFilter = async () => {
    try {
      const queryParams = new URLSearchParams({
        user_id: userID,
        from_range: fromDate.toISOString().split('T')[0],
        to_range: toDate.toISOString().split('T')[0],
      });
      const response = await fetch(`https://ecombooks.co.in/client/api/mobileApp/v2/marked_${marketPlace}_orders_details?${queryParams}`, {
        method: 'GET',
      });
      if(response.status === 200){
        const responseData = await response.json();
        setProducts(responseData.data);
        setError('');
        return responseData.data;
      }else if(response.status === 422){
        setError('Invalid date range');
        setProducts([]);
        return null;
      }else{
        setError('');
        setProducts([]);
        return null;
      }
    } catch (error) {
      console.error('API Error:', error);
      setError('Something went wrong. Please try again later.');
      setProducts([]);
      return { success: false, error: 'An error occurred while fetching data' };
    }
  };

  const renderMarketplaceComponent = () => {
    switch (marketPlace) {
      case 'ajio':
        return <Ajio products={products} />;
      case 'amazon':
        return <Amazon products={products} />;
      case 'flipkart':
        return <Flipkart products={products} />;
      case 'meesho':
        return <Meesho products={products} />;
      case 'myntra':
        return <Myntra products={products} />;
      case 'snapdeal':
        return <Snapdeal products={products} />;
      default:
        return <Text>No renderer for {marketPlace}</Text>;
    }
  };

  return (
      <View style={styles.container}>
        <Pressable
          style={({pressed}) => [
            styles.marketImageContainer,
            pressed && { opacity: 0.5 },
          ]}
          onPress={handleMarketPlace}
        >
          <Image
            source={imagePicker()}
            style={styles.marketImage}
            resizeMode="contain"
          />
        </Pressable>
        <Text style={styles.hintText}>Tap icon to change marketplace</Text>
        <Text style={styles.hintText2}>Successful return count: {products.length}</Text>
        {error && <Text style={styles.errorText}>{error}</Text>}
    
        <View style={styles.filterContainer}>
          <View style={styles.dateColumn}>
            <Text style={styles.dateLabel}>From:</Text>
            <Pressable style={styles.dateInput} onPress={() => setShowFromDate(true)}>
              <Text style={styles.dateText}>{fromDate.toISOString().split('T')[0]}</Text>
            </Pressable>
          </View>
    
          <View style={styles.dateColumn}>
            <Text style={styles.dateLabel}>To:</Text>
            <Pressable style={styles.dateInput} onPress={() => setShowToDate(true)}>
              <Text style={styles.dateText}>{toDate.toISOString().split('T')[0]}</Text>
            </Pressable>
          </View>
        </View>
    
        <DatePicker
          modal
          open={showFromDate}
          date={fromDate}
          mode="date"
          onConfirm={date => {
            setShowFromDate(false);
            setFromDate(date);
          }}
          onCancel={() => setShowFromDate(false)}
        />
        <DatePicker
          modal
          open={showToDate}
          date={toDate}
          mode="date"
          onConfirm={date => {
            setShowToDate(false);
            setToDate(date);
          }}
          onCancel={() => setShowToDate(false)}
        />
    
    <View style={styles.productsContainer}>
        {products.length > 0 ? (
          renderMarketplaceComponent()
        ) : (
          <Text style={styles.hintText}>No marked returns found</Text>
        )}
      </View>
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
  },
  marketImageContainer: {
    alignItems: 'center',
  },
  marketImage: {
    width: 55,
    height: 55,
  },
  hintText: {
    fontSize: 10,
    color: '#888',
    textAlign: 'center',
    marginBottom: 10,
  },
  hintText2: {
    fontSize: 10,
    color: '#00bfa5',
    textAlign: 'center',
    marginBottom: 10,
    fontWeight: 'bold',
  },
  filterContainer: {
    flexDirection: 'row',
    gap: 10,
    marginVertical: 10,
  },
  productsContainer: {
    flex: 1,
  },
  dateColumn: {
    flex: 1,
    flexDirection: 'column',
  },
  dateLabel: {
    fontSize: 10,
    color: '#888',
    marginBottom: 2,
    marginLeft: 4,
  },
  dateInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    backgroundColor: 'white',
  },
  errorText: {
    fontSize: 10,
    color: 'red',
    textAlign: 'center',
    marginBottom: 10,
  },
});