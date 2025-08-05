import {View, Text, FlatList, StyleSheet} from 'react-native';
import CameraComp from './SRCameraComp';

export default function ScanReturnTable({
  tableData,
  marketPlace,
  scannerActive,
  setAWB,
}) {
  const filteredData = tableData.filter(
    item => item.marketPlace === marketPlace,
  );

  const renderItem = ({item, index}) => (
    <View style={styles.tableRowContainer}>
      <View style={styles.tableRow}>
        <Text style={styles.tableCell}>{index + 1}</Text>
        <Text style={styles.tableCell}>{item.orderId}</Text>
        <Text style={styles.tableCell}>{item.quantity?item.quantity:1}</Text>
      </View>
      <Text style={styles.markedText}>Marked Successfully</Text>
    </View>
  );

  return (
    <>
      {scannerActive && (
        <CameraComp scannerActive={scannerActive} setAWB={setAWB} />
      )}

      {filteredData.length > 0 && (
        <View style={styles.table}>
          <View style={[styles.tableRow, styles.tableHeader]}>
            <Text style={styles.headerCell}>#</Text>
            <Text style={styles.headerCell}>Order ID</Text>
            <Text style={styles.headerCell}>Qty</Text>
          </View>
          <FlatList
            data={filteredData}
            renderItem={renderItem}
            keyExtractor={item => item.id.toString()}
          />
        </View>
      )}


      {filteredData.length == 0 && (
        <Text style={styles.comment}>Scan an AWB number to begin</Text>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  tableRowContainer: {
    borderBottomWidth: 1,
    borderColor: '#eee',
    paddingVertical: 6,
  },
  table: {
    width: '90%',
    height: '50%',
    margin: 10,
    borderRadius: 10,
    padding: 10,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.8,
    shadowRadius: 3,
    backgroundColor: '#fff',
    shadowColor: '#000',
  },
  tableHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 5,
    borderBottomWidth: 1,
    borderColor: '#ccc',
  },
  tableRow: {
    marginTop: -3,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  comment: {
    fontSize: 10,
    marginLeft: 12,
    marginTop: -4,
    color: '#888',
  },
  markedText:{
    fontSize: 10,
    marginLeft: 12,
    marginTop: -4,
    color: '#00bfa5',
  },
  headerCell: {
    fontSize: 14,
    fontWeight: 'bold',
    paddingHorizontal: 10,
    paddingTop: 6,
  },
  tableCell: {
    fontSize: 14,
    paddingHorizontal: 10,
    paddingTop: 6,
  },
});
