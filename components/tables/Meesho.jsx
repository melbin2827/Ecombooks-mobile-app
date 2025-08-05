import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

const productCondition = {
  1: 'Sellable',
  2: 'Damaged',
  3: 'Wrong return',
  4: 'Cancelled',
};

export default function Meesho({ products }) {
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.header}>Order item ID: {item.sub_order_number}</Text>
      <Text style={styles.subHeader}>SKU: {item.product_sku}</Text>

      <View style={styles.row}>
        <View style={styles.column}>
          <Text style={styles.label}>Condition: </Text>
          <Text style={styles.value}>{productCondition[item.productCondition]}</Text>
        </View>
        <View style={styles.column}>
          <Text style={styles.label}>Qty: </Text>
          <Text style={styles.value}>{item.manual_quantity == 0 ? '1' : item.manual_quantity}</Text>
        </View>
      </View>

      <View style={styles.separator} />

      <View style={styles.row}>
        <View style={styles.column}>
          <Text style={styles.label}>Type: </Text>
          <Text style={styles.value}>{item.type_returnrto == "RTO"? "Courier":"Customer"}</Text>
        </View>
        <View style={styles.column}>
          <Text style={styles.label}>Status: </Text>
          <Text style={styles.value}>{item.status_pendingdelivered}</Text>
        </View>
      </View>

      <View style={styles.row}>
        <View style={styles.column}>
          <Text style={styles.label}>Tracking ID: </Text>
          <Text style={styles.value}>{item.awb}</Text>
        </View>
      </View>

      <View style={styles.separator} />

      <View style={styles.fullWidthRow}>
        <Text style={styles.label}>Return to pickup date: </Text>
        <Text style={styles.value}>{item.returnrto_pickup_date?.split(' ')[0] || 'N/A'}</Text>
      </View>
      <View style={styles.fullWidthRow}>
        <Text style={styles.label}>Return mark date: </Text>
        <Text style={styles.value}>{item.updated_at?.split(' ')[0] || 'N/A'}</Text>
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
    marginBottom: 10,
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
