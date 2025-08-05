import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

const productCondition = {
  1: 'Sellable',
  2: 'Damaged',
  3: 'Wrong return',
  4: 'Cancelled',
};

export default function Ajio({ products }) {
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.header}>Return order No: {item.return_order_number}</Text>
      <Text style={styles.subHeader}>Jio code: {item.jiocode}</Text>
      <Text style={styles.subHeader}>SKU: {item.seller_sku}</Text>
      <Text style={styles.subHeader2}>Customer order no: {item.cust_order_no}</Text>


      <View style={styles.row}>
        <View style={styles.column}>
          <Text style={styles.label}>Return mark qty: </Text>
          <Text style={styles.value}>{item.return_mark_quntity}</Text>
        </View>
        <View style={styles.column}>
          <Text style={styles.label}>Qty: </Text>
          <Text style={styles.value}>{item.return_qty}</Text>
        </View>
      </View>

      <View style={styles.row}>
        <View style={styles.column}>
          <Text style={styles.label}>Product condition: </Text>
          <Text style={styles.value}>{item.return_mark_condition}</Text>
        </View>
       
      </View>

      <View style={styles.separator} />

      <View style={styles.row}>
        <View style={styles.column}>
          <Text style={styles.label}>HSN: </Text>
          <Text style={styles.value}>{item.hsn}</Text>
        </View>
        <View style={styles.column}>
          <Text style={styles.label}>Return type: </Text>
          <Text style={styles.value}>{item.return_type}</Text>
        </View>
      </View>

      <View style={styles.row}>
        <View style={styles.column}>
          <Text style={styles.label}>Forward AWB: </Text>
          <Text style={styles.value}>{item.fwd_awb}</Text>
        </View>
       
      </View>
      <View style={styles.row}>
      <View style={styles.column}>
          <Text style={styles.label}>Return AWB: </Text>
          <Text style={styles.value}>{item.return_awb_no}</Text>
        </View>
       
      </View>

      

      <View style={styles.separator} />

      <View style={styles.fullWidthRow}>
        <Text style={styles.label}>Return date: </Text>
        <Text style={styles.value}>{item.created_at?.split(' ')[0] || 'N/A'}</Text>
      </View>
      <View style={styles.fullWidthRow}>
        <Text style={styles.label}>Return mark date: </Text>
        <Text style={styles.value}>{item.return_mark_date?.split(' ')[0] || 'N/A'}</Text>
      </View>
    </View>
  );

  return (
    <FlatList
      data={products}
      renderItem={renderItem}
      keyExtractor={(item) => item.id.toString()}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  header: {
    fontWeight: 'bold',
    fontSize: 11,
    color: '#333',
  },
  subHeader: {
    fontSize: 11,
    color: '#333',
  },
  subHeader2: {
    marginBottom: 10,
    fontSize: 11,
    color: '#333',
  },
  row: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  column: {
    width: '50%',
    flexDirection: 'row',
  },
  fullWidthRow: {
    flexDirection: 'row',
  },
  separator: {
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    marginVertical: 5,
  },
  label: {
    fontWeight: '600',
    color: '#555',
    fontSize: 11,
  },
  value: {
    color: '#111',
    fontSize: 11,
  },
});
